import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

import { checkRateLimit } from "@/lib/rate-limit";
import { calculateEstimate, type AccessDifficulty } from "@/lib/pricing";
import { services as SERVICE_LIST, siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

const MAX_IMAGES = 6;
// The Claude API rejects images over 5MB, so enforce that here with a clear message.
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// Whole-request ceiling: all photos at max size plus room for text fields.
const MAX_BODY_BYTES = MAX_IMAGES * MAX_IMAGE_BYTES + 1024 * 1024;

const SERVICE_SLUGS = SERVICE_LIST.map((s) => s.slug) as [string, ...string[]];

const ServicesSchema = z
  .array(z.enum(SERVICE_SLUGS))
  .min(1)
  .max(SERVICE_SLUGS.length)
  .transform((list) => Array.from(new Set(list)));

const ContactSchema = z
  .object({
    name: z.string().trim().min(1).max(100),
    email: z.union([z.literal(""), z.string().trim().max(254).pipe(z.email())]),
    phone: z
      .string()
      .trim()
      .max(30)
      .regex(/^[0-9+().\-\s]*$/),
  })
  .refine((c) => c.email !== "" || c.phone !== "");

/**
 * Check the file's leading bytes instead of trusting the browser-supplied
 * MIME type, so a renamed non-image can't reach the AI call.
 */
function sniffImageType(bytes: Uint8Array): string | null {
  const starts = (sig: number[], offset = 0) =>
    sig.every((b, i) => bytes[offset + i] === b);
  if (starts([0xff, 0xd8, 0xff])) return "image/jpeg";
  if (starts([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (starts([0x47, 0x49, 0x46, 0x38])) return "image/gif";
  if (starts([0x52, 0x49, 0x46, 0x46]) && starts([0x57, 0x45, 0x42, 0x50], 8)) {
    return "image/webp";
  }
  return null;
}

const EstimateSchema = z.object({
  lawnSquareFootage: z
    .number()
    .nullable()
    .describe("Estimated total mowable lawn area in square feet, or null if not visible/relevant"),
  bedSquareFootage: z
    .number()
    .nullable()
    .describe("Estimated garden/landscape bed area in square feet, or null"),
  mulchCubicYards: z
    .number()
    .nullable()
    .describe("Estimated mulch needed in cubic yards for visible beds, or null"),
  drivewaySquareFootage: z.number().nullable().describe("Estimated driveway area in square feet, or null"),
  walkwaySquareFootage: z.number().nullable().describe("Estimated walkway/sidewalk area in square feet, or null"),
  sidingSquareFootage: z
    .number()
    .nullable()
    .describe("Estimated exterior house siding area in square feet, or null"),
  junkVolumeCubicYards: z
    .number()
    .nullable()
    .describe("Estimated volume of items/debris to be removed in cubic yards, or null"),
  windowCount: z
    .number()
    .nullable()
    .describe("Estimated number of exterior windows visible, or null"),
  accessDifficulty: z
    .enum(["easy", "moderate", "difficult"])
    .describe("Overall access difficulty for equipment/crew based on slope, obstacles, and clearance"),
  notes: z.string().describe("One or two sentences on what you observed and any caveats"),
});

function originAllowed(request: NextRequest): boolean {
  if (process.env.NODE_ENV !== "production") return true;

  const origin = request.headers.get("origin") ?? request.headers.get("referer");
  if (!origin) return false;

  try {
    const originHost = new URL(origin).host;
    const allowedHost = new URL(siteConfig.siteUrl).host;
    return originHost === allowedHost;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!originAllowed(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip =
    request.headers.get("x-nf-client-connection-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const { allowed } = await checkRateLimit(`quote:${ip}`);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  // Browsers always send Content-Length for FormData uploads; refuse
  // requests without a valid one so the body can't be streamed unbounded.
  const contentLength = Number(request.headers.get("content-length"));
  if (!Number.isFinite(contentLength) || contentLength <= 0) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 411 });
  }
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Upload is too large." }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  // Honeypot — bots fill every field, real users never see this one.
  if (String(formData.get("bot-field") ?? "").trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  let servicesJson: unknown = [];
  try {
    servicesJson = JSON.parse(String(formData.get("services") ?? "[]"));
  } catch {
    servicesJson = null;
  }
  const servicesResult = ServicesSchema.safeParse(servicesJson);
  if (!servicesResult.success) {
    return NextResponse.json({ error: "Select at least one service." }, { status: 400 });
  }
  const services = servicesResult.data;

  const images = formData.getAll("images").filter((v): v is File => v instanceof File);
  if (images.length === 0) {
    return NextResponse.json({ error: "Upload at least one photo." }, { status: 400 });
  }
  if (images.length > MAX_IMAGES) {
    return NextResponse.json({ error: `Upload at most ${MAX_IMAGES} photos.` }, { status: 400 });
  }
  const contact = ContactSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
  });
  if (!contact.success) {
    return NextResponse.json(
      { error: "Enter your name and a valid phone number or email." },
      { status: 400 },
    );
  }

  // The real type check is the magic-byte sniff below; the browser-reported
  // MIME type is unreliable (some mobile pickers send "" for real JPEGs).
  for (const image of images) {
    if (image.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ error: "Each photo must be under 5MB." }, { status: 400 });
    }
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "Instant quote tool isn't configured yet. Call or text us instead." },
      { status: 503 },
    );
  }

  const buffers = await Promise.all(
    images.map(async (image) => Buffer.from(await image.arrayBuffer())),
  );
  const imageBlocks = [];
  for (const buffer of buffers) {
    const sniffed = sniffImageType(buffer);
    if (!sniffed) {
      return NextResponse.json(
        { error: "One of those files isn't a valid photo." },
        { status: 400 },
      );
    }
    imageBlocks.push({
      type: "image" as const,
      source: {
        type: "base64" as const,
        media_type: sniffed as "image/jpeg" | "image/png" | "image/webp" | "image/gif",
        data: buffer.toString("base64"),
      },
    });
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  let response;
  try {
    response = await client.messages.parse({
      model: process.env.ANTHROPIC_MODEL || "claude-opus-4-8",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: [
            ...imageBlocks,
            {
              type: "text",
              text: `These are photos of a residential property for a property-services quote (landscaping, lawn care, snow removal, junk removal, pressure washing, and/or window cleaning). The customer selected these services: ${services.join(", ")}. Estimate only the measurements relevant to those services from what's visible in the photos — leave irrelevant fields null rather than guessing wildly. Be conservative and note uncertainty in "notes".`,
            },
          ],
        },
      ],
      output_config: { format: zodOutputFormat(EstimateSchema) },
    });
  } catch (err) {
    console.error("quote: AI request failed", err instanceof Error ? err.message : err);
    if (err instanceof Anthropic.BadRequestError) {
      return NextResponse.json(
        { error: "We couldn't read those photos. Try fewer or smaller photos, or call or text us." },
        { status: 422 },
      );
    }
    return NextResponse.json(
      { error: "Our quote tool is having trouble right now. Please call or text us." },
      { status: 502 },
    );
  }

  if (response.stop_reason === "refusal" || !response.parsed_output) {
    return NextResponse.json(
      { error: "Couldn't analyze those photos. Please call or text us for a manual quote." },
      { status: 422 },
    );
  }

  const measurements = response.parsed_output;
  const estimate = calculateEstimate({
    services,
    lawnSquareFootage: measurements.lawnSquareFootage,
    bedSquareFootage: measurements.bedSquareFootage,
    mulchCubicYards: measurements.mulchCubicYards,
    drivewaySquareFootage: measurements.drivewaySquareFootage,
    walkwaySquareFootage: measurements.walkwaySquareFootage,
    sidingSquareFootage: measurements.sidingSquareFootage,
    junkVolumeCubicYards: measurements.junkVolumeCubicYards,
    windowCount: measurements.windowCount,
    accessDifficulty: measurements.accessDifficulty as AccessDifficulty,
  });

  // Lead capture (name/email/phone/photos) happens client-side via a
  // separate Netlify Forms submission — see quote-tool.tsx and
  // NetlifyFormDetector. This route only needs to return the estimate.

  return NextResponse.json({
    estimate,
    disclaimer:
      "This is an estimate based on photos only. Final price is confirmed on-site before any work begins.",
  });
}

"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ImagePlus, Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { compressImage } from "@/lib/compress-image";
import { PRICING_CONFIRMED } from "@/lib/pricing";
import { services, siteConfig } from "@/lib/site-config";
import {
  OFFER_PROMO_TEXTS,
  PROMO_CONSENT_TEXT,
  SERVICE_CONSENT_TEXT,
} from "@/lib/sms-consent";
import type { QuoteEstimate } from "@/lib/pricing";

// Netlify rejects a whole submission over 8 MB; this leaves room for the text
// fields and encoding overhead.
const MAX_FORM_PHOTO_BYTES = 7.5 * 1024 * 1024;

interface ApiResponse {
  estimate?: QuoteEstimate;
  disclaimer?: string;
}

export function QuoteTool({
  initialService,
  headingLevel: Heading = "h2",
}: {
  initialService?: string;
  headingLevel?: "h1" | "h2";
}) {
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : [],
  );
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceTexts, setServiceTexts] = useState(false);
  const [promoTexts, setPromoTexts] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const botRef = useRef<HTMLInputElement>(null);

  function toggleService(slug: string) {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  function handleFiles(fileList: FileList | null) {
    if (!fileList) return;
    setFiles((prev) => [...prev, ...Array.from(fileList)].slice(0, 6));
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (selectedServices.length === 0) {
      setError("Select at least one service.");
      return;
    }
    if (!name.trim() || (!email.trim() && !phone.trim())) {
      setError("Enter your name and a phone number or email.");
      return;
    }
    if ((serviceTexts || promoTexts) && !phone.trim()) {
      setError("Enter a phone number to get text messages, or uncheck the box.");
      return;
    }

    const consentAt = new Date().toISOString();
    setStatus("loading");
    setResult(null);

    try {
      const photos = await Promise.all(files.map((file) => compressImage(file)));
      // Save the request first: a failed estimate must never lose the lead.
      await saveLead(photos, consentAt);
    } catch {
      setError(`Your request didn't send. Please call or text ${siteConfig.phone}.`);
      setStatus("error");
      return;
    }

    setSent(true);
    setStatus("idle");
    (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead");
    if (PRICING_CONFIRMED && files.length > 0) void loadEstimate();
  }

  async function loadEstimate() {
    const formData = new FormData();
    formData.append("services", JSON.stringify(selectedServices));
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    try {
      // Smaller copies keep the request under the server's upload limit.
      const small = await Promise.all(files.map((file) => compressImage(file, 1200)));
      small.forEach((file) => formData.append("images", file));
      const res = await fetch("/api/quote", { method: "POST", body: formData });
      if (res.ok) setResult(await res.json());
    } catch {
      // The request is already saved; the estimate is a bonus.
    }
  }

  // Netlify Forms only accepts fields declared in the static form file
  // (public/form-definitions.html), and only when posted to that file.
  async function saveLead(photos: File[], consentAt: string) {
    const netlifyData = new FormData();
    netlifyData.append("form-name", "quote-request");
    netlifyData.append("bot-field", botRef.current?.value ?? "");
    netlifyData.append("name", name);
    netlifyData.append("email", email);
    netlifyData.append("phone", phone);
    netlifyData.append("services", selectedServices.join(", "));
    netlifyData.append("details", details);
    // Proof of opt-in: each choice, the exact wording shown, and when.
    netlifyData.append("sms_service_consent", serviceTexts ? "Yes" : "No");
    netlifyData.append("sms_promo_consent", promoTexts ? "Yes" : "No");
    if (serviceTexts || promoTexts) {
      netlifyData.append(
        "sms_consent_text",
        [
          serviceTexts && SERVICE_CONSENT_TEXT,
          promoTexts && PROMO_CONSENT_TEXT,
        ]
          .filter(Boolean)
          .join(" | "),
      );
      netlifyData.append("sms_consent_at", consentAt);
    }
    // Netlify keeps one file per field. Photos that would push the request over
    // the limit are left out so the lead and consent record still arrive.
    let photoBytes = 0;
    let attached = 0;
    for (const file of photos) {
      if (photoBytes + file.size > MAX_FORM_PHOTO_BYTES) continue;
      photoBytes += file.size;
      netlifyData.append(`photo_${++attached}`, file);
    }
    netlifyData.append("photo_count", `${attached} of ${files.length} attached`);

    const res = await fetch("/form-definitions.html", { method: "POST", body: netlifyData });
    if (!res.ok) throw new Error(`Form post failed: ${res.status}`);
  }

  return (
    <section id="quote" className="bg-brand-forest px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="text-white lg:sticky lg:top-24">
          <Heading className="font-serif text-6xl font-extrabold sm:text-7xl">
            Get your <span className="text-brand-gold">free quote</span>
          </Heading>
          <p className="mt-4 max-w-md text-lg text-white/85">
            Pick what you need and leave your number. Photos are optional and help us price it.
          </p>
          <p className="mt-6 font-medium">Rather talk?</p>
          <a href={siteConfig.phoneHref} className="font-serif text-4xl font-extrabold text-brand-gold underline underline-offset-4">
            {siteConfig.phone}
          </a>
        </div>

        <Card className="border-0 border-t-8 border-t-brand-gold shadow-2xl">
          <CardContent>
            {sent ? (
              <div role="status" className="py-6 text-center">
                <p className="font-serif text-2xl font-semibold">Request sent. Thank you.</p>
                <p className="mt-3 text-muted-foreground">
                  We’ll contact you about your quote. Need it sooner? Call or text{" "}
                  <a href={siteConfig.phoneHref} className="underline">{siteConfig.phone}</a>.
                </p>
              </div>
            ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
              {/* Honeypot — hidden from real users, bots tend to fill every field */}
              <input
                ref={botRef}
                type="text"
                name="bot-field"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-sm font-medium">Which services do you need?</legend>
                <div className="grid grid-cols-2 gap-2">
                  {services.map((service) => (
                    <label
                      key={service.slug}
                      className="flex min-h-12 cursor-pointer items-center gap-2 border-2 border-border px-3 text-sm font-medium has-[[data-state=checked]]:border-brand-forest has-[[data-state=checked]]:bg-brand-gold/25"
                    >
                      <Checkbox
                        checked={selectedServices.includes(service.slug)}
                        onCheckedChange={() => toggleService(service.slug)}
                      />
                      {service.name}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium">Photos (optional)</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background py-5 text-sm text-muted-foreground hover:border-brand-forest hover:text-brand-forest"
                >
                  <ImagePlus className="size-6" />
                  Add photos (up to 6)
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
                {files.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {files.map((file, i) => (
                      <li
                        key={`${file.name}-${i}`}
                        className="flex items-center gap-1 rounded-full border bg-background px-3 py-1 text-xs"
                      >
                        {file.name}
                        <button
                          type="button"
                          onClick={() => removeFile(i)}
                          aria-label={`Remove ${file.name}`}
                        >
                          <X className="size-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="quote-name">Name</Label>
                  <Input
                    id="quote-name"
                    autoComplete="name"
                    className="h-11"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="quote-phone">Phone</Label>
                  <Input
                    id="quote-phone"
                    autoComplete="tel"
                    className="h-11"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <Label htmlFor="quote-email">Email (if you’d rather not give a phone)</Label>
                  <Input
                    id="quote-email"
                    autoComplete="email"
                    className="h-11"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <Label htmlFor="quote-details">Address or details (optional)</Label>
                  <Textarea id="quote-details" value={details} onChange={(e) => setDetails(e.target.value)} />
                </div>
                <div className="flex flex-col gap-3 sm:col-span-2">
                  <label className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                    <Checkbox
                      className="mt-0.5"
                      checked={serviceTexts}
                      onCheckedChange={(v) => setServiceTexts(v === true)}
                    />
                    <span>{SERVICE_CONSENT_TEXT} (Optional)</span>
                  </label>
                  {OFFER_PROMO_TEXTS && (
                    <label className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                      <Checkbox
                        className="mt-0.5"
                        checked={promoTexts}
                        onCheckedChange={(v) => setPromoTexts(v === true)}
                      />
                      <span>{PROMO_CONSENT_TEXT} (Optional)</span>
                    </label>
                  )}
                  <p className="text-xs text-muted-foreground">
                    See our{" "}
                    <Link href="/privacy" className="underline">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="/terms" className="underline">
                      Terms &amp; Conditions
                    </Link>
                    .
                  </p>
                </div>
              </div>

              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

              <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                variant="ghost"
                className="btn btn-gold h-14 rounded-none text-base hover:bg-brand-gold hover:text-brand-ink"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send my free quote request"
                )}
              </Button>

            </form>
            )}

            {result?.estimate && (
              <div className="mt-8 border-t pt-6">
                <p className="text-sm font-medium text-muted-foreground">
                  Estimated range
                </p>
                <p className="font-serif text-3xl font-semibold text-brand-forest">
                  ${result.estimate.low.toLocaleString()}–$
                  {result.estimate.high.toLocaleString()}
                </p>
                <ul className="mt-3 flex flex-col gap-1 text-sm text-muted-foreground">
                  {result.estimate.breakdown.map((b) => (
                    <li key={b.service}>
                      {b.service}: ${b.low.toLocaleString()}–$
                      {b.high.toLocaleString()}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">
                  {result.disclaimer}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

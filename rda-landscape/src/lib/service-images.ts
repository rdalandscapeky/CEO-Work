import { existsSync } from "node:fs";
import path from "node:path";

/**
 * AI-generated illustrations, one per service: public/services/<slug>.jpg.
 * A missing file just means no image. Server components only.
 *
 * Illustrations only. Never use these in the before/after gallery or anywhere
 * else that presents a picture as RDA Landscape's own work.
 */
export function serviceImage(slug: string): string | null {
  const src = `/services/${slug}.jpg`;
  return existsSync(path.join(process.cwd(), "public", src)) ? src : null;
}

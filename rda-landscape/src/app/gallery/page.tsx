import type { Metadata } from "next";

import { Gallery } from "@/components/sections/gallery";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Our Work | ${siteConfig.name}`,
  description: "Before and after photos from RDA Landscape jobs in Louisville.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Our work" intro="Photos from our own jobs. Drag the handle to compare." />
      <Gallery heading={false} />
    </>
  );
}

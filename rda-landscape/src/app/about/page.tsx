import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { About } from "@/components/sections/about";
import { FAQ } from "@/components/sections/faq";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About | ${siteConfig.name}`,
  description: `Meet ${siteConfig.owner}, owner of ${siteConfig.name} in Louisville, KY.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Who you’re hiring" intro="A local business run by its owner." />
      <About />
      <FAQ />
    </>
  );
}

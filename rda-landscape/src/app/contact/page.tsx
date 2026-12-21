import type { Metadata } from "next";

import { QuoteTool } from "@/components/sections/quote-tool";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Free Quote | ${siteConfig.name}`,
  description: `Request a free quote from ${siteConfig.name}, or call or text ${siteConfig.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <QuoteTool headingLevel="h1" />;
}

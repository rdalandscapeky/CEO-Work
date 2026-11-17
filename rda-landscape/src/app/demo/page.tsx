import type { Metadata } from "next";

import { TabNav } from "@/components/demo/tab-nav";
import { DemoHero } from "@/components/demo/demo-hero";
import { ScrollChapters } from "@/components/demo/scroll-chapters";
import { PatternPicker } from "@/components/demo/pattern-picker";
import { PriceCalculator } from "@/components/demo/price-calculator";
import {
  DemoBanner,
  DemoFAQ,
  Equipment,
  ServiceArea,
  StatsStrip,
} from "@/components/demo/demo-sections";

export const metadata: Metadata = {
  title: "Demo — Scroll Site | RDA Landscape",
  description: "Preview of the new one-page scrolling RDA Landscape site.",
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return (
    <div
      className="dark bg-brand-ink text-foreground"
      style={{ "--lime": "#b9e05b" } as React.CSSProperties}
    >
      <DemoBanner />
      <TabNav />
      <DemoHero />
      <ScrollChapters />
      <StatsStrip />
      <PatternPicker />
      <Equipment />
      <PriceCalculator />
      <ServiceArea />
      <DemoFAQ />
    </div>
  );
}

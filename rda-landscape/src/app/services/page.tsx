import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { Services } from "@/components/sections/services";
import { Steps } from "@/components/sections/steps";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Services | ${siteConfig.name}`,
  description: "Landscaping, lawn care, snow removal, junk removal, pressure washing, and window cleaning in Louisville, KY.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="What we do" intro="Six services, one number to call. Pick one to see what the job involves." />
      <Services />
      <Steps />
    </>
  );
}

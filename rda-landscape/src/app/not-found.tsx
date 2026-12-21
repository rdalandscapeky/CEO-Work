import Link from "next/link";

import { PageHero } from "@/components/page-hero";

export default function NotFound() {
  return (
    <PageHero title="That page got mowed" intro="It isn’t here. Try the home page or ask for a quote.">
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-gold">Home</Link>
        <Link href="/contact" className="btn btn-line">Free quote</Link>
      </div>
    </PageHero>
  );
}

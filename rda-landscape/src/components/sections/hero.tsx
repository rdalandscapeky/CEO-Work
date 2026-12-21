import Image from "next/image";
import { Check, MessageSquare, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const proof = ["Free estimates", "Licensed LLC, insured", "No contracts"];

export function Hero() {
  return (
    <section className="relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden bg-brand-ink px-6 py-20 text-center text-white">
      <Image src="/hero/lawn-stripes.jpg" alt="" fill priority sizes="100vw" quality={60} className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/60 via-brand-ink/80 to-brand-ink" />
      <div className="relative z-10 flex flex-col items-center gap-6">
        <p className="text-sm font-medium tracking-widest text-brand-gold-light uppercase">
          {siteConfig.name} · {siteConfig.serviceArea}
        </p>
        <h1 className="max-w-3xl font-serif text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Louisville lawn care, landscaping &amp; snow removal
        </h1>
        <p className="max-w-xl text-lg text-white/80">
          Plus junk removal, pressure washing, and window cleaning. One call, handled right the first time.
        </p>
        <div className="flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <Button size="lg" asChild className="h-12 bg-brand-gold text-brand-ink hover:bg-brand-gold-light">
            <a href="#quote">Get my free quote</a>
          </Button>
          <Button size="lg" variant="outline" asChild className="h-12 border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
            <a href={siteConfig.phoneHref}>
              <Phone aria-hidden /> Call {siteConfig.phone}
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="h-12 border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
            <a href={siteConfig.smsHref}>
              <MessageSquare aria-hidden /> Text us
            </a>
          </Button>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
          {proof.map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <Check aria-hidden className="size-4 text-brand-gold-light" /> {item}
            </li>
          ))}
        </ul>
        <p className="max-w-lg text-sm text-white/60">
          &ldquo;Whatever your hand finds to do, do it with all your might.&rdquo;{" "}
          <span className="text-brand-gold-light">— Ecclesiastes 9:10 (NIV)</span>
        </p>
      </div>
    </section>
  );
}

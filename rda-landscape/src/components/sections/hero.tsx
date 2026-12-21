import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageSquare, Phone } from "lucide-react";

import { serviceIcons } from "@/components/service-icons";
import { serviceImage } from "@/lib/service-images";
import { services, siteConfig } from "@/lib/site-config";

const proof = ["Free estimates", "Licensed LLC, insured", "No contracts"];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-ink text-white">
      <Image src={serviceImage("hero") ?? "/hero/lawn-stripes.jpg"} alt="" fill priority sizes="100vw" quality={60} className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink via-brand-ink/85 to-brand-ink/40" />
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-14 sm:px-6 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div>
          <p className="inline-block bg-brand-gold px-3 py-1 text-xs font-bold tracking-widest text-brand-ink uppercase">
            {siteConfig.name} · {siteConfig.city}, {siteConfig.state}
          </p>
          <h1 className="mt-5 font-serif text-6xl font-extrabold sm:text-7xl lg:text-8xl">
            Louisville lawn care, landscaping <span className="text-brand-gold">&amp; snow removal</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-white/85">
            Plus junk removal, pressure washing, and window cleaning. One call, handled right the first time.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#quote" className="flex h-14 items-center justify-center gap-2 bg-brand-gold px-8 text-base font-bold text-brand-ink hover:bg-brand-gold-light">
              Get my free quote <ArrowRight aria-hidden className="size-5" />
            </a>
            <a href={siteConfig.phoneHref} className="flex h-14 items-center justify-center gap-2 border-2 border-white/50 px-6 font-bold hover:bg-white/10">
              <Phone aria-hidden className="size-5" /> {siteConfig.phone}
            </a>
            <a href={siteConfig.smsHref} className="flex h-14 items-center justify-center gap-2 px-3 font-bold underline underline-offset-4">
              <MessageSquare aria-hidden className="size-5" /> Text us
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {proof.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-4 text-brand-gold" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Start a quote" className="border-t-4 border-brand-gold bg-brand-ivory p-5 text-brand-ink shadow-2xl">
          <p className="font-serif text-3xl font-extrabold uppercase">What needs doing?</p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {services.map((service) => {
              const Icon = serviceIcons[service.slug];
              return (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}#quote`} className="flex h-full min-h-20 flex-col justify-between gap-2 border-2 border-brand-ink/15 bg-white p-3 text-sm font-bold transition-colors hover:border-brand-ink hover:bg-brand-gold">
                    <Icon aria-hidden className="size-6 text-brand-forest" />
                    {service.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <p className="border-t border-white/15 px-5 py-4 text-center text-sm text-white/75">
        &ldquo;Whatever your hand finds to do, do it with all your might.&rdquo;{" "}
        <span className="text-brand-gold">— Ecclesiastes 9:10 (NIV)</span>
      </p>
    </section>
  );
}

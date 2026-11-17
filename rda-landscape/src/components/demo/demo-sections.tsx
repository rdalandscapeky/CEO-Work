import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/lib/site-config";
import { DEMO_FAQS, EQUIPMENT, STATS } from "./demo-data";

export function StatsStrip() {
  return (
    <section aria-label="At a glance" className="border-y border-white/10">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 md:grid-cols-4 md:divide-x">
        {STATS.map((s) => (
          <div key={s.value} className="px-4 py-8 text-center">
            <dt className="text-2xl font-extrabold tracking-tight text-white">{s.value}</dt>
            <dd className="mt-1 font-mono text-[10px] tracking-widest text-white/50 uppercase">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Equipment() {
  return (
    <section id="equipment" className="scroll-mt-28 border-t border-white/10 px-4 py-24 sm:px-6 lg:scroll-mt-14">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs tracking-[0.2em] text-white/60 uppercase">The rig</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Professional gear. <span className="text-(--lime) italic">Every visit.</span>
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EQUIPMENT.map((item, i) => (
            <li key={item.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <span className="font-mono text-xs text-(--lime)">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-bold text-white">{item.name}</h3>
              <p className="font-mono text-[10px] tracking-widest text-white/50 uppercase">{item.kind}</p>
              <p className="mt-4 text-sm text-white/70">{item.use}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceArea() {
  return (
    <section id="service-area" className="scroll-mt-28 border-t border-white/10 px-4 py-24 sm:px-6 lg:scroll-mt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-white/60 uppercase">Lawn care service area</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {siteConfig.city} <span className="text-(--lime) italic">&amp; nearby.</span>
          </h2>
          <p className="mt-4 max-w-md text-white/70">
            We mow, stripe and edge across {siteConfig.serviceArea} and the
            surrounding counties. Just outside the area? Call — we may still
            fit you into a route.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              <Phone className="size-4" /> {siteConfig.phone}
            </a>
            <Link
              href="/#quote"
              className="rounded-full bg-(--lime) px-5 py-2.5 text-sm font-semibold text-brand-ink hover:opacity-90"
            >
              Get a free quote
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_50%,#2f5940_0%,#141912_70%)]">
          <div className="absolute inset-0 bg-[linear-gradient(#ffffff0d_1px,transparent_1px),linear-gradient(90deg,#ffffff0d_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute top-1/2 left-1/2 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-(--lime)/40 bg-(--lime)/10" />
          <div className="absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15" />
          <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-brand-ink px-3 py-1.5 text-sm font-semibold text-white">
            <MapPin className="size-4 text-(--lime)" /> {siteConfig.city}, {siteConfig.state}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DemoFAQ() {
  return (
    <section id="faq" className="scroll-mt-28 border-t border-white/10 px-4 py-24 sm:px-6 lg:scroll-mt-14">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs tracking-[0.2em] text-white/60 uppercase">Questions</p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">FAQ</h2>
        <Accordion type="single" collapsible className="mt-8">
          {DEMO_FAQS.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-white/10">
              <AccordionTrigger className="text-base text-white">{f.q}</AccordionTrigger>
              <AccordionContent className="text-white/70">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function DemoBanner() {
  return (
    <div className="border-b border-(--lime)/30 bg-(--lime)/10 px-4 py-2 text-center text-xs text-white/80">
      Demo preview — not the live site.{" "}
      <Link href="/" className="font-semibold text-(--lime) underline-offset-2 hover:underline">
        Back to {siteConfig.domain}
      </Link>
    </div>
  );
}

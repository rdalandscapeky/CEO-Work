import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { serviceIcons } from "@/components/service-icons";
import { Badge } from "@/components/ui/badge";
import { serviceImage } from "@/lib/service-images";
import { services } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Services() {
  // Decided at build time, so it flips on the first deploy of the season.
  const month = new Date().getMonth() + 1;
  const snowSeason = [11, 12, 1, 2, 3].includes(month);
  const ordered = [...services].sort((a, b) =>
    snowSeason ? Number(b.slug === "snow-removal") - Number(a.slug === "snow-removal") : 0,
  );

  return (
    <section id="services" className="bg-background px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">What we do</h2>
          <p className="mt-3 text-muted-foreground">One crew, every job your property needs.</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ordered.map((service) => {
            const Icon = serviceIcons[service.slug];
            const image = serviceImage(service.slug);
            const highlight = snowSeason && service.slug === "snow-removal";
            return (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className={cn(
                    "group flex h-full flex-col gap-3 rounded-xl border bg-card p-6 transition-shadow hover:shadow-md",
                    highlight && "border-brand-gold shadow-[0_0_0_1px_var(--brand-gold)]",
                  )}
                >
                  {image && (
                    <span className="relative block aspect-3/2 overflow-hidden rounded-lg">
                      <Image src={image} alt="" fill sizes="(min-width: 1024px) 340px, (min-width: 768px) 45vw, 90vw" className="object-cover" />
                    </span>
                  )}
                  <span className="flex items-center justify-between gap-2">
                    <span className="flex size-11 items-center justify-center rounded-lg bg-brand-forest/10 text-brand-forest">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    {highlight && <Badge className="bg-brand-gold text-brand-ink">Book now — winter is here</Badge>}
                  </span>
                  <h3 className="text-xl font-semibold">{service.name}</h3>
                  <p className="flex-1 text-muted-foreground">{service.summary}</p>
                  <span className="flex items-center gap-1 text-sm font-medium text-brand-forest">
                    {service.name} details
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

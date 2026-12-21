import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { serviceIcons } from "@/components/service-icons";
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
    <section id="services" className="bg-background px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-5xl font-extrabold sm:text-7xl">
          One crew.<br />Every job.
        </h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {ordered.map((service, i) => {
            const Icon = serviceIcons[service.slug];
            const image = serviceImage(service.slug);
            const span = i === 0 ? "md:col-span-2" : i === 5 ? "md:col-span-3" : "";
            return (
              <li key={service.slug} className={cn("reveal", span)}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative isolate flex h-full min-h-72 flex-col justify-end overflow-hidden bg-brand-forest p-6 text-white"
                >
                  {image ? (
                    <>
                      <Image src={image} alt="" fill sizes="(min-width: 768px) 100vw, 100vw" className="-z-20 object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-ink via-brand-ink/70 to-brand-ink/10" />
                    </>
                  ) : (
                    <Icon aria-hidden strokeWidth={1} className="absolute -top-6 -right-6 -z-10 size-52 text-white/10 transition-transform duration-500 motion-safe:group-hover:rotate-12" />
                  )}
                  <ArrowUpRight aria-hidden className="absolute top-5 right-5 size-8 bg-brand-gold p-1.5 text-brand-ink" />
                  {snowSeason && service.slug === "snow-removal" && (
                    <span className="mb-3 self-start bg-brand-gold px-2 py-1 text-xs font-bold tracking-wide text-brand-ink uppercase">
                      Book now — winter is here
                    </span>
                  )}
                  <h3 className="font-serif text-4xl font-extrabold uppercase md:text-3xl lg:text-4xl">{service.name}</h3>
                  <p className="mt-1 max-w-md text-white/85">{service.summary}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

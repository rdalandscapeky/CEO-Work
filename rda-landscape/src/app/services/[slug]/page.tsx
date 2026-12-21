import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { QuoteTool } from "@/components/sections/quote-tool";
import { serviceImage } from "@/lib/service-images";
import { servicePages } from "@/lib/service-pages";
import { services, siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => services.find((s) => s.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = find((await params).slug);
  if (!service) return {};
  const page = servicePages[service.slug];
  const title = `${page.title} | ${siteConfig.name}`;
  const url = `/services/${service.slug}`;
  return {
    title,
    description: page.intro,
    alternates: { canonical: url },
    openGraph: { title, description: page.intro, url, type: "website", images: "/opengraph-image" },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = find((await params).slug);
  if (!service) notFound();
  const page = servicePages[service.slug];
  const image = serviceImage(service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: page.intro,
          url: `${siteConfig.siteUrl}/services/${service.slug}`,
          areaServed: siteConfig.serviceArea,
          provider: { "@id": `${siteConfig.siteUrl}/#business` },
        }}
      />
      <header className="relative isolate overflow-hidden bg-brand-ink px-5 py-20 text-white sm:px-6">
        {image && (
          <>
            <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink via-brand-ink/80 to-brand-ink/30" />
          </>
        )}
        <div className="mx-auto max-w-6xl">
          <Link href="/#services" className="text-sm font-bold text-brand-gold underline underline-offset-4">
            All services
          </Link>
          <h1 className="mt-4 max-w-3xl font-serif text-6xl font-extrabold sm:text-8xl">{page.title}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">{page.intro}</p>
          <a href="#quote" className="mt-8 inline-flex h-14 items-center bg-brand-gold px-8 font-bold text-brand-ink hover:bg-brand-gold-light">
            Get my free quote
          </a>
        </div>
      </header>
      <article className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6">
        <h2 className="font-serif text-4xl font-extrabold">What’s included</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {service.offerings.map((offering) => (
            <li key={offering} className="border-l-4 border-brand-gold bg-white px-4 py-3 font-medium">{offering}</li>
          ))}
        </ul>
        <h2 className="mt-12 font-serif text-4xl font-extrabold">Get a quote faster</h2>
        <p className="mt-3 text-lg text-muted-foreground">{page.ask}</p>
      </article>
      <QuoteTool initialService={service.slug} />
    </>
  );
}

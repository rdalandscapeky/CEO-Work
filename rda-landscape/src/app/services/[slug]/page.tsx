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
      <article className="mx-auto w-full max-w-3xl px-6 py-16">
        <Link href="/#services" className="text-sm text-brand-forest underline underline-offset-4">
          All services
        </Link>
        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">{page.title}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{page.intro}</p>
        {image && (
          <div className="relative mt-8 aspect-3/2 overflow-hidden rounded-xl">
            <Image src={image} alt="" fill priority sizes="(min-width: 768px) 720px, 90vw" className="object-cover" />
          </div>
        )}
        <h2 className="mt-10 font-serif text-2xl font-semibold">What’s included</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {service.offerings.map((offering) => (
            <li key={offering} className="ml-5 list-disc">{offering}</li>
          ))}
        </ul>
        <h2 className="mt-10 font-serif text-2xl font-semibold">Get a quote faster</h2>
        <p className="mt-3 text-muted-foreground">{page.ask}</p>
      </article>
      <QuoteTool initialService={service.slug} />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { QuoteTool } from "@/components/sections/quote-tool";
import { serviceImage } from "@/lib/service-images";
import { serviceDetail } from "@/lib/service-detail";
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
  const detail = serviceDetail[service.slug];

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
      <header className="stripes relative isolate overflow-hidden bg-brand-ink px-5 py-20 text-white sm:px-6">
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
          <a href="#quote" className="btn btn-gold mt-8">
            Get my free quote
          </a>
        </div>
      </header>
      <article className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6">
        <h2 className="font-serif text-4xl font-extrabold sm:text-6xl">What the job involves</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {detail.jobs.map((job) => (
            <li key={job.title} className="reveal border-t-8 border-brand-gold bg-white p-5 shadow-sm">
              <h3 className="font-serif text-2xl font-extrabold uppercase">{job.title}</h3>
              <p className="mt-2 text-muted-foreground">{job.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 font-serif text-4xl font-extrabold sm:text-5xl">How a visit goes</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {detail.steps.map((step, i) => (
            <li key={step} className="reveal flex gap-4 bg-brand-ink p-5 text-white">
              <span aria-hidden className="font-serif text-5xl font-extrabold text-brand-gold">{i + 1}</span>
              <span className="font-medium">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl font-extrabold">When to book</h2>
            <p className="mt-4 text-lg">{detail.timing}</p>
            <h2 className="mt-10 font-serif text-4xl font-extrabold">Get a quote faster</h2>
            <p className="mt-4 text-lg">{page.ask}</p>
          </div>
          <div>
            <h2 className="font-serif text-4xl font-extrabold">Common questions</h2>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {detail.faqs.map((faq) => (
                <details key={faq.q}>
                  <summary className="min-h-12 cursor-pointer py-4 font-bold">{faq.q}</summary>
                  <p className="pb-4 text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <h2 className="mt-16 font-serif text-3xl font-extrabold">Other services</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {services.filter((s) => s.slug !== service.slug).map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center border-2 border-brand-ink px-4 font-bold transition-colors hover:bg-brand-gold">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </article>
      <QuoteTool initialService={service.slug} />
    </>
  );
}

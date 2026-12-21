import { JsonLd } from "@/components/json-ld";
import { services, siteConfig } from "@/lib/site-config";

export function LocalBusinessSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "LandscapingBusiness",
        "@id": `${siteConfig.siteUrl}/#business`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        telephone: siteConfig.phoneHref.replace("tel:", ""),
        email: siteConfig.email,
        url: siteConfig.siteUrl,
        image: `${siteConfig.siteUrl}/opengraph-image`,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.state,
          addressCountry: "US",
        },
        areaServed: { "@type": "City", name: siteConfig.city },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Property services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: `${siteConfig.siteUrl}/services/${s.slug}` },
          })),
        },
        sameAs: [siteConfig.instagramUrl],
      }}
    />
  );
}

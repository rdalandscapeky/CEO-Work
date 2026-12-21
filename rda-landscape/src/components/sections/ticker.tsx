import { services } from "@/lib/site-config";

/** Decorative; the same services are listed as links elsewhere on the page. */
export function Ticker() {
  const names = [...services, ...services, ...services, ...services];
  return (
    <div aria-hidden className="overflow-hidden bg-brand-gold py-3 text-brand-ink">
      <div className="flex w-max gap-8 font-serif text-2xl font-extrabold whitespace-nowrap uppercase motion-safe:animate-ticker">
        {names.map((service, i) => (
          <span key={i} className="flex items-center gap-8">
            {service.name} <span>★</span>
          </span>
        ))}
      </div>
    </div>
  );
}

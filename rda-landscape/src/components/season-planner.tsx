"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const seasons = [
  { name: "Spring", jobs: [["Cleanup, edging, and fresh mulch", "landscaping"], ["First mows and crabgrass prevention", "lawn-maintenance"], ["Wash off winter grime", "pressure-washing"]] },
  { name: "Summer", jobs: [["Regular mowing and trimming", "lawn-maintenance"], ["Decks, patios, and siding", "pressure-washing"], ["Clear windows after pollen", "window-cleaning"]] },
  { name: "Fall", jobs: [["Aeration and overseeding", "lawn-maintenance"], ["Leaf removal and cutbacks", "landscaping"], ["Clear the garage before winter", "junk-removal"]] },
  { name: "Winter", jobs: [["Plowing and walk clearing", "snow-removal"], ["Salting and de-icing", "snow-removal"], ["Basement and storage cleanouts", "junk-removal"]] },
];

/** Opens on the current season. */
export function SeasonPlanner({ initial }: { initial: number }) {
  const [active, setActive] = useState(initial);
  return (
    <section aria-labelledby="planner-title" className="bg-brand-ivory px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 id="planner-title" className="font-serif text-5xl font-extrabold sm:text-7xl">Your yard, season by season</h2>
        <div className="mt-8 grid grid-cols-4 border-2 border-brand-ink">
          {seasons.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="min-h-14 font-serif text-xl font-extrabold uppercase transition-colors hover:bg-brand-gold/40 aria-pressed:bg-brand-ink aria-pressed:text-brand-gold sm:text-2xl">
              {s.name}
            </button>
          ))}
        </div>
        <ul key={active} className="mt-4 grid gap-3 md:grid-cols-3">
          {seasons[active].jobs.map(([label, slug], i) => (
            <li key={label} className="rise" style={{ animationDelay: `${i * 80}ms` }}>
              <Link href={`/services/${slug}`} className="group flex h-full min-h-28 items-end justify-between gap-3 border-b-8 border-brand-gold bg-white p-5 text-lg font-bold transition-transform hover:-translate-y-1">
                {label}
                <ArrowRight aria-hidden className="size-6 shrink-0 transition-transform group-hover:translate-x-2" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

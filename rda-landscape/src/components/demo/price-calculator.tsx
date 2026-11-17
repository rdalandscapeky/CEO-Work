"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { DEMO_PRICES } from "./demo-data";

type SizeId = (typeof DEMO_PRICES.sizes)[number]["id"];
type FreqId = (typeof DEMO_PRICES.frequencies)[number]["id"];
type AddOnId = (typeof DEMO_PRICES.addOns)[number]["id"];

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const range = (n: number) =>
  `${money(n * (1 - DEMO_PRICES.spread))}–${money(n * (1 + DEMO_PRICES.spread))}`;

export function PriceCalculator() {
  const [size, setSize] = useState<SizeId>("half");
  const [freq, setFreq] = useState<FreqId>("weekly");
  const [addOns, setAddOns] = useState<Set<AddOnId>>(new Set(["edges"]));

  const sizeRow = DEMO_PRICES.sizes.find((s) => s.id === size) ?? DEMO_PRICES.sizes[0];
  const freqRow =
    DEMO_PRICES.frequencies.find((f) => f.id === freq) ?? DEMO_PRICES.frequencies[0];
  const addOnTotal = DEMO_PRICES.addOns
    .filter((a) => addOns.has(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const perVisit = (sizeRow.perVisit + addOnTotal) * freqRow.multiplier;
  const perMonth = perVisit * freqRow.visitsPerMonth;
  const perSeason = perVisit * freqRow.visitsPerSeason;

  function toggle(id: AddOnId) {
    setAddOns((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section id="pricing" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:scroll-mt-14">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-white/60 uppercase">
            Lawn mowing cost · {siteConfig.city}, {siteConfig.state}
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Price your lawn
            <br />
            in <span className="text-(--lime) italic">20 seconds.</span>
          </h2>

          <Group label="How big is the yard?">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Yard size">
              {DEMO_PRICES.sizes.map((s) => (
                <Choice
                  key={s.id}
                  selected={s.id === size}
                  onClick={() => setSize(s.id)}
                  label={s.label}
                  hint={s.hint}
                />
              ))}
            </div>
          </Group>

          <Group label="How often?">
            <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Mowing frequency">
              {DEMO_PRICES.frequencies.map((f) => (
                <Choice
                  key={f.id}
                  selected={f.id === freq}
                  onClick={() => setFreq(f.id)}
                  label={f.label}
                  hint={f.hint}
                />
              ))}
            </div>
          </Group>

          <Group label="Add to every visit">
            <div className="grid gap-2 sm:grid-cols-3">
              {DEMO_PRICES.addOns.map((a) => {
                const on = addOns.has(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="switch"
                    aria-checked={on}
                    onClick={() => toggle(a.id)}
                    className={cn(
                      "flex items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors",
                      on ? "border-(--lime) bg-(--lime)/10" : "border-white/10 bg-white/[0.03] hover:border-white/30",
                    )}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-white">{a.label}</span>
                      <span className="block text-xs text-white/50">{a.hint}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors",
                        on ? "bg-(--lime)" : "bg-white/20",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 size-4 rounded-full bg-brand-ink transition-[left]",
                          on ? "left-[18px]" : "left-0.5",
                        )}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </Group>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 lg:sticky lg:top-24">
          <p className="font-mono text-[11px] tracking-widest text-white/50 uppercase">Per visit</p>
          <p className="mt-1 text-4xl font-extrabold text-white tabular-nums" aria-live="polite">
            {range(perVisit)}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 p-3">
              <p className="font-mono text-[10px] tracking-widest text-white/50 uppercase">Per month</p>
              <p className="mt-1 font-semibold text-white tabular-nums">{range(perMonth)}</p>
            </div>
            <div className="rounded-lg border border-white/10 p-3">
              <p className="font-mono text-[10px] tracking-widest text-white/50 uppercase">Apr–Oct season</p>
              <p className="mt-1 font-semibold text-white tabular-nums">{range(perSeason)}</p>
            </div>
          </div>
          <ul className="mt-5 flex flex-col gap-2 text-sm text-white/75">
            <li className="flex gap-2"><Check className="size-4 shrink-0 text-(--lime)" />{freq === "weekly" ? "Mowed on the same day every week" : "Mowed on the same day every other week"}</li>
            {DEMO_PRICES.addOns.filter((a) => addOns.has(a.id)).map((a) => (
              <li key={a.id} className="flex gap-2"><Check className="size-4 shrink-0 text-(--lime)" />{a.label}</li>
            ))}
            <li className="flex gap-2"><Check className="size-4 shrink-0 text-(--lime)" />Everything blown off before we leave</li>
          </ul>
          <Link
            href="/#quote"
            className="mt-6 block rounded-full bg-(--lime) py-3 text-center text-sm font-semibold text-brand-ink hover:opacity-90"
          >
            Get my exact quote
          </Link>
          <p className="mt-3 text-center text-xs text-white/50">
            Ballpark only — every yard is different. Exact price after we see the lawn.
          </p>
        </div>
      </div>
    </section>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-8">
      <p className="mb-3 font-mono text-[11px] tracking-widest text-white/60 uppercase">{label}</p>
      {children}
    </div>
  );
}

function Choice({
  selected,
  onClick,
  label,
  hint,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  hint: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={cn(
        "rounded-lg border px-3 py-2.5 text-left transition-colors",
        selected ? "border-(--lime) bg-(--lime)/10" : "border-white/10 bg-white/[0.03] hover:border-white/30",
      )}
    >
      <span className="block text-sm font-semibold text-white">{label}</span>
      <span className="block text-xs text-white/50">{hint}</span>
    </button>
  );
}

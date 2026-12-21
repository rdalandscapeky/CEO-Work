"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

/** Drag (or use arrow keys) to compare. */
export function BeforeAfter({ before, after, caption }: { before: string; after: string; caption: string }) {
  const [split, setSplit] = useState(50);
  const sizes = "(min-width: 768px) 560px, 95vw";
  return (
    <figure className="reveal">
      <div className="relative aspect-4/3 overflow-hidden has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-gold">
        <Image src={after} alt={`After: ${caption}`} fill sizes={sizes} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <Image src={before} alt={`Before: ${caption}`} fill sizes={sizes} className="object-cover" />
        </div>
        <span aria-hidden className="absolute top-3 left-3 bg-brand-ink px-2 py-1 text-xs font-bold text-white uppercase">Before</span>
        <span aria-hidden className="absolute top-3 right-3 bg-brand-gold px-2 py-1 text-xs font-bold text-brand-ink uppercase">After</span>
        <span aria-hidden className="absolute inset-y-0 w-1 -translate-x-1/2 bg-brand-gold" style={{ left: `${split}%` }}>
          <MoveHorizontal className="absolute top-1/2 left-1/2 size-10 -translate-1/2 rounded-full bg-brand-gold p-2 text-brand-ink" />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={`Compare before and after: ${caption}`}
          className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-3 font-serif text-2xl font-bold uppercase">{caption}</figcaption>
    </figure>
  );
}

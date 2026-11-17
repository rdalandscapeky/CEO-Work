"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";

import { cn } from "@/lib/utils";

const PATTERNS = [
  { id: "straight", label: "Straight", hint: "The classic", angles: [0] },
  { id: "diagonal", label: "Diagonal", hint: "Makes a yard look wider", angles: [45] },
  { id: "checkerboard", label: "Checkerboard", hint: "Ballpark look", angles: [0, 90] },
  { id: "diamond", label: "Diamond", hint: "Show-off", angles: [45, -45] },
] as const;

type PatternId = (typeof PATTERNS)[number]["id"];

// Lawn geometry in SVG units.
const LAWN = { x: 30, y: 70, w: 300, h: 170 };
const DECK = 22; // one deck-width per pass
const CX = LAWN.x + LAWN.w / 2;
const CY = LAWN.y + LAWN.h / 2;
const ACRES = 1.0;
const MIN_PER_PASS = 1.2;
const SETUP_MIN = 8;

interface Pass {
  angle: number;
  x: number; // stripe left edge in the rotated frame
  len: number; // stripe length in the rotated frame
  light: boolean;
  reverse: boolean;
}

function buildPasses(angles: readonly number[]): Pass[] {
  const passes: Pass[] = [];
  for (const angle of angles) {
    const rad = (angle * Math.PI) / 180;
    const across = Math.abs(LAWN.w * Math.cos(rad)) + Math.abs(LAWN.h * Math.sin(rad));
    const len = Math.abs(LAWN.w * Math.sin(rad)) + Math.abs(LAWN.h * Math.cos(rad));
    const count = Math.ceil(across / DECK);
    for (let k = 0; k < count; k++) {
      passes.push({
        angle,
        x: CX - across / 2 + k * DECK,
        len,
        light: k % 2 === 0,
        reverse: k % 2 === 1,
      });
    }
  }
  return passes;
}

export function PatternPicker() {
  const reduce = useReducedMotion();
  const [patternId, setPatternId] = useState<PatternId>("checkerboard");
  const pattern = PATTERNS.find((p) => p.id === patternId) ?? PATTERNS[0];
  const passes = useMemo(() => buildPasses(pattern.angles), [pattern]);
  const total = passes.length;

  const [shown, setShown] = useState(Math.round(total * 0.3));
  const [playing, setPlaying] = useState(false);

  // New pattern → start from the top and play (unless reduced motion).
  function choose(id: PatternId) {
    setPatternId(id);
    setShown(0);
    setPlaying(!reduce);
  }

  const done = Math.min(shown, total);
  const isPlaying = playing && done < total;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => setShown((s) => s + 1), 180);
    return () => clearTimeout(timer);
  }, [isPlaying, done]);

  const pct = total ? Math.round((done / total) * 100) : 0;
  const minutes = Math.round(SETUP_MIN + total * MIN_PER_PASS);
  const current = done > 0 ? passes[done - 1] : null;

  return (
    <section id="patterns" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:scroll-mt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[2fr_3fr]">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-white/60 uppercase">
            Lawn striping patterns
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Pick your <span className="text-(--lime) italic">pattern.</span>
          </h2>
          <p className="mt-4 text-sm text-white/70">
            Stripes aren&apos;t paint. Each pass bends the grass one way. Bent
            away from you, it catches the sun and reads light. Bent toward
            you, you see the shaded side and it reads dark. Pick a pattern
            and watch the mower lay it, one deck-width at a time.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Stripe pattern">
            {PATTERNS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={p.id === patternId}
                onClick={() => choose(p.id)}
                className={cn(
                  "rounded-lg border px-3 py-2.5 text-left transition-colors",
                  p.id === patternId
                    ? "border-(--lime) bg-(--lime)/10"
                    : "border-white/10 bg-white/[0.03] hover:border-white/30",
                )}
              >
                <span className="block text-sm font-semibold text-white">{p.label}</span>
                <span className="block text-xs text-white/50">{p.hint}</span>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-white/60 uppercase">
              <label htmlFor="pass-scrub">Scrub the passes</label>
              <span className="tabular-nums">
                {done} / {total}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (done >= total) {
                    setShown(0);
                    setPlaying(true);
                  } else {
                    setPlaying(!isPlaying);
                  }
                }}
                aria-label={isPlaying ? "Pause" : done >= total ? "Replay" : "Play"}
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-(--lime) text-brand-ink"
              >
                {isPlaying ? <Pause className="size-4" /> : done >= total ? <RotateCcw className="size-4" /> : <Play className="size-4" />}
              </button>
              <input
                id="pass-scrub"
                type="range"
                min={0}
                max={total}
                value={done}
                onChange={(e) => {
                  setPlaying(false);
                  setShown(Number(e.target.value));
                }}
                className="w-full accent-(--lime)"
              />
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-3 divide-x divide-white/10 rounded-lg border border-white/10 text-center">
            <Stat label="Passes" value={String(total)} />
            <Stat label="On site" value={`${minutes} min`} />
            <Stat label="Done" value={`${pct}%`} />
          </dl>
        </div>

        <figure className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <svg viewBox="0 0 360 260" className="w-full" role="img" aria-label={`${pattern.label} stripe pattern, ${pct}% mowed`}>
            <defs>
              <clipPath id="lawn-clip">
                <rect x={LAWN.x} y={LAWN.y} width={LAWN.w} height={LAWN.h} />
              </clipPath>
            </defs>

            {/* house */}
            <rect x="120" y="14" width="120" height="44" fill="#e9e6dc" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={130 + i * 18} y="26" width="8" height="12" fill="#3b4652" />
            ))}
            <rect x="174" y="40" width="12" height="18" fill="#3b4652" />
            {/* driveway */}
            <rect x={LAWN.x + LAWN.w} y="58" width="22" height="190" fill="#c9c6bd" />

            {/* uncut lawn */}
            <rect x={LAWN.x} y={LAWN.y} width={LAWN.w} height={LAWN.h} fill="#4c8a2e" />

            <g clipPath="url(#lawn-clip)">
              {passes.slice(0, done).map((p, i) => (
                <rect
                  key={i}
                  x={p.x}
                  y={CY - p.len / 2}
                  width={DECK}
                  height={p.len}
                  transform={`rotate(${p.angle} ${CX} ${CY})`}
                  fill={p.light ? "#ffffff" : "#0b2a06"}
                  opacity={p.light ? 0.16 : 0.2}
                />
              ))}
              {current && (
                <g transform={`rotate(${current.angle} ${CX} ${CY})`}>
                  <rect
                    x={current.x + DECK / 2 - 6}
                    y={current.reverse ? CY - current.len / 2 + 4 : CY + current.len / 2 - 14}
                    width="12"
                    height="10"
                    rx="2"
                    fill="#141912"
                    stroke="#ffffff"
                    strokeWidth="1"
                  />
                </g>
              )}
            </g>
            <rect x={LAWN.x} y={LAWN.y} width={LAWN.w} height={LAWN.h} fill="none" stroke="#ffffff22" />
          </svg>
          <figcaption className="mt-2 flex gap-2 font-mono text-[10px] tracking-widest text-white/60 uppercase">
            <span className="rounded bg-white/10 px-2 py-1">Top-down · {ACRES.toFixed(1)} ac</span>
            <span className="rounded bg-white/10 px-2 py-1">{pattern.label}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="py-3">
      <dt className="font-mono text-[10px] tracking-widest text-white/50 uppercase">{label}</dt>
      <dd className="mt-1 text-lg font-bold text-white tabular-nums">{value}</dd>
    </div>
  );
}

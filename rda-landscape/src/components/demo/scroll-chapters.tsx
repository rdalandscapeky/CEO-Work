"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { cn } from "@/lib/utils";
import { CHAPTERS, type Chapter } from "./demo-data";

const COUNT = CHAPTERS.length;
const TOTAL_PASSES = 22;
/**
 * Each chapter's anchor marks the start of its 100svh slice (so the tab
 * highlights as soon as the chapter appears). Tab clicks scroll this much
 * further in, past the sticky nav's height (up to ~100px), so the jump
 * never stops in the previous chapter.
 */
const ANCHOR_OFFSET_SVH = 30;

/**
 * Pinned, full-screen "story" section. The media layer sticks while the
 * page scrolls; scroll progress crossfades the chapters, zooms the photos,
 * scrubs a chapter's video (once Ryland adds clips), and ticks the job
 * sheet. Each chapter has a 100vh invisible anchor so the tab bar can jump
 * straight to it.
 */
export function ScrollChapters() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const [index, setIndex] = useState(0);
  const [passes, setPasses] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setIndex(Math.min(COUNT - 1, Math.max(0, Math.floor(p * COUNT))));
    setPasses(Math.round(Math.min(1, Math.max(0, p)) * TOTAL_PASSES));
  });

  const chapter = CHAPTERS[index];

  return (
    <section
      ref={ref}
      aria-label="How we cut a lawn"
      className="relative"
      style={{ height: `${(COUNT + 1) * 100}svh` }}
    >
      {CHAPTERS.map((c, i) => (
        <div
          key={c.id}
          id={c.id}
          data-jump-offset-svh={ANCHOR_OFFSET_SVH}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-svh"
          style={{ top: `${i * 100}svh` }}
        />
      ))}

      <div className="sticky top-0 h-svh overflow-hidden">
        {CHAPTERS.map((c, i) => (
          <ChapterLayer key={c.id} chapter={c} index={i} progress={scrollYProgress} />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/90 via-brand-ink/40 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="max-w-md" aria-live="polite">
            <p className="font-mono text-xs tracking-[0.2em] text-(--lime) uppercase">
              {chapter.step}
            </p>
            <h2 className="mt-3 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
              {chapter.title}
            </h2>
            <p className="mt-4 text-sm text-white/80 sm:text-base">{chapter.body}</p>
          </div>
        </div>

        <JobSheet chapter={chapter} index={index} passes={passes} />

        <div className="absolute right-4 bottom-6 flex gap-2 sm:right-6" aria-hidden="true">
          {CHAPTERS.map((c, i) => (
            <span
              key={c.id}
              className={cn(
                "h-1 w-8 rounded-full transition-colors",
                i <= index ? "bg-(--lime)" : "bg-white/25",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ChapterLayer({
  chapter,
  index,
  progress,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const start = index / COUNT;
  const end = (index + 1) / COUNT;
  const fade = 0.04;

  const opacity = useTransform(
    progress,
    index === 0
      ? [end - fade, end]
      : index === COUNT - 1
        ? [start - fade, start]
        : [start - fade, start, end - fade, end],
    index === 0 ? [1, 0] : index === COUNT - 1 ? [0, 1] : [0, 1, 1, 0],
  );
  const scale = useTransform(progress, [start, end], reduce ? [1, 1] : [1, 1.15]);

  useMotionValueEvent(progress, "change", (p) => {
    const video = videoRef.current;
    if (!video || reduce || !Number.isFinite(video.duration)) return;
    const local = Math.min(1, Math.max(0, (p - start) / (end - start)));
    video.currentTime = local * video.duration;
  });

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.div style={{ scale }} className="absolute inset-0">
        {chapter.video ? (
          <video
            ref={videoRef}
            src={chapter.video}
            poster={chapter.image}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="size-full object-cover"
          />
        ) : chapter.visual === "blades" ? (
          <BladesVisual />
        ) : chapter.image ? (
          <Image
            src={chapter.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        ) : null}
      </motion.div>
    </motion.div>
  );
}

/** Code-drawn stand-in for an under-deck clip: spinning blades over turf. */
function BladesVisual() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#3a4436_0%,#141912_70%)]">
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[repeating-linear-gradient(100deg,#2f5a1f_0_6px,#3f7a2a_6px_10px,#264a18_10px_15px)] opacity-90" />
      <div className="absolute inset-x-0 top-[18%] flex justify-center gap-[6vw]">
        {[0, 1, 2].map((i) => (
          <svg
            key={i}
            viewBox="0 0 100 100"
            className="size-[22vw] max-w-56 motion-safe:animate-spin"
            style={{ animationDuration: `${0.35 + i * 0.05}s` }}
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="48" fill="#ffffff08" stroke="#ffffff22" />
            <rect x="4" y="46" width="92" height="8" rx="3" fill="#c9d1c4" />
            <circle cx="50" cy="50" r="7" fill="#8a9386" />
          </svg>
        ))}
      </div>
    </div>
  );
}

function JobSheet({
  chapter,
  index,
  passes,
}: {
  chapter: Chapter;
  index: number;
  passes: number;
}) {
  return (
    <div className="absolute top-28 right-4 w-44 rounded-xl border border-white/15 bg-brand-ink/70 p-3 font-mono text-[10px] sm:w-56 sm:p-4 sm:text-[11px] text-white/80 backdrop-blur-md sm:right-6 lg:top-20">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="tracking-widest text-white/60">0{index + 1} · JOB SHEET</span>
        <span className="flex items-center gap-1 text-(--lime)">
          <span className="size-1.5 rounded-full bg-(--lime) motion-safe:animate-pulse" />
          LIVE
        </span>
      </div>
      <dl className="mt-2 flex flex-col gap-1.5">
        {chapter.sheet.map((row) => (
          <div key={row.label} className="flex justify-between gap-3">
            <dt className="text-white/50">{row.label}</dt>
            <dd className="text-right text-white">{row.value}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-3">
          <dt className="text-white/50">Passes</dt>
          <dd className="text-white tabular-nums">
            {passes} of {TOTAL_PASSES}
          </dd>
        </div>
      </dl>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-(--lime) transition-[width] duration-150"
          style={{ width: `${(passes / TOTAL_PASSES) * 100}%` }}
        />
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

import { siteConfig } from "@/lib/site-config";

export function DemoHero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 800], [1, reduce ? 1 : 1.12]);

  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0 -z-10">
        <Image
          src="/hero/lawn-stripes.jpg"
          alt="Freshly striped lawn cut by RDA Landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-ink via-brand-ink/50 to-brand-ink/10" />

      <div className="mx-auto w-full max-w-7xl px-4 pt-40 pb-16 sm:px-6 sm:pb-24">
        <p className="font-mono text-xs tracking-[0.2em] text-white/70 uppercase">
          Lawn mowing · striping · edging — {siteConfig.serviceArea}
        </p>
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-4 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-tight text-white sm:text-7xl"
        >
          Clean stripes.
          <br />
          <span className="text-(--lime) italic">Crisp edges.</span>
        </motion.h1>
        <p className="mt-6 max-w-md text-base text-white/80">
          Weekly mowing, pattern striping and hard edging by one local crew
          that shows up on the same day every week. Scroll and watch the lawn
          come together.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#mowing"
            className="flex items-center gap-2 rounded-full bg-(--lime) px-5 py-2.5 text-sm font-semibold text-brand-ink hover:opacity-90"
          >
            <ArrowDown className="size-4" />
            Watch the cut
          </a>
          <a
            href="#pricing"
            className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Price my lawn
          </a>
          <Link
            href="/#quote"
            className="px-2 text-sm font-medium text-white/70 underline-offset-4 hover:text-white hover:underline"
          >
            or get a photo quote
          </Link>
        </div>
      </div>
    </section>
  );
}

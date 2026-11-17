"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { DEMO_TABS } from "./demo-data";

/**
 * Sticky brand bar + section tabs for the one-page scroll demo.
 * Tabs are plain hash links (work without JS); with JS they smooth-scroll,
 * highlight the section you're in, and drive a reading-progress bar.
 */
export function TabNav() {
  const navRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 0;
      let current: string | null = null;
      for (const tab of DEMO_TABS) {
        const el = document.getElementById(tab.id);
        if (el && el.getBoundingClientRect().top <= navBottom + 2) {
          current = tab.id;
        }
      }
      setActive(current);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the active tab visible in the horizontally scrolling mobile row.
  useEffect(() => {
    if (!active || !tabsRef.current) return;
    const link = tabsRef.current.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!link) return;
    const row = tabsRef.current;
    const left = link.offsetLeft - row.clientWidth / 2 + link.clientWidth / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  function jumpTo(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const el = document.getElementById(id);
    if (!el) return; // fall back to native hash navigation
    e.preventDefault();
    const navHeight = navRef.current?.offsetHeight ?? 0;
    const extraSvh = Number(el.dataset.jumpOffsetSvh ?? 0);
    const extra = Number.isFinite(extraSvh) ? (extraSvh / 100) * window.innerHeight : 0;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight + extra;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav
      ref={navRef}
      aria-label="Page sections"
      className="sticky top-0 z-50 border-b border-white/10 bg-brand-ink/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-4 sm:px-6 lg:flex-nowrap">
        <Link
          href="/"
          className="flex h-14 shrink-0 items-center font-serif text-lg font-semibold tracking-tight text-white"
        >
          RDA <span className="ml-1 text-brand-gold-light">Landscape</span>
        </Link>

        <div
          ref={tabsRef}
          className="order-3 -mx-4 flex w-[calc(100%+2rem)] gap-1 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:order-none lg:mx-auto lg:w-auto lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden"
        >
          {DEMO_TABS.map((tab) => {
            const isActive = active === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                data-tab={tab.id}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => jumpTo(e, tab.id)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
                  isActive
                    ? "bg-(--lime) text-brand-ink"
                    : "text-white/70 hover:bg-white/10 hover:text-white",
                )}
              >
                {tab.label}
              </a>
            );
          })}
        </div>

        <div className="ml-auto flex h-14 items-center gap-3 lg:ml-0">
          <a
            href={siteConfig.phoneHref}
            aria-label={`Call ${siteConfig.phone}`}
            className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
          >
            <Phone className="size-4" />
            <span className="hidden xl:inline">{siteConfig.phone}</span>
          </a>
          <Link
            href="/#quote"
            className="rounded-full bg-(--lime) px-4 py-1.5 text-sm font-semibold text-brand-ink transition-opacity hover:opacity-90"
          >
            Free quote
          </Link>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5" aria-hidden="true">
        <div
          className="h-full origin-left bg-(--lime)"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </nav>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { hasReviews } from "@/components/sections/reviews";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  ...(hasReviews ? [{ href: "/#reviews", label: "Reviews" }] : []),
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-brand-gold bg-brand-ink/95 backdrop-blur supports-[backdrop-filter]:bg-brand-ink/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-serif text-3xl font-extrabold tracking-tight text-white uppercase"
        >
          RDA <span className="text-brand-gold-light">Landscape</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-sm font-medium text-white/85 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-gold after:transition-transform hover:text-white hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
          >
            <Phone className="size-4" />
            {siteConfig.phone}
          </a>
          <Link href="/#quote" className="btn btn-gold btn-sm">
            Get a Free Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="-mr-2 flex size-11 items-center justify-center text-white md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-brand-ink px-4 pb-6 md:hidden">
          <nav className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium text-white/85 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
            >
              <Phone className="size-4" />
              {siteConfig.phone}
            </a>
            <Button
              asChild
              className="bg-brand-gold text-brand-ink hover:bg-brand-gold-light"
              onClick={() => setOpen(false)}
            >
              <Link href="/#quote">Get a Free Quote</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

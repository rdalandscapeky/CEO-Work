import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site-config";

/** Call, text, and quote stay one tap away on phones. */
export function MobileCta() {
  const item = "flex min-h-14 items-center justify-center gap-2 text-sm font-semibold";
  return (
    <nav
      aria-label="Contact"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-white/10 bg-brand-ink pb-[env(safe-area-inset-bottom)] text-white md:hidden"
    >
      <a href={siteConfig.phoneHref} className={item}>
        <Phone aria-hidden className="size-4" /> Call
      </a>
      <a href={siteConfig.smsHref} className={item}>
        <MessageSquare aria-hidden className="size-4" /> Text
      </a>
      <Link href="/#quote" className={`${item} bg-brand-gold text-brand-ink`}>
        Free quote
      </Link>
    </nav>
  );
}

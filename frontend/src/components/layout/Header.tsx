"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { QrCode, Share2, Utensils } from "lucide-react";
import { categories, locale } from "@/data/menu";

export function Brand() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 rounded-lg" aria-label={locale.brand.homeLabel}>
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary shadow-[0_6px_18px_rgba(245,197,66,0.28)] md:h-11 md:w-11">
        <Utensils size={21} aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-display text-base font-bold leading-none tracking-tight text-cream md:text-lg">{locale.brand.wordmark}</span>
        <span className="hidden truncate text-xs text-light-yellow/90 sm:block">{locale.brand.tagline}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const activeCategory = pathname.split("/").filter(Boolean).at(-1);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-white/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 md:flex-nowrap md:px-8 md:py-4">
        <Brand />
        <div className="flex shrink-0 items-center gap-2 md:order-3">
          <Link href="/share" aria-label={locale.navigation.shareMenu} className="icon-button h-10 w-10 md:h-11 md:w-11"><Share2 size={18} aria-hidden="true" /></Link>
          <Link href="/qr" aria-label={locale.navigation.createQr} className="primary-button h-10 px-3 md:h-11 md:px-5">
            <QrCode size={18} />
            <span className="hidden text-sm font-bold sm:inline">{locale.navigation.createQr}</span>
          </Link>
        </div>
        <nav aria-label={locale.navigation.categoriesLabel} className="mobile-category-nav order-3 hidden w-full items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/4.5 p-1 md:order-2 md:flex md:w-auto md:gap-1.5 md:bg-surface/45 md:p-1.5">
          <Link href="/menu" className={`nav-chip ${pathname === "/menu" || pathname === "/" ? "nav-chip-active" : ""}`}>{locale.navigation.allMenu}</Link>
          {categories.map((item) => (
            <Link key={item.slug} href={`/menu/${item.slug}`} className={`nav-chip ${activeCategory === item.slug ? "nav-chip-active" : ""}`}>{item.name}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

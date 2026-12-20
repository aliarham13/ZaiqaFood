"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { QrCode, Share2, Utensils } from "lucide-react";
import type { CategorySlug } from "@/types/menu";

export function Brand() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 rounded-lg" aria-label="Zaiqa Food home">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary shadow-[0_6px_18px_rgba(245,197,66,0.28)] md:h-11 md:w-11">
        <Utensils size={21} aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-display text-base font-bold leading-none tracking-tight text-cream md:text-lg">ZAIQA FOOD</span>
        <span className="hidden truncate text-xs text-light-yellow/90 sm:block">Freshly Made, Always Delicious</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const category = pathname.split("/").filter(Boolean).at(-1) as CategorySlug | undefined;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-dark-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 md:px-8 md:py-4">
        <Brand />
        <nav aria-label="Menu categories" className="hidden items-center gap-1 rounded-full border border-white/10 bg-surface/60 p-1.5 backdrop-blur-xl md:flex">
          <Link href="/menu" className={`rounded-full px-4 py-2 text-sm font-semibold ${pathname === "/menu" || pathname === "/" ? "bg-primary text-on-primary" : "text-cream hover:text-warm-yellow"}`}>All Menu</Link>
          {(["shawarma", "burger", "pizza"] as CategorySlug[]).map((slug) => (
            <Link key={slug} href={`/menu/${slug}`} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${category === slug ? "bg-primary text-on-primary" : "text-cream hover:text-warm-yellow"}`}>{slug}</Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link href="/share" aria-label="Share menu link" className="icon-button h-10 w-10 md:h-11 md:w-11"><Share2 size={18} /></Link>
          <Link href="/qr" aria-label="Create QR Link" className="primary-button h-10 px-3 md:h-11 md:px-5">
            <QrCode size={18} />
            <span className="hidden text-sm font-bold sm:inline">Create QR</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

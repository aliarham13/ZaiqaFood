"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Beef, House, Pizza, Sandwich, UtensilsCrossed } from "lucide-react";
import { categories, locale } from "@/data/menu";
import type { CategorySlug } from "@/types/menu";

const categoryIcons = {
  shawarma: Sandwich,
  burger: Beef,
  fries: UtensilsCrossed,
  pizza: Pizza,
} satisfies Record<CategorySlug, typeof House>;

export default function MobileMenuNav() {
  const pathname = usePathname();

  return (
    <nav aria-label={locale.navigation.categoriesLabel} className="mobile-bottom-nav md:hidden">
      <div className="mobile-bottom-nav-inner">
        <Link
          href="/"
          aria-current={pathname === "/" || pathname === "/menu" ? "page" : undefined}
          className={`mobile-bottom-nav-link ${pathname === "/" || pathname === "/menu" ? "mobile-bottom-nav-link-active" : ""}`}
        >
          <House size={19} aria-hidden="true" />
          <span>{locale.navigation.allMenu}</span>
        </Link>
        {categories.map((category) => {
          const active = pathname === `/menu/${category.slug}`;
          const Icon = categoryIcons[category.slug];
          return (
            <Link
              key={category.slug}
              href={`/menu/${category.slug}`}
              aria-current={active ? "page" : undefined}
              className={`mobile-bottom-nav-link ${active ? "mobile-bottom-nav-link-active" : ""}`}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{category.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

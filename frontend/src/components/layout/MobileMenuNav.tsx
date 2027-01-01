"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Utensils } from "lucide-react";
import { categories, locale } from "@/data/menu";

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
          return (
            <Link
              key={category.slug}
              href={`/menu/${category.slug}`}
              aria-current={active ? "page" : undefined}
              className={`mobile-bottom-nav-link ${active ? "mobile-bottom-nav-link-active" : ""}`}
            >
              <Utensils size={19} aria-hidden="true" />
              <span>{category.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

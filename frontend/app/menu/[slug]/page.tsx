import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import SwipeNavigation from "@/components/layout/SwipeNavigation";
import ProductCard from "@/components/menu/ProductCard";
import { categories, getCategory, locale } from "@/data/menu";
import { notFound } from "next/navigation";

export const instant = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  return {
    title: category ? `${category.name} — ${locale.brand.name}` : locale.categoryErrors.notFoundTitle,
    description: category?.description ?? locale.categoryErrors.notFoundDescription,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const productListLabel = locale.common.productListLabel.replace("{category}", category.name);
  const categoryIndex = categories.findIndex((item) => item.slug === category.slug);
  const previousHref = categoryIndex === 0 ? "/" : `/menu/${categories[categoryIndex - 1].slug}`;
  const nextHref = categories[categoryIndex + 1] ? `/menu/${categories[categoryIndex + 1].slug}` : null;

  return (
    <div className="site-shell">
      <div className="ambient-light ambient-light-one" aria-hidden="true" />
      <Header />
      <SwipeNavigation currentPath={`/menu/${category.slug}`} previousHref={previousHref} nextHref={nextHref}>
        <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 pb-28 sm:px-5 md:gap-6 md:px-8 md:py-7 md:pb-10">
          <Link href="/" className="back-button glass-surface w-fit rounded-full px-4 py-2.5">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{locale.navigation.backToMenu}</span>
          </Link>
          <section className="category-hero page-enter relative h-28 overflow-hidden rounded-2xl border border-white/15 md:h-56">
            <Image src={category.image} alt={category.imageAlt} fill priority sizes="(max-width: 768px) 100vw, 1200px" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-r from-dark-background/90 via-dark-background/60 to-dark-background/10" />
            <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-8">
              <h1 className="font-display text-[26px] font-bold tracking-wide text-cream md:text-5xl">{category.name}</h1>
              <p className="mt-1 text-sm text-light-yellow md:text-base">{category.description}</p>
            </div>
          </section>
          <section aria-label={productListLabel} className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
            {category.products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
          </section>
          {category.products.length === 1 && <p className="text-center text-sm text-light-yellow/80">{locale.categoryErrors.singleItemHint}</p>}
        </main>
      </SwipeNavigation>
    </div>
  );
}

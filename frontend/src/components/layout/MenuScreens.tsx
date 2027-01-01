import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChefHat, Sparkles } from "lucide-react";
import CategoryCard from "@/components/menu/CategoryCard";
import ExtrasSection from "@/components/menu/ExtrasSection";
import ProductCard from "@/components/menu/ProductCard";
import { categories, locale } from "@/data/menu";
import type { Category } from "@/types/menu";

export function HomeMenuScreen({ preview = false }: { preview?: boolean }) {
  return (
    <main className="relative z-10 mx-auto flex max-w-330 flex-col gap-5 px-4 py-4 pb-28 sm:px-5 md:gap-8 md:px-8 md:py-8 md:pb-10">
      <section className="home-hero glass-surface page-enter flex flex-col gap-4 rounded-3xl p-5 md:flex-row md:items-end md:justify-between md:gap-8 md:p-9">
        <div className="max-w-2xl">
          <span className="eyebrow-label">{locale.brand.tagline}</span>
          <h1 className="mt-2 font-display text-[32px] font-bold leading-[1.12] tracking-tight text-cream sm:text-4xl md:text-5xl">{locale.home.title}</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-cream/80 md:text-base">{locale.home.description}</p>
          <div className="mt-4 flex w-fit items-center gap-3 rounded-2xl border border-warm-yellow/20 bg-dark-background/25 px-3 py-2.5 shadow-[inset_0_1px_rgba(255,255,255,0.06)]">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-warm-yellow/25 bg-warm-yellow/10 text-warm-yellow">
              <ChefHat size={21} aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-[.62rem] font-bold uppercase tracking-[.13em] text-light-yellow/80">{locale.brand.ownerTitle}</span>
              <span className="font-display text-sm font-bold text-cream">{locale.brand.ownerName}</span>
            </span>
          </div>
        </div>
        <div className="hero-note hidden rounded-2xl border border-white/10 bg-dark-background/30 px-5 py-4 md:flex md:items-center md:gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-warm-yellow/25 bg-warm-yellow/10 text-warm-yellow"><Sparkles size={19} aria-hidden="true" /></span>
          <span className="max-w-37.5 text-sm font-medium leading-5 text-light-yellow">{locale.home.heroNote}</span>
        </div>
      </section>
      <section aria-label={locale.home.categoriesLabel} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} priorityImages={!preview} />)}
      </section>
      <ExtrasSection />
    </main>
  );
}

export function CategoryMenuScreen({ category, preview = false }: { category: Category; preview?: boolean }) {
  const productListLabel = locale.common.productListLabel.replace("{category}", category.name);

  return (
    <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 pb-28 sm:px-5 md:gap-6 md:px-8 md:py-7 md:pb-10">
      <Link href="/" className="back-button glass-surface w-fit rounded-full px-4 py-2.5">
        <ArrowLeft size={18} aria-hidden="true" />
        <span>{locale.navigation.backToMenu}</span>
      </Link>
      <section className="category-hero page-enter relative h-28 overflow-hidden rounded-2xl border border-white/15 md:h-56">
        <Image src={category.image} alt={category.imageAlt} fill priority={!preview} sizes="(max-width: 768px) 100vw, 1200px" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-dark-background/90 via-dark-background/60 to-dark-background/10" />
        <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-8">
          <h1 className="font-display text-[26px] font-bold tracking-wide text-cream md:text-5xl">{category.name}</h1>
          <p className="mt-1 text-sm text-light-yellow md:text-base">{category.description}</p>
        </div>
      </section>
      <section aria-label={productListLabel} className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
        {category.products.map((product, index) => <ProductCard key={product.id} product={product} index={index} priorityImages={!preview} />)}
      </section>
      {category.products.length === 1 && <p className="text-center text-sm text-light-yellow/80">{locale.categoryErrors.singleItemHint}</p>}
    </main>
  );
}

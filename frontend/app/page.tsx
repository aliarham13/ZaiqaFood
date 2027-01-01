import Header from "@/components/layout/Header";
import SwipeNavigation from "@/components/layout/SwipeNavigation";
import CategoryCard from "@/components/menu/CategoryCard";
import ExtrasSection from "@/components/menu/ExtrasSection";
import { categories, locale } from "@/data/menu";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="site-shell">
      <div className="ambient-light ambient-light-one" aria-hidden="true" />
      <div className="ambient-light ambient-light-two" aria-hidden="true" />
      <Header />
      <SwipeNavigation currentPath="/" previousHref={null} nextHref={`/menu/${categories[0].slug}`}>
        <main className="relative z-10 mx-auto flex max-w-330 flex-col gap-5 px-4 py-4 pb-28 sm:px-5 md:gap-8 md:px-8 md:py-8 md:pb-10">
          <section className="home-hero glass-surface page-enter flex flex-col gap-4 rounded-3xl p-5 md:flex-row md:items-end md:justify-between md:gap-8 md:p-9">
            <div className="max-w-2xl">
              <span className="eyebrow-label">{locale.brand.tagline}</span>
              <h1 className="mt-2 font-display text-[32px] font-bold leading-[1.12] tracking-tight text-cream sm:text-4xl md:text-5xl">{locale.home.title}</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-cream/80 md:text-base">{locale.home.description}</p>
            </div>
            <div className="hero-note hidden rounded-2xl border border-white/10 bg-dark-background/30 px-5 py-4 md:flex md:items-center md:gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-warm-yellow/25 bg-warm-yellow/10 text-warm-yellow"><Sparkles size={19} aria-hidden="true" /></span>
              <span className="max-w-37.5 text-sm font-medium leading-5 text-light-yellow">{locale.home.heroNote}</span>
            </div>
          </section>
          <section aria-label={locale.home.categoriesLabel} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} />)}
          </section>
          <ExtrasSection />
        </main>
      </SwipeNavigation>
    </div>
  );
}

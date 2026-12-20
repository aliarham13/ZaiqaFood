import Header from "@/components/layout/Header";
import CategoryCard from "@/components/menu/CategoryCard";
import { categories } from "@/data/menu";

export default function Home() {
  return (
    <div className="site-shell">
      <Header />
      <main className="relative z-10 mx-auto flex max-w-md flex-col gap-5 px-5 py-4 pb-10 md:max-w-6xl md:gap-10 md:px-8 md:py-10">
        <section className="glass-panel page-enter rounded-2xl p-5 md:flex md:items-center md:p-8">
          <div className="max-w-xl">
            <h1 className="font-display text-[32px] font-bold leading-[38px] tracking-tight text-cream md:text-[48px] md:leading-[54px]">What are you craving today?</h1>
            <p className="mt-2 text-sm text-cream/90 md:text-lg">Explore our delicious menu. Tap a category to browse fresh dishes.</p>
          </div>
        </section>
        <section aria-label="Menu Categories" className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-7">
          {categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} />)}
        </section>
        <footer className="text-center text-sm text-light-yellow/80">Zaiqa Food — Freshness in Every Bite</footer>
      </main>
    </div>
  );
}

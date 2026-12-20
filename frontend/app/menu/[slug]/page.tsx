import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ChevronDown } from "lucide-react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import ProductCard from "@/components/menu/ProductCard";
import { getCategory } from "@/data/menu";
import type { CategorySlug } from "@/types/menu";

export const instant = false;

export function generateStaticParams() {
  return [{ slug: "shawarma" }, { slug: "burger" }, { slug: "pizza" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug as CategorySlug);
  return { title: `${category?.name ?? "Menu"} — Zaiqa Food` };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug as CategorySlug);
  if (!category) return <div className="site-shell flex min-h-screen items-center justify-center">Menu category not found</div>;

  return (
    <div className="site-shell">
      <Header />
      <main className="relative z-10 mx-auto flex max-w-md flex-col gap-3.5 px-5 py-3 pb-10 md:max-w-6xl md:gap-8 md:px-8 md:py-8">
        <section className="relative h-28 overflow-hidden rounded-xl border border-warm-yellow/25 shadow-[0_16px_40px_rgba(0,0,0,0.45)] md:h-56 md:rounded-2xl">
          <Image src={category.image} alt={`${category.name} category`} fill priority sizes="(max-width: 768px) 100vw, 1200px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-background/95 via-dark-background/70 to-dark-background/20" />
          <Link href="/" className="secondary-button absolute left-3 top-3 z-10 px-3 py-1.5 md:hidden"><ArrowLeft size={16} />Menu</Link>
          <div className="absolute inset-0 hidden items-start p-8 md:flex">
            <Link href="/" className="secondary-button px-4 py-2"><ArrowLeft size={18} />Back to Menu</Link>
          </div>
          <div className="absolute inset-0 flex flex-col justify-center px-4 md:justify-end md:p-8">
            <h1 className="font-display text-[26px] font-bold tracking-wide text-cream md:text-[48px] md:leading-[54px]">{category.name}</h1>
            <p className="text-sm text-light-yellow md:text-lg">{category.description}</p>
          </div>
        </section>
        <section aria-label={`${category.name} Products`} className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {category.products.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}
        </section>
        <div className="flex items-center justify-center gap-1.5 py-1 text-light-yellow/85 md:hidden"><ChevronDown size={16} /><span className="text-xs font-semibold">Scroll to explore more</span></div>
      </main>
    </div>
  );
}

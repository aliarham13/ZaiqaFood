import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types/menu";

export default function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <Link href={`/menu/${category.slug}`} className="category-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-surface/65 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="relative h-40 w-full overflow-hidden md:aspect-[4/3] md:h-auto">
        <Image src={category.image} alt={`${category.name.toLowerCase()} dish`} fill priority={index === 0} sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-background via-dark-background/35 to-transparent" />
      </div>
      <div className="relative flex items-center justify-between gap-4 px-5 pb-4 pt-3 md:min-h-24 md:p-6 md:pt-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-wide text-cream">{category.name}</h2>
          <p className="mt-1 text-sm text-cream/85">{category.description}</p>
        </div>
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary shadow-[0_6px_18px_rgba(245,197,66,0.3)] transition-transform group-hover:translate-x-1">
          <ArrowRight size={20} />
        </span>
      </div>
    </Link>
  );
}

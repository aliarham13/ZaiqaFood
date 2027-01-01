import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CookingPot, Flame, Pizza, Sandwich } from "lucide-react";
import type { Category } from "@/types/menu";

const categoryIcons = {
  shawarma: Flame,
  burger: Sandwich,
  fries: CookingPot,
  pizza: Pizza,
};

export default function CategoryCard({ category, index, priorityImages = true }: { category: Category; index: number; priorityImages?: boolean }) {
  const CategoryIcon = categoryIcons[category.slug];

  return (
    <Link href={`/menu/${category.slug}`} className="category-card glass-surface group relative flex flex-col overflow-hidden rounded-2xl" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="relative h-36 w-full overflow-hidden md:aspect-4/3 md:h-auto">
        <Image src={category.image} alt={category.imageAlt} fill priority={priorityImages && index === 0} sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-linear-to-t from-dark-background via-dark-background/25 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-dark-background/55 text-warm-yellow backdrop-blur-md">
          <CategoryIcon size={19} aria-hidden="true" />
        </span>
      </div>
      <div className="relative flex flex-1 items-center justify-between gap-3 px-4 pb-4 pt-2 md:px-5 md:pb-5">
        <div>
          <h2 className="font-display text-xl font-bold tracking-wide text-cream md:text-2xl">{category.name}</h2>
          <p className="mt-1 text-sm leading-5 text-cream/85">{category.description}</p>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-warm-yellow/40 bg-primary text-on-primary shadow-[0_6px_18px_rgba(245,197,66,0.3)] transition-transform group-hover:translate-x-1">
          <ArrowRight size={18} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

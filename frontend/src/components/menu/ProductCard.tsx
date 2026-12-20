import Image from "next/image";
import type { Product } from "@/types/menu";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className={`product-card flex items-center gap-3 rounded-xl border p-3 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.4)] md:flex-col md:items-stretch md:gap-3 md:p-4 ${product.featured ? "border-warm-yellow/35 bg-surface/65" : "border-white/15 bg-surface/65"}`} style={{ animationDelay: `${index * 70}ms` }}>
      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg md:h-auto md:w-full md:aspect-[4/3]">
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 112px, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-300 hover:scale-105" priority={index < 3} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 md:px-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-display text-base font-bold text-cream md:text-xl">{product.name}</h2>
          <span className="shrink-0 font-display text-base font-bold tabular-nums text-warm-yellow md:text-xl">{product.price}</span>
        </div>
        <p className="text-xs leading-5 text-cream/85 md:text-sm">{product.description}</p>
      </div>
    </article>
  );
}

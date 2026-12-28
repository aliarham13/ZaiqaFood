import Image from "next/image";
import { locale } from "@/data/menu";
import type { Product } from "@/types/menu";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className="product-card glass-surface group flex items-center gap-3 rounded-2xl p-3 md:flex-col md:items-stretch md:gap-4 md:p-4" style={{ animationDelay: `${index * 65}ms` }}>
      <div className="product-photo relative h-24 w-28 shrink-0 overflow-hidden rounded-xl md:h-auto md:w-full md:aspect-4/3">
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 768px) 112px, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" priority={index < 3} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 md:px-1 md:pb-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-display text-[15px] font-bold leading-5 text-cream md:text-xl md:leading-6">{product.name}</h2>
          <span className="shrink-0 rounded-full border border-warm-yellow/25 bg-warm-yellow/10 px-2.5 py-1 text-xs font-bold tabular-nums text-warm-yellow md:text-sm">{product.price ?? locale.common.priceOnRequest}</span>
        </div>
        {product.description && <p className="text-xs leading-5 text-cream/80 md:text-sm">{product.description}</p>}
      </div>
    </article>
  );
}

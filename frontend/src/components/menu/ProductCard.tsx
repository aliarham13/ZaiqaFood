import Image from "next/image";
import { locale } from "@/data/menu";
import type { Product } from "@/types/menu";

export default function ProductCard({ product, index, priorityImages = true }: { product: Product; index: number; priorityImages?: boolean }) {
  return (
    <article className="product-card glass-surface group flex items-center gap-3 rounded-2xl p-3 md:flex-col md:items-stretch md:gap-4 md:p-4" style={{ animationDelay: `${index * 65}ms` }}>
      <div className="product-photo relative h-24 w-28 shrink-0 overflow-hidden rounded-xl md:h-auto md:w-full md:aspect-4/3">
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 768px) 112px, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" priority={priorityImages && index < 3} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 md:px-1 md:pb-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-display text-[15px] font-bold leading-5 text-cream md:text-xl md:leading-6">{product.name}</h2>
          {product.price !== null && <span className="shrink-0 rounded-full border border-warm-yellow/25 bg-warm-yellow/10 px-2.5 py-1 text-xs font-bold tabular-nums text-warm-yellow md:text-sm">{product.price}</span>}
        </div>
        {product.description && <p className="text-xs leading-5 text-cream/80 md:text-sm">{product.description}</p>}
        {product.sizes ? (
          <ul aria-label={`${product.name} sizes and prices`} className="grid grid-cols-1 gap-1.5 pt-2 md:grid-cols-3 md:gap-2">
            {product.sizes.map((size) => (
              <li key={size.name} className="flex min-w-0 flex-row items-center justify-between gap-1 rounded-lg border border-warm-yellow/20 bg-warm-yellow/5 px-2 py-2 md:flex-col md:justify-center md:px-1 md:text-center">
                <span className="text-[11px] font-medium text-cream/75 md:text-xs">{size.name}</span>
                <span className="text-[11px] font-bold tabular-nums text-warm-yellow md:text-sm">{size.price}</span>
              </li>
            ))}
          </ul>
        ) : product.price === null ? (
          <span className="self-start rounded-full border border-warm-yellow/25 bg-warm-yellow/10 px-2.5 py-1 text-xs font-bold text-warm-yellow md:text-sm">{locale.common.priceOnRequest}</span>
        ) : null}
      </div>
    </article>
  );
}

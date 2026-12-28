import { CupSoda, Soup } from "lucide-react";
import { locale } from "@/data/menu";

const extraIcons = [Soup, CupSoda];

export default function ExtrasSection() {
  return (
    <section className="extras-panel glass-surface rounded-2xl p-4 md:p-6" aria-labelledby="extras-heading">
      <div className="mb-4">
        <h2 id="extras-heading" className="font-display text-xl font-bold text-cream md:text-2xl">{locale.home.extrasTitle}</h2>
        <p className="mt-1 text-sm text-cream/75">{locale.home.extrasDescription}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {locale.extras.items.map((item, index) => {
          const ExtraIcon = extraIcons[index] ?? Soup;
          return (
            <article key={item.id} className="extra-item flex items-center gap-3 rounded-xl border border-white/10 bg-white/4.5 p-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-warm-yellow/20 bg-warm-yellow/10 text-warm-yellow">
                <ExtraIcon size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-cream">{item.name}</h3>
                <p className="text-xs text-cream/70">{item.description}</p>
              </div>
              <span className="shrink-0 text-sm font-bold tabular-nums text-warm-yellow">{item.price}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

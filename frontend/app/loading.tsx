import { Utensils } from "lucide-react";
import { locale } from "@/data/menu";

export default function Loading() {
  return (
    <div className="site-shell flex min-h-screen items-center justify-center p-5">
      <div className="ambient-light ambient-light-one" aria-hidden="true" />
      <section role="progressbar" aria-label={locale.loadingScreen.accessibleLabel} className="loading-card glass-surface flex w-full max-w-md flex-col items-center rounded-3xl p-8 text-center">
        <span className="loading-mark inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-on-primary">
          <Utensils size={36} aria-hidden="true" />
        </span>
        <h1 className="mt-5 font-display text-[30px] font-bold tracking-wide text-cream">{locale.brand.wordmark}</h1>
        <p className="mt-1 text-sm text-light-yellow">{locale.brand.tagline}</p>
        <div className="loading-track mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-dark-background/80"><div className="loading-progress h-full rounded-full bg-primary" /></div>
        <p className="mt-3 text-xs text-cream/70">{locale.loadingScreen.message}</p>
      </section>
    </div>
  );
}

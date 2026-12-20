import { Utensils } from "lucide-react";

export default function Loading() {
  return (
    <div className="site-shell flex min-h-screen items-center justify-center p-5">
      <section className="glass-panel flex w-full max-w-md flex-col items-center rounded-2xl p-8 text-center">
        <span className="inline-flex h-20 w-20 items-center justify-center rounded-xl bg-primary text-on-primary shadow-[0_0_40px_rgba(245,197,66,.45)]"><Utensils size={40} /></span>
        <h1 className="mt-5 font-display text-[32px] font-bold tracking-wide text-cream">ZAIQA FOOD</h1>
        <p className="mt-1 text-sm text-light-yellow">Freshness in Every Bite</p>
        <div className="mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-dark-background/80"><div className="h-full w-2/3 animate-pulse rounded-full bg-primary" /></div>
      </section>
    </div>
  );
}

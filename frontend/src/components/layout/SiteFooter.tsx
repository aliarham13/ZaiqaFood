import { locale } from "@/data/menu";

export default function SiteFooter() {
  return (
    <footer className="global-footer relative z-20 px-4 py-5 text-center">
      <p className="font-display text-sm font-semibold text-light-yellow">{locale.brand.tagline}</p>
      <p className="mt-1 text-xs text-cream/70">{locale.brand.ownerName} · {locale.brand.ownerTitle}</p>
      <p className="mt-2 text-xs text-cream/60">{locale.footer.credit}</p>
    </footer>
  );
}

import { locale } from "@/data/menu";

export default function SiteFooter() {
  return (
    <footer className="global-footer relative z-20 px-4 py-5 text-center text-sm text-light-yellow/85">
      {locale.footer.credit}
    </footer>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import { locale } from "@/data/menu";

export default function NotFound() {
  return (
    <div className="site-shell">
      <Header />
      <main className="relative flex min-h-[70vh] items-center justify-center px-5">
        <section className="glass-surface max-w-md rounded-3xl p-8 text-center">
          <h1 className="font-display text-3xl font-bold text-cream">{locale.common.notFoundTitle}</h1>
          <p className="mt-2 text-cream/80">{locale.common.notFoundDescription}</p>
          <Link href="/" className="primary-button mt-6 min-h-11 px-6">
            <ArrowLeft size={18} aria-hidden="true" />
            {locale.common.backToMenuAction}
          </Link>
        </section>
      </main>
    </div>
  );
}

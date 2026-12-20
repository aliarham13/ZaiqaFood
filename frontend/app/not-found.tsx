import Header from "@/components/layout/Header";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-shell">
      <Header />
      <main className="flex min-h-[70vh] items-center justify-center px-5">
        <section className="glass-panel max-w-md rounded-2xl p-8 text-center">
          <h1 className="font-display text-3xl font-bold text-cream">Page not found</h1>
          <p className="mt-2 text-cream/85">This Zaiqa Food menu page is unavailable.</p>
          <Link href="/" className="primary-button mt-5 px-6 py-3">Back to Menu</Link>
        </section>
      </main>
    </div>
  );
}

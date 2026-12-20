"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { Download, Link2, QrCode, Share2, Copy, ArrowLeft } from "lucide-react";
import Link from "next/link";

type QrState = "ready" | "empty" | "loading" | "invalid" | "error";

export default function QrCreator() {
  const [url, setUrl] = useState("https://zaiqafood.pk/menu");
  const [state, setState] = useState<QrState>("ready");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (state !== "ready") return;
    QRCode.toDataURL(url, { width: 320, margin: 2, color: { dark: "#200A05", light: "#FFFFFF" } })
      .then(setQrDataUrl)
      .catch(() => setState("error"));
  }, [url, state]);

  async function generate() {
    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
      setState("loading");
      const result = await QRCode.toDataURL(parsed.toString(), { width: 320, margin: 2, color: { dark: "#200A05", light: "#FFFFFF" } });
      setQrDataUrl(result);
      setState("ready");
    } catch {
      setState("invalid");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setToast("Menu link copied!");
    } catch {
      setToast("Copy unavailable in this browser");
    }
  }

  function downloadQr() {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = "zaiqa-food-menu-qr.png";
    link.click();
    setToast("QR image downloaded!");
  }

  return (
    <div className="site-shell min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-dark-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="secondary-button px-3 py-2"><ArrowLeft size={18} /><span>Menu</span></Link>
          <span className="font-display font-bold text-cream">ZAIQA FOOD</span>
          <Link href="/share" aria-label="Share menu link" className="icon-button h-9 w-9"><Share2 size={18} /></Link>
        </div>
      </header>
      <main className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-5 px-5 py-4 pb-10 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-10">
        <section className="glass-panel rounded-2xl p-5 lg:col-span-7 lg:p-8">
          <h1 className="font-display text-[26px] font-bold text-cream md:text-[36px]">Create Your Menu QR</h1>
          <p className="mt-2 text-sm text-cream/90 md:text-base">Generate a print-ready QR code so guests can scan and explore the Zaiqa Food digital menu instantly.</p>
          <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-dark-background/55 p-2">
            {(["ready", "empty", "loading", "invalid", "error"] as QrState[]).map((item) => (
              <button key={item} type="button" onClick={() => setState(item)} className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${state === item ? "bg-primary text-on-primary" : "text-cream hover:text-warm-yellow"}`}>
                {item === "invalid" ? "Invalid URL" : item}
              </button>
            ))}
          </div>
          <label className="mt-5 flex flex-col gap-2">
            <span className="text-sm font-semibold text-cream">Menu URL</span>
            <div className="relative">
              <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-yellow" size={20} />
              <input value={url} onChange={(event) => setUrl(event.target.value)} type="url" inputMode="url" placeholder="https://zaiqafood.pk/menu" className="w-full rounded-lg border border-white/20 bg-dark-background/75 py-3 pl-11 pr-4 font-mono text-sm text-cream outline-none focus:border-warm-yellow focus:ring-2 focus:ring-warm-yellow/30" />
            </div>
            {state === "invalid" && <span role="alert" className="text-xs text-error">Enter a valid web address starting with https://</span>}
          </label>
          <button type="button" onClick={generate} className="primary-button mt-5 w-full py-3.5"><QrCode size={20} />Generate QR Code</button>
          {toast && <div role="status" className="mt-4 rounded-xl border border-[#86EFAC]/40 bg-[#86EFAC]/15 px-4 py-3 text-center text-sm font-semibold text-[#86EFAC]">{toast}</div>}
        </section>
        <section className="flex flex-col items-center gap-4 rounded-2xl border border-warm-yellow/25 bg-surface/70 p-5 shadow-[0_24px_60px_rgba(0,0,0,.5)] backdrop-blur-xl lg:col-span-5">
          {state === "empty" && <div className="flex min-h-72 flex-col items-center justify-center text-center"><QrCode size={48} className="mb-3 text-light-yellow/70" /><h2 className="font-display text-xl font-bold">No QR Generated Yet</h2><p className="mt-2 max-w-xs text-sm text-cream/85">Enter your menu URL and tap Generate QR Code.</p></div>}
          {state === "loading" && <div className="flex min-h-72 flex-col items-center justify-center gap-4"><div className="h-14 w-14 animate-spin rounded-full border-2 border-warm-yellow/20 border-t-warm-yellow" /><p className="font-semibold text-light-yellow">Generating Zaiqa Menu QR...</p></div>}
          {state === "error" && <div className="flex min-h-72 flex-col items-center justify-center text-center"><h2 className="font-display text-xl font-bold">Could Not Generate QR</h2><p className="mt-2 text-sm text-cream/85">Check your menu link and try again.</p></div>}
          {state === "ready" && qrDataUrl && (
            <>
              <div className="flex w-full flex-col items-center rounded-xl bg-white p-5 text-center text-brand-brown shadow-lg">
                <div className="mb-3 font-display text-lg font-bold">ZAIQA FOOD</div>
                <Image src={qrDataUrl} alt="Zaiqa Food menu QR code" width={176} height={176} unoptimized className="h-44 w-44" />
                <p className="mt-3 font-display text-xs font-bold tracking-wider">SCAN TO EXPLORE OUR MENU</p>
                <p className="mt-1 text-xs">Zaiqa Food — Freshness in Every Bite</p>
              </div>
              <button type="button" onClick={downloadQr} className="primary-button w-full py-3"><Download size={20} />Download QR Code</button>
              <div className="grid w-full grid-cols-2 gap-2.5">
                <button type="button" onClick={copyLink} className="secondary-button py-3"><Copy size={18} />Copy Link</button>
                <Link href="/share" className="secondary-button py-3"><Share2 size={18} />Share Link</Link>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

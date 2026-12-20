"use client";

import Image from "next/image";
import Link from "next/link";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { ArrowLeft, Copy, Download, Link2, QrCode, Share2 } from "lucide-react";
import { locale } from "@/data/menu";

type QrState = "ready" | "empty" | "loading" | "invalid" | "error";

function isQrState(value: string): value is QrState {
  return locale.qr.states.some((state) => state.id === value);
}

export default function QrCreator() {
  const [url, setUrl] = useState(locale.common.menuLink);
  const [state, setState] = useState<QrState>("ready");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (state !== "ready" || !url) return;
    let active = true;
    QRCode.toDataURL(url, { width: 320, margin: 2, color: { dark: "#200A05", light: "#FFFFFF" } })
      .then((result) => {
        if (active) setQrDataUrl(result);
      })
      .catch(() => {
        if (active) setState("error");
      });
    return () => { active = false; };
  }, [url, state]);

  async function generate() {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
      if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new Error(locale.qr.invalidUrl);
    } catch {
      setState("invalid");
      return;
    }

    setState("loading");
    try {
      const result = await QRCode.toDataURL(parsedUrl.toString(), { width: 320, margin: 2, color: { dark: "#200A05", light: "#FFFFFF" } });
      setQrDataUrl(result);
      setState("ready");
    } catch {
      setState("error");
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setToast(locale.qr.copySuccess);
    } catch {
      setToast(locale.qr.copyUnavailable);
    }
  }

  function downloadQr() {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = locale.qr.downloadFileName;
    link.click();
    setToast(locale.qr.downloadSuccess);
  }

  return (
    <div className="site-shell min-h-screen">
      <div className="ambient-light ambient-light-one" aria-hidden="true" />
      <header className="site-header sticky top-0 z-40 border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <Link href="/" className="back-button glass-surface rounded-full px-3 py-2.5">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{locale.navigation.menu}</span>
          </Link>
          <span className="font-display font-bold tracking-wide text-cream">{locale.brand.wordmark}</span>
          <Link href="/share" aria-label={locale.navigation.shareMenu} className="icon-button h-11 w-11">
            <Share2 size={18} aria-hidden="true" />
          </Link>
        </div>
      </header>
      <main className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-4 pb-10 sm:px-5 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-10">
        <section className="glass-surface rounded-3xl p-5 md:p-8 lg:col-span-7">
          <h1 className="font-display text-[26px] font-bold text-cream md:text-[36px]">{locale.qr.pageTitle}</h1>
          <p className="mt-2 text-sm leading-6 text-cream/80 md:text-base">{locale.qr.description}</p>
          <div role="group" aria-label={locale.qr.statusLabel} className="state-tabs mt-5 flex flex-wrap gap-1.5 rounded-2xl p-2">
            {locale.qr.states.map((option) => (
              <button key={option.id} type="button" aria-pressed={state === option.id} onClick={() => { if (isQrState(option.id)) setState(option.id); }} className={`state-tab rounded-full px-3 py-2 text-xs font-semibold ${state === option.id ? "state-tab-active" : ""}`}>
                {option.label}
              </button>
            ))}
          </div>
          <label className="mt-5 flex flex-col gap-2">
            <span className="text-sm font-semibold text-cream">{locale.qr.menuUrl}</span>
            <span className="relative">
              <Link2 className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-warm-yellow" size={19} aria-hidden="true" />
              <input aria-label={locale.qr.menuUrl} value={url} onChange={(event) => setUrl(event.target.value)} type="url" inputMode="url" placeholder={locale.common.menuLink} className="glass-input w-full rounded-xl py-3.5 pl-11 pr-4 font-mono text-sm text-cream outline-none focus:border-warm-yellow focus:ring-2 focus:ring-warm-yellow/30" />
            </span>
            {state === "invalid" && <span role="alert" className="text-xs text-error">{locale.qr.invalidUrl}</span>}
          </label>
          <button type="button" onClick={generate} className="primary-button mt-5 min-h-12 w-full py-3.5">
            <QrCode size={20} aria-hidden="true" />
            {locale.qr.generateButton}
          </button>
          {toast && <div key={toast} role="status" className="toast-enter mt-4 rounded-xl border border-[#86EFAC]/35 bg-[#86EFAC]/10 px-4 py-3 text-center text-sm font-semibold text-[#86EFAC]">{toast}</div>}
        </section>
        <section aria-label={locale.qr.statusLabel} className="glass-surface flex flex-col items-center gap-4 rounded-3xl p-4 sm:p-5 lg:col-span-5">
          {state === "empty" && <div className="flex min-h-72 flex-col items-center justify-center text-center"><QrCode size={48} className="mb-3 text-light-yellow/70" aria-hidden="true" /><h2 className="font-display text-xl font-bold text-cream">{locale.qr.emptyTitle}</h2><p className="mt-2 max-w-xs text-sm text-cream/80">{locale.qr.emptyDescription}</p></div>}
          {state === "loading" && <div className="flex min-h-72 flex-col items-center justify-center gap-4"><div role="progressbar" aria-label={locale.qr.generating} className="qr-spinner h-14 w-14 rounded-full border-2 border-warm-yellow/20 border-t-warm-yellow" /><p className="font-semibold text-light-yellow">{locale.qr.generating}</p></div>}
          {state === "error" && <div role="alert" className="flex min-h-72 flex-col items-center justify-center text-center"><h2 className="font-display text-xl font-bold text-cream">{locale.qr.errorTitle}</h2><p className="mt-2 text-sm text-cream/80">{locale.qr.errorDescription}</p></div>}
          {state === "ready" && qrDataUrl && (
            <div className="qr-preview-enter flex w-full flex-col items-center gap-4">
              <div className="qr-print-card flex w-full flex-col items-center rounded-2xl p-5 text-center text-brand-brown">
                <div className="font-display text-lg font-bold">{locale.brand.wordmark}</div>
                <Image src={qrDataUrl} alt={locale.qr.previewAlt} width={176} height={176} unoptimized className="my-3 h-44 w-44" />
                <p className="font-display text-xs font-bold tracking-wider">{locale.qr.scanPrompt}</p>
                <p className="mt-1 text-xs">{locale.brand.tagline}</p>
              </div>
              <button type="button" onClick={downloadQr} className="primary-button min-h-12 w-full py-3"><Download size={19} aria-hidden="true" />{locale.qr.downloadButton}</button>
              <div className="grid w-full grid-cols-2 gap-2.5">
                <button type="button" onClick={copyLink} className="secondary-button min-h-12 py-3"><Copy size={18} aria-hidden="true" />{locale.qr.copyButton}</button>
                <Link href="/share" className="secondary-button min-h-12 py-3"><Share2 size={18} aria-hidden="true" />{locale.share.more}</Link>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

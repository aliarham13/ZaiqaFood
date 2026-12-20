"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { Copy, Download, ExternalLink, MessageCircle, X } from "lucide-react";
import Link from "next/link";

export default function ShareModal() {
  const url = "https://zaiqafood.pk/menu";
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [toast, setToast] = useState("Ready to share — tap Copy or Download below");

  useEffect(() => {
    QRCode.toDataURL(url, { width: 240, margin: 2, color: { dark: "#200A05", light: "#FFFFFF" } }).then(setQrDataUrl).catch(() => setToast("Could not prepare QR image"));
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setToast("Menu link copied!");
    } catch {
      setToast("Copy unavailable in this browser");
    }
  }

  async function shareNative() {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Zaiqa Food Menu", text: "Explore the Zaiqa Food digital menu", url });
        setToast("Menu shared!");
      } else {
        await copyLink();
      }
    } catch {
      setToast("Sharing cancelled");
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
    <div className="site-shell flex min-h-[884px] items-end justify-center p-4 sm:items-center">
      <div className="fixed inset-0 bg-dark-background/65 backdrop-blur-md" />
      <section role="dialog" aria-modal="true" aria-labelledby="share-modal-title" className="relative z-10 flex w-full max-w-md flex-col gap-5 rounded-2xl border border-warm-yellow/35 bg-surface/85 p-5 shadow-[0_24px_64px_rgba(0,0,0,.65)] backdrop-blur-2xl sm:p-6">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 id="share-modal-title" className="font-display text-2xl font-bold text-cream">Share Zaiqa Menu</h1>
            <p className="mt-1 text-sm text-cream/90">Let guests scan or tap to open the digital menu.</p>
          </div>
          <Link href="/qr" aria-label="Close sharing modal" className="icon-button h-10 w-10 shrink-0"><X size={20} /></Link>
        </header>
        <div className="flex items-center gap-4 rounded-xl bg-white p-4 text-brand-brown shadow-md">
          {qrDataUrl ? <Image src={qrDataUrl} alt="Zaiqa Food QR preview" width={96} height={96} unoptimized className="h-24 w-24 shrink-0" /> : <div className="h-24 w-24 shrink-0 animate-pulse rounded-lg bg-brand-brown/10" />}
          <div className="min-w-0">
            <p className="font-display text-base font-bold">ZAIQA FOOD</p>
            <p className="truncate font-mono text-xs">{url}</p>
            <p className="mt-1 text-xs">Freshness in Every Bite</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <button type="button" onClick={() => { window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer"); setToast("Opening WhatsApp share..."); }} className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-dark-background/60 p-3 text-cream hover:border-warm-yellow/40"><MessageCircle size={22} className="text-warm-yellow" /><span className="text-xs font-semibold">WhatsApp</span></button>
          <button type="button" onClick={() => { window.location.href = `sms:?&body=${encodeURIComponent(url)}`; setToast("Opening Messages..."); }} className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-dark-background/60 p-3 text-cream hover:border-warm-yellow/40"><MessageCircle size={22} className="text-warm-yellow" /><span className="text-xs font-semibold">Messages</span></button>
          <button type="button" onClick={shareNative} className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-dark-background/60 p-3 text-cream hover:border-warm-yellow/40"><ExternalLink size={22} className="text-warm-yellow" /><span className="text-xs font-semibold">More</span></button>
        </div>
        <div role="status" className="rounded-xl border border-[#86EFAC]/40 bg-[#86EFAC]/15 px-4 py-2.5 text-center text-sm font-semibold text-[#86EFAC]">{toast}</div>
        <div className="flex flex-col gap-2.5">
          <button type="button" onClick={copyLink} className="primary-button w-full py-3.5"><Copy size={20} />Copy Menu Link</button>
          <button type="button" onClick={downloadQr} className="secondary-button w-full py-3.5"><Download size={20} />Download QR Image</button>
        </div>
      </section>
    </div>
  );
}

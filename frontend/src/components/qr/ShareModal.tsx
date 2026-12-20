"use client";

import Image from "next/image";
import QRCode from "qrcode";
import { useCallback, useEffect, useState } from "react";
import { Copy, Download, ExternalLink, MessageCircle, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { locale } from "@/data/menu";

export default function ShareModal() {
  const router = useRouter();
  const url = locale.common.menuLink;
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [toast, setToast] = useState(locale.share.readyMessage);
  const [isClosing, setIsClosing] = useState(false);

  const closeModal = useCallback(() => {
    setIsClosing(true);
    window.setTimeout(() => router.replace("/qr"), 180);
  }, [router]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  useEffect(() => {
    if (!url) return;
    let active = true;
    QRCode.toDataURL(url, { width: 240, margin: 2, color: { dark: "#200A05", light: "#FFFFFF" } })
      .then((result) => {
        if (active) setQrDataUrl(result);
      })
      .catch(() => {
        if (active) setToast(locale.share.shareError);
      });
    return () => { active = false; };
  }, [url]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setToast(locale.share.copySuccess);
    } catch {
      setToast(locale.share.copyUnavailable);
    }
  }

  async function shareNative() {
    try {
      if (navigator.share) {
        await navigator.share({ title: locale.share.shareTitle, text: locale.share.shareDescription, url });
        setToast(locale.share.shareSuccess);
      } else {
        await copyLink();
      }
    } catch {
      setToast(locale.share.shareCancelled);
    }
  }

  function downloadQr() {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = locale.share.downloadFileName;
    link.click();
    setToast(locale.share.downloadSuccess);
  }

  return (
    <div className="site-shell flex min-h-screen items-end justify-center p-4 sm:items-center">
      <div className="modal-backdrop fixed inset-0" aria-hidden="true" />
      <section role="dialog" aria-modal="true" aria-labelledby="share-modal-title" className={`share-modal glass-modal relative z-10 flex w-full max-w-md flex-col gap-4 rounded-3xl p-5 sm:gap-5 sm:p-6 ${isClosing ? "share-modal-exit" : ""}`}>
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 id="share-modal-title" className="font-display text-2xl font-bold text-cream">{locale.share.title}</h1>
            <p className="mt-1 text-sm leading-5 text-cream/80">{locale.share.description}</p>
          </div>
          <button type="button" onClick={closeModal} aria-label={locale.navigation.closeShare} className="icon-button h-11 w-11 shrink-0">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-white p-3.5 text-brand-brown shadow-lg sm:gap-4 sm:p-4">
          {qrDataUrl ? <Image src={qrDataUrl} alt={locale.share.previewAlt} width={96} height={96} unoptimized className="h-20 w-20 shrink-0 sm:h-24 sm:w-24" /> : <div className="h-20 w-20 shrink-0 animate-pulse rounded-lg bg-brand-brown/10 sm:h-24 sm:w-24" />}
          <div className="min-w-0">
            <p className="font-display text-base font-bold">{locale.brand.wordmark}</p>
            <p className="mt-1 truncate font-mono text-xs">{url}</p>
            <p className="mt-1 text-xs">{locale.brand.tagline}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <button type="button" onClick={() => { window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer"); setToast(locale.share.openingWhatsApp); }} className="share-option min-h-20">
            <MessageCircle size={21} className="text-warm-yellow" aria-hidden="true" />
            <span>{locale.share.whatsApp}</span>
          </button>
          <button type="button" onClick={() => { window.location.href = `sms:?&body=${encodeURIComponent(url)}`; setToast(locale.share.openingMessages); }} className="share-option min-h-20">
            <MessageCircle size={21} className="text-warm-yellow" aria-hidden="true" />
            <span>{locale.share.messages}</span>
          </button>
          <button type="button" onClick={shareNative} className="share-option min-h-20">
            <ExternalLink size={21} className="text-warm-yellow" aria-hidden="true" />
            <span>{locale.share.more}</span>
          </button>
        </div>
        <div key={toast} role="status" className="toast-enter rounded-xl border border-[#86EFAC]/35 bg-[#86EFAC]/10 px-4 py-2.5 text-center text-sm font-semibold text-[#86EFAC]">{toast}</div>
        <div className="flex flex-col gap-2.5">
          <button type="button" onClick={copyLink} className="primary-button min-h-12 w-full py-3.5"><Copy size={19} aria-hidden="true" />{locale.share.copyButton}</button>
          <button type="button" onClick={downloadQr} className="secondary-button min-h-12 w-full py-3.5"><Download size={19} aria-hidden="true" />{locale.share.downloadButton}</button>
        </div>
      </section>
    </div>
  );
}

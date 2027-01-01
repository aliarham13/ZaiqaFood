"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Copy, Download, ExternalLink, MessageCircle, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { locale } from "@/data/menu";
import { createBrandedQrImage, createQrImageFile, downloadQrImage, useCurrentMenuUrl } from "@/lib/qr";

export default function ShareModal() {
  const router = useRouter();
  const url = useCurrentMenuUrl();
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
    createBrandedQrImage(url)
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
        const shareData: ShareData = { title: locale.share.shareTitle, text: locale.share.shareDescription, url };
        if (qrDataUrl) {
          const file = await createQrImageFile(qrDataUrl, locale.share.downloadFileName);
          if (navigator.canShare?.({ files: [file] })) {
            await navigator.share({ ...shareData, files: [file] });
          } else {
            await navigator.share(shareData);
          }
        } else {
          await navigator.share(shareData);
        }
        setToast(locale.share.shareSuccess);
      } else {
        await copyLink();
      }
    } catch {
      setToast(locale.share.shareCancelled);
    }
  }

  async function downloadQr() {
    if (!qrDataUrl) return;
    try {
      await downloadQrImage(qrDataUrl, locale.share.downloadFileName);
      setToast(locale.share.downloadSuccess);
    } catch {
      setToast(locale.share.downloadError);
    }
  }

  return (
    <div className="site-shell flex min-h-screen items-end justify-center px-4 pb-24 pt-4 sm:items-center sm:py-4">
      <div className="modal-backdrop fixed inset-0" aria-hidden="true" />
      <section role="dialog" aria-modal="true" aria-labelledby="share-modal-title" className={`share-modal glass-modal relative z-10 flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-3xl p-5 sm:gap-5 sm:p-6 ${isClosing ? "share-modal-exit" : ""}`}>
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 id="share-modal-title" className="font-display text-2xl font-bold text-cream">{locale.share.title}</h1>
            <p className="mt-1 text-sm leading-5 text-cream/80">{locale.share.description}</p>
          </div>
          <button type="button" onClick={closeModal} aria-label={locale.navigation.closeShare} className="icon-button h-11 w-11 shrink-0">
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="flex min-h-52 justify-center rounded-2xl border border-white/10 bg-white/5 p-3">
          {qrDataUrl ? <Image src={qrDataUrl} alt={locale.share.previewAlt} width={288} height={360} unoptimized className="qr-print-card h-auto w-full max-w-56 rounded-xl" /> : <div className="h-52 w-full max-w-56 animate-pulse rounded-xl bg-white/10" />}
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <button type="button" disabled={!url} onClick={() => { window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer"); setToast(locale.share.openingWhatsApp); }} className="share-option min-h-20 disabled:opacity-50">
            <MessageCircle size={21} className="text-warm-yellow" aria-hidden="true" />
            <span>{locale.share.whatsApp}</span>
          </button>
          <button type="button" disabled={!url} onClick={() => { window.location.href = `sms:?&body=${encodeURIComponent(url)}`; setToast(locale.share.openingMessages); }} className="share-option min-h-20 disabled:opacity-50">
            <MessageCircle size={21} className="text-warm-yellow" aria-hidden="true" />
            <span>{locale.share.messages}</span>
          </button>
          <button type="button" disabled={!url} onClick={shareNative} className="share-option min-h-20 disabled:opacity-50">
            <ExternalLink size={21} className="text-warm-yellow" aria-hidden="true" />
            <span>{locale.share.more}</span>
          </button>
        </div>
        <div key={toast} role="status" className="toast-enter rounded-xl border border-[#86EFAC]/35 bg-[#86EFAC]/10 px-4 py-2.5 text-center text-sm font-semibold text-[#86EFAC]">{toast}</div>
        <div className="flex flex-col gap-2.5">
          <button type="button" disabled={!url} onClick={copyLink} className="primary-button min-h-12 w-full py-3.5 disabled:opacity-50"><Copy size={19} aria-hidden="true" />{locale.share.copyButton}</button>
          <button type="button" disabled={!qrDataUrl} onClick={downloadQr} className="secondary-button min-h-12 w-full py-3.5 disabled:opacity-50"><Download size={19} aria-hidden="true" />{locale.share.downloadButton}</button>
        </div>
      </section>
    </div>
  );
}

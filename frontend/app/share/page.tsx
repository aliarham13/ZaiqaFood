import type { Metadata } from "next";
import ShareModal from "@/components/qr/ShareModal";
import { locale } from "@/data/menu";

export const metadata: Metadata = {
  title: `${locale.share.title} — ${locale.brand.name}`,
  description: locale.share.description,
};

export default function SharePage() {
  return <ShareModal />;
}

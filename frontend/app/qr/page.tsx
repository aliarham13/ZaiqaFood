import type { Metadata } from "next";
import QrCreator from "@/components/qr/QrCreator";
import { locale } from "@/data/menu";

export const metadata: Metadata = {
  title: `${locale.qr.pageTitle} — ${locale.brand.name}`,
  description: locale.qr.description,
};

export default function QrPage() {
  return <QrCreator />;
}

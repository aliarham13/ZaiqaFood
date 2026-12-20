import type { Metadata } from "next";
import SiteFooter from "@/components/layout/SiteFooter";
import { locale } from "@/data/menu";
import "./globals.css";

export const metadata: Metadata = {
  title: locale.metadata.title,
  description: locale.metadata.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full antialiased">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

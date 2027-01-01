import type { Metadata } from "next";
import MobileMenuNav from "@/components/layout/MobileMenuNav";
import SiteFooter from "@/components/layout/SiteFooter";
import SwipeNavigation from "@/components/layout/SwipeNavigation";
import { locale } from "@/data/menu";
import "./globals.css";

export const metadata: Metadata = {
  title: locale.metadata.title,
  description: locale.metadata.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="smooth">
      <body className="min-h-full antialiased">
        <SwipeNavigation fixedOverlay={<MobileMenuNav />}>
          <>
            {children}
            <SiteFooter />
          </>
        </SwipeNavigation>
      </body>
    </html>
  );
}

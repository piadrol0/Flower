import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartPanel } from "@/components/cart-panel";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { QuickLook } from "@/components/quick-look";
import { Tabs } from "@/components/tabs";
import { Toaster } from "@/components/ui/toaster";
import { site } from "@/lib/site";
import { vazir } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "fa_IR", siteName: site.name, title: site.title, description: site.description, url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fdf8f2" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn skip">
          رفتن به محتوای صفحه
        </a>
        <CartPanel>
          <QuickLook>
            <Header />
            <main id="main" className="grow">
              {children}
            </main>
            <Footer />
            <Tabs />
            <Toaster />
          </QuickLook>
        </CartPanel>
      </body>
    </html>
  );
}

import type { Viewport } from "next";
import { Archivo, Vazirmatn } from "next/font/google";
import { rootMetadata } from "@/lib/seo";
import "../globals.css";
import "../ista.css";
import "../motion.css";
import "../stage-hero.css";
import IntroLoader from "@/components/IntroLoader";
import Header from "@/components/ista/Header";
import Footer from "@/components/ista/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollAnimations from "@/components/ScrollAnimations";
import CursorDot from "@/components/ista/CursorDot";
import StructuredData from "@/components/seo/StructuredData";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

const vazirmatnDisplay = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-display-fa",
  weight: ["800"],
  display: "swap",
});

export const metadata = rootMetadata("fa");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#f3f3ef" },
  ],
};

export default function FaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${archivo.variable} ${vazirmatn.variable} ${vazirmatnDisplay.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('nb-theme');if(t==='light'){document.documentElement.dataset.theme='light';}}catch(e){}})();",
          }}
        />
        <noscript>
          <style>{`.intro-loader{display:none!important}`}</style>
        </noscript>
        <StructuredData locale="fa" />
        <IntroLoader locale="fa" />
        <Header locale="fa" />
        <main id="main">{children}</main>
        <Footer locale="fa" />
        <SmoothScroll />
        <ScrollAnimations />
        <CursorDot />
      </body>
    </html>
  );
}


import type { Viewport } from "next";
import { Archivo } from "next/font/google";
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

export const metadata = rootMetadata("en");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#f3f3ef" },
  ],
};

export default function EnLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={archivo.variable}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('nb-theme');if(t==='light'){document.documentElement.dataset.theme='light';}}catch(e){}})();",
          }}
        />
        <noscript>
          <style>{`.intro-loader{display:none!important}`}</style>
        </noscript>
        <StructuredData locale="en" />
        <IntroLoader locale="en" />
        <Header locale="en" />
        <main id="main">{children}</main>
        <Footer locale="en" />
        <SmoothScroll />
        <ScrollAnimations />
        <CursorDot />
      </body>
    </html>
  );
}


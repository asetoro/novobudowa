import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollAnimations from "@/components/ScrollAnimations";
import SmoothScroll from "@/components/SmoothScroll";
import { data } from "@/data/site";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://novobudowa.pl"),
  title: {
    default: data.site.title,
    template: "%s | NOVOBUDOWA",
  },
  description: data.site.description,
  icons: {
    icon: [{ url: "/media/logo.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: data.site.title,
    description: data.site.description,
    locale: "pl_PL",
    type: "website",
    siteName: "NOVOBUDOWA",
    images: [{ url: "/media/project-ser.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: data.site.title,
    description: data.site.description,
    images: ["/media/project-ser.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body className={archivo.variable}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('nb-theme');if(t==='light'){document.documentElement.dataset.theme='light';}}catch(e){}})();",
          }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
        <SmoothScroll />
        <ScrollAnimations />
      </body>
    </html>
  );
}

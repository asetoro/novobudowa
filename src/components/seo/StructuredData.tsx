"use client";

import { usePathname } from "next/navigation";
import {
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  localizePath,
  type SeoLocale as Locale,
} from "@/lib/site";

const SITE_DESCRIPTION: Record<Locale, string> = {
  en: "Tehran-based engineering consultancy delivering architecture, structure, MEP, seismic retrofit and construction management — from feasibility to handover.",
  fa: "شرکت مهندسی مشاور در تهران با خدمات یکپارچهٔ معماری، سازه، تأسیسات، بهسازی لرزه‌ای و مدیریت ساخت؛ از امکان‌سنجی تا تحویل.",
};

const CONTACT = {
  email: "info@istamehrazan.ir",
  phone: "+982122889432",
};

const CATALOG: Record<Locale, string[]> = {
  en: [
    "Architecture",
    "Structural design",
    "Mechanical systems",
    "Electrical systems",
    "Deep excavation",
    "Seismic retrofit",
    "Project management",
    "BIM & value engineering",
    "Quantity surveying",
  ],
  fa: [
    "معماری",
    "طراحی سازه",
    "تأسیسات مکانیکی",
    "تأسیسات برقی",
    "پایدارسازی گود",
    "بهسازی لرزه‌ای",
    "مدیریت طرح",
    "مهندسی ارزش و BIM",
    "متره و برآورد",
  ],
};

const ROUTE_LABELS: Record<string, Record<Locale, string>> = {
  "/about": { en: "About our practice", fa: "دربارهٔ ما" },
  "/services": { en: "Engineering services", fa: "خدمات مهندسی" },
  "/services/index": { en: "Service index", fa: "فهرست خدمات" },
  "/projects": { en: "Projects", fa: "پروژه‌ها" },
  "/our-work": { en: "Our work", fa: "نمونه‌کارها" },
  "/journal": { en: "Journal", fa: "نشریه" },
  "/credentials": {
    en: "Credentials, licences and clients",
    fa: "اعتبارنامه‌ها، مجوزها و کارفرمایان",
  },
  "/faq": { en: "Frequently asked questions", fa: "پرسش‌های متداول" },
  "/tools": { en: "Engineering tools", fa: "ابزارهای مهندسی" },
  "/contact": { en: "Contact our engineering team", fa: "تماس با تیم مهندسی" },
  "/privacy": { en: "Privacy and cookie policy", fa: "حریم خصوصی و کوکی‌ها" },
};

const humanize = (slug: string) =>
  decodeURIComponent(slug)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const routeName = (path: string, locale: Locale) => {
  const label = ROUTE_LABELS[path];
  if (label) return label[locale];

  const segments = path.split("/").filter(Boolean);
  const last = segments.at(-1) ?? "";
  const parent = `/${segments.slice(0, -1).join("/")}`;
  const parentName = ROUTE_LABELS[parent]?.[locale];

  if (parent === "/projects") {
    return `${locale === "fa" ? "پروژه" : "Project"}: ${humanize(last)}`;
  }
  if (parent === "/services") {
    return `${locale === "fa" ? "خدمت" : "Service"}: ${humanize(last)}`;
  }
  if (parent === "/journal") {
    return `${locale === "fa" ? "مقاله" : "Article"}: ${humanize(last)}`;
  }

  return parentName ? `${parentName} — ${humanize(last)}` : humanize(last);
};

export default function StructuredData({ locale }: { locale: Locale }) {
  const rawPath = usePathname() || "/";
  const cleanPath =
    locale === "fa"
      ? rawPath.replace(/^\/fa(?=\/|$)/, "") || "/"
      : rawPath || "/";
  const homeUrl = absoluteUrl(localizePath(locale, "/"));
  const currentUrl = absoluteUrl(localizePath(locale, cleanPath));
  const siteName = SITE_NAME[locale];
  const segments = cleanPath.split("/").filter(Boolean);

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: locale === "fa" ? "خانه" : "Home",
      item: homeUrl,
    },
    ...segments.map((_, index) => {
      const path = `/${segments.slice(0, index + 1).join("/")}`;
      return {
        "@type": "ListItem",
        position: index + 2,
        name: routeName(path, locale),
        item: absoluteUrl(localizePath(locale, path)),
      };
    }),
  ];

  const graph = [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: siteName,
      alternateName: locale === "fa" ? "ایستا" : "ISTA",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icon.png"),
        width: 192,
        height: 192,
      },
      image: absoluteUrl(OG_IMAGE),
      description: SITE_DESCRIPTION[locale],
      email: CONTACT.email,
      telephone: CONTACT.phone,
      foundingDate: "2014",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          locale === "fa"
            ? "خیابان زیبا، پلاک ۴۶، واحد ۴"
            : "Ziba St., No. 46, Unit 4",
        addressLocality: locale === "fa" ? "تهران" : "Tehran",
        postalCode: "1948653111",
        addressCountry: "IR",
      },
      areaServed: {
        "@type": "Country",
        name: locale === "fa" ? "ایران" : "Iran",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Saturday",
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
          ],
          opens: "08:30",
          closes: "17:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Thursday",
          opens: "08:30",
          closes: "13:00",
        },
      ],
      knowsAbout: [
        "Architecture",
        "Structural engineering",
        "Mechanical engineering",
        "Electrical engineering",
        "Seismic retrofit",
        "Construction management",
        "BIM",
        "Value engineering",
        "Quantity surveying",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: locale === "fa" ? "خدمات مهندسی" : "Engineering services",
        itemListElement: CATALOG[locale].map((name) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            url: absoluteUrl(localizePath(locale, "/services")),
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: homeUrl,
      name: siteName,
      description: SITE_DESCRIPTION[locale],
      inLanguage: locale === "fa" ? "fa-IR" : "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${currentUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

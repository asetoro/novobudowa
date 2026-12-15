"use client";

import { usePathname } from "next/navigation";
import { site as dictionaries } from "@/data/ista";
import {
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  STATIC_SEO,
  absoluteUrl,
  localizePath,
} from "@/lib/seo";

type Locale = "en" | "fa";

const humanize = (slug: string) =>
  decodeURIComponent(slug)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const routeName = (path: string, locale: Locale) => {
  const seo = STATIC_SEO[path];
  if (seo) return seo.title[locale];

  const segments = path.split("/").filter(Boolean);
  const last = segments.at(-1) ?? "";
  const parent = `/${segments.slice(0, -1).join("/")}`;
  const parentName = STATIC_SEO[parent]?.title[locale];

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
  const dictionary = dictionaries[locale];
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
      description: STATIC_SEO["/"].description[locale],
      email: dictionary.contact.email,
      telephone: dictionary.contact.phone1.replace(/\s/g, ""),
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
        itemListElement: dictionary.serviceNav.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.label,
            url: absoluteUrl(service.href),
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
      description: STATIC_SEO["/"].description[locale],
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

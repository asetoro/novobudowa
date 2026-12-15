import {
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  localizePath,
} from "./seo";

type Locale = "en" | "fa";

const organizationId = `${SITE_URL}/#organization`;
const language = (locale: Locale) => (locale === "fa" ? "fa-IR" : "en-US");
const pageUrl = (locale: Locale, path: string) =>
  absoluteUrl(localizePath(locale, path));

export function serviceSchema({
  locale,
  slug,
  title,
  description,
  image = OG_IMAGE,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  image?: string;
}) {
  const url = pageUrl(locale, `/services/${slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    description,
    serviceType: title,
    url,
    image: absoluteUrl(image),
    inLanguage: language(locale),
    provider: { "@id": organizationId },
    areaServed: {
      "@type": "Country",
      name: locale === "fa" ? "ایران" : "Iran",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function articleSchema({
  locale,
  slug,
  title,
  description,
  author,
  image = OG_IMAGE,
  datePublished,
  dateModified,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  author?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = pageUrl(locale, `/journal/${slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    image: absoluteUrl(image),
    inLanguage: language(locale),
    author: {
      "@type": "Person",
      name: author || (locale === "fa" ? "تیم ایستا" : "ISTA editorial team"),
    },
    publisher: { "@id": organizationId },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: {
      "@type": "Blog",
      name: `${SITE_NAME[locale]} — ${locale === "fa" ? "نشریه" : "Journal"}`,
      url: pageUrl(locale, "/journal"),
    },
  };
}

export function projectSchema({
  locale,
  slug,
  title,
  description,
  image = OG_IMAGE,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  image?: string;
}) {
  const path = slug === "tosee-va-omran" ? "/projects/tosee-va-omran" : `/projects/${slug}`;
  const url = pageUrl(locale, path);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url,
    image: absoluteUrl(image),
    inLanguage: language(locale),
    creator: { "@id": organizationId },
    about: {
      "@type": "Thing",
      name: locale === "fa" ? "معماری و مهندسی ساختمان" : "Architecture and building engineering",
    },
    genre: locale === "fa" ? "پروژهٔ معماری" : "Architecture project",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function faqSchema({
  locale,
  items,
}: {
  locale: Locale;
  items: readonly { question: string; answer: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: language(locale),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function collectionSchema({
  locale,
  path,
  name,
  description,
  items,
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  items: readonly { name: string; url: string }[];
}) {
  const url = pageUrl(locale, path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    inLanguage: language(locale),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };
}

export function contactPageSchema({ locale }: { locale: Locale }) {
  const url = pageUrl(locale, "/contact");
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: locale === "fa" ? "تماس با ایستا" : "Contact ISTA",
    url,
    inLanguage: language(locale),
    about: { "@id": organizationId },
    mainEntity: { "@id": organizationId },
  };
}

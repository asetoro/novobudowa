import type { Metadata } from "next";

export type SeoLocale = "en" | "fa";

type LocalizedText = Record<SeoLocale, string>;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://istamehrazan.ir"
).replace(/\/+$/, "");

export const SITE_NAME: LocalizedText = {
  en: "ISTA Mehrazan Mandegar",
  fa: "ایستا مهرازان ماندگار",
};

export const OG_IMAGE = "/media/ista/og-cover.jpg";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const cleanTitle = (value: string) =>
  value.split("\n")[0].replace(/[,\s]+$/, "");

export const absoluteUrl = (path = "/") => {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

/** Match the trailing-slash URLs produced by the Cloudflare static export. */
export const publicUrl = (path = "/") => {
  const url = absoluteUrl(path);
  if (
    process.env.NEXT_EXPORT === "1" &&
    !url.endsWith("/") &&
    !/\.[a-z0-9]+$/i.test(url)
  ) {
    return `${url}/`;
  }
  return url;
};

export const localizePath = (locale: SeoLocale, path = "/") => {
  const clean = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  if (locale === "fa") return clean === "/" ? "/fa" : `/fa${clean}`;
  return clean;
};

export const languageAlternates = (path = "/") => ({
  en: absoluteUrl(localizePath("en", path)),
  fa: absoluteUrl(localizePath("fa", path)),
  "x-default": absoluteUrl(localizePath("en", path)),
});

type StaticSeo = {
  title: LocalizedText;
  description: LocalizedText;
  keywords: Record<SeoLocale, string[]>;
  priority: number;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  absoluteTitle?: boolean;
};

export const STATIC_SEO: Record<string, StaticSeo> = {
  "/": {
    title: {
      en: "ISTA Mehrazan Mandegar — Integrated engineering",
      fa: "ایستا مهرازان ماندگار — مهندسی یکپارچه",
    },
    description: {
      en: "Tehran-based engineering consultancy delivering architecture, structure, MEP, seismic retrofit and construction management — from feasibility to handover.",
      fa: "شرکت مهندسی مشاور در تهران با خدمات یکپارچهٔ معماری، سازه، تأسیسات، بهسازی لرزه‌ای و مدیریت ساخت؛ از امکان‌سنجی تا تحویل.",
    },
    keywords: {
      en: [
        "engineering consultancy Tehran",
        "architecture firm Iran",
        "structural engineering",
        "MEP design",
        "seismic retrofit",
        "construction management",
        "BIM",
        "ISTA Mehrazan Mandegar",
      ],
      fa: [
        "مهندسی مشاور تهران",
        "دفتر معماری ایران",
        "طراحی سازه",
        "تأسیسات مکانیکی و برقی",
        "بهسازی لرزه‌ای",
        "مدیریت ساخت",
        "BIM",
        "ایستا مهرازان ماندگار",
      ],
    },
    priority: 1,
    changeFrequency: "weekly",
    absoluteTitle: true,
  },
  "/about": {
    title: { en: "About our practice", fa: "دربارهٔ ما" },
    description: {
      en: "Meet ISTA Mehrazan Mandegar: a Tehran engineering consultancy uniting architecture, structure, MEP and project management under one accountable team.",
      fa: "دربارهٔ ایستا مهرازان ماندگار؛ تیم مهندسی یکپارچهٔ معماری، سازه، تأسیسات و مدیریت پروژه در تهران.",
    },
    keywords: {
      en: ["about ISTA", "engineering consultancy Tehran", "multidisciplinary engineering team"],
      fa: ["درباره ایستا", "شرکت مهندسی مشاور تهران", "تیم مهندسی چندرشته‌ای"],
    },
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/contact": {
    title: { en: "Contact our engineering team", fa: "تماس با تیم مهندسی" },
    description: {
      en: "Talk to ISTA's engineers about your plot, building or retrofit project. Request a consultation, site review or fee proposal in Tehran and across Iran.",
      fa: "برای مشاوره، بازدید سایت یا دریافت پیشنهاد هزینه با مهندسان ایستا در تهران و سراسر ایران گفت‌وگو کنید.",
    },
    keywords: {
      en: ["contact engineering firm Tehran", "engineering consultation", "site review", "project quotation"],
      fa: ["تماس با شرکت مهندسی", "مشاوره مهندسی", "بازدید سایت", "استعلام هزینه پروژه"],
    },
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/credentials": {
    title: { en: "Credentials, licences and clients", fa: "اعتبارنامه‌ها، مجوزها و کارفرمایان" },
    description: {
      en: "ISTA's licences, qualifications, clients and technical credentials — Plan & Budget Organization certification and multidisciplinary engineering experience.",
      fa: "مجوزها، صلاحیت‌ها، کارفرمایان و سوابق فنی ایستا مهرازان ماندگار؛ از رتبهٔ سازمان برنامه و بودجه تا تجربهٔ پروژه‌های چندرشته‌ای.",
    },
    keywords: {
      en: ["engineering credentials", "Plan and Budget Organization", "consultancy licence Iran", "client references"],
      fa: ["اعتبارنامه مهندسی", "سازمان برنامه و بودجه", "پروانه اشتغال مهندسی", "رضایت کارفرما"],
    },
    priority: 0.7,
    changeFrequency: "monthly",
  },
  "/faq": {
    title: { en: "Frequently asked questions", fa: "پرسش‌های متداول" },
    description: {
      en: "Answers about design phases, BIM, fees, timelines and working outside Tehran — the questions clients ask before appointing ISTA.",
      fa: "پاسخ روشن به پرسش‌های رایج دربارهٔ فازهای طراحی، BIM، هزینه، زمان‌بندی و پروژه‌های خارج از تهران.",
    },
    keywords: {
      en: ["engineering FAQ", "design phases", "BIM questions", "architecture fees Iran"],
      fa: ["پرسش‌های متداول مهندسی", "فازهای طراحی", "سوالات BIM", "هزینه طراحی معماری"],
    },
    priority: 0.6,
    changeFrequency: "monthly",
  },
  "/journal": {
    title: { en: "Journal", fa: "نشریه" },
    description: {
      en: "Notes, interviews and essays on architecture, engineering, BIM and the built environment from the ISTA Mehrazan Mandegar team.",
      fa: "یادداشت‌ها، گفت‌وگوها و مقالات معماری، مهندسی، BIM و محیط ساخته‌شده از تیم ایستا مهرازان ماندگار.",
    },
    keywords: {
      en: ["architecture journal Iran", "engineering essays", "BIM articles", "ISTA journal"],
      fa: ["مجله معماری ایران", "مقالات مهندسی", "مقالات BIM", "نشریه ایستا"],
    },
    priority: 0.7,
    changeFrequency: "weekly",
  },
  "/our-work": {
    title: { en: "Our work", fa: "نمونه‌کارها" },
    description: {
      en: "Selected residential, commercial and interior projects by ISTA Mehrazan Mandegar — architecture, structure and construction management in Iran.",
      fa: "گزیدهٔ پروژه‌های مسکونی، تجاری و داخلی ایستا مهرازان ماندگار؛ معماری، سازه و مدیریت ساخت در ایران.",
    },
    keywords: {
      en: ["architecture portfolio Iran", "engineering projects Tehran", "residential projects", "commercial architecture"],
      fa: ["نمونه کار معماری ایران", "پروژه های مهندسی تهران", "پروژه مسکونی", "معماری تجاری"],
    },
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/privacy": {
    title: { en: "Privacy and cookie policy", fa: "حریم خصوصی و کوکی‌ها" },
    description: {
      en: "How ISTA Mehrazan Mandegar collects, uses and protects personal data, and how to exercise your privacy and cookie choices.",
      fa: "شیوهٔ جمع‌آوری، استفاده و حفاظت از داده‌های شخصی در ایستا مهرازان ماندگار و نحوهٔ اعمال حق‌های حریم خصوصی.",
    },
    keywords: {
      en: ["privacy policy", "cookie policy", "data protection"],
      fa: ["حریم خصوصی", "سیاست کوکی", "حفاظت داده"],
    },
    priority: 0.3,
    changeFrequency: "yearly",
  },
  "/projects": {
    title: { en: "Projects", fa: "پروژه‌ها" },
    description: {
      en: "Explore ISTA's portfolio of villas, residential towers, commercial complexes and interiors across Tehran and Iran.",
      fa: "گالری پروژه‌های ایستا؛ ویلا، برج مسکونی، مجتمع تجاری و طراحی داخلی در تهران و ایران.",
    },
    keywords: {
      en: ["architecture projects Tehran", "villa projects Iran", "residential tower", "commercial complex", "interior design"],
      fa: ["پروژه معماری تهران", "ویلا ایران", "برج مسکونی", "مجتمع تجاری", "طراحی داخلی"],
    },
    priority: 0.9,
    changeFrequency: "monthly",
  },
  "/services": {
    title: { en: "Engineering services", fa: "خدمات مهندسی" },
    description: {
      en: "Integrated engineering services from ISTA: architecture, structural design, mechanical and electrical systems, retrofit, BIM and project management.",
      fa: "خدمات مهندسی یکپارچهٔ ایستا: معماری، طراحی سازه، تأسیسات مکانیکی و برقی، بهسازی، BIM و مدیریت پروژه.",
    },
    keywords: {
      en: ["engineering services Tehran", "architecture design", "structural design", "MEP engineering", "project management"],
      fa: ["خدمات مهندسی تهران", "طراحی معماری", "طراحی سازه", "تأسیسات", "مدیریت پروژه"],
    },
    priority: 0.9,
    changeFrequency: "monthly",
  },
  "/services/index": {
    title: { en: "Service index", fa: "فهرست خدمات" },
    description: {
      en: "A complete index of ISTA's five engineering departments and eighteen service lines, from feasibility and concept to site supervision.",
      fa: "فهرست کامل پنج دپارتمان و هجده خط خدمت ایستا؛ از امکان‌سنجی و مفهوم تا نظارت کارگاه.",
    },
    keywords: {
      en: ["engineering service index", "architecture structure MEP", "design phases", "construction supervision"],
      fa: ["فهرست خدمات مهندسی", "معماری سازه تأسیسات", "فازهای طراحی", "نظارت ساخت"],
    },
    priority: 0.7,
    changeFrequency: "monthly",
  },
  "/projects/tosee-va-omran": {
    title: {
      en: "Tose'e va Omran Headquarters",
      fa: "پروژهٔ توسعه و عمران",
    },
    description: {
      en: "Case study: Tose'e va Omran headquarters in Tehran — architecture, structure, MEP and construction management by ISTA for a 12,500 m² office building.",
      fa: "مطالعهٔ موردی دفتر مرکزی توسعه و عمران در تهران؛ معماری، سازه، تأسیسات و مدیریت ساخت توسط ایستا برای ساختمانی اداری با ۱۲٬۵۰۰ مترمربع.",
    },
    keywords: {
      en: ["Tose'e va Omran", "office building Tehran", "commercial architecture", "steel structure", "case study"],
      fa: ["توسعه و عمران", "ساختمان اداری تهران", "معماری تجاری", "سازه فولادی", "مطالعه موردی"],
    },
    priority: 0.8,
    changeFrequency: "yearly",
  },
  "/tools": {
    title: { en: "Engineering tools", fa: "ابزارهای مهندسی" },
    description: {
      en: "Practical engineering tools and calculators from ISTA for area, cost, structure and early-stage project planning.",
      fa: "ابزارها و ماشین‌حساب‌های کاربردی مهندسی از ایستا برای برآورد مساحت، هزینه، سازه و برنامه‌ریزی اولیهٔ پروژه.",
    },
    keywords: {
      en: ["engineering calculators", "area calculator", "construction cost", "project planning tools"],
      fa: ["ماشین حساب مهندسی", "محاسبه مساحت", "هزینه ساخت", "ابزار برنامه ریزی پروژه"],
    },
    priority: 0.5,
    changeFrequency: "monthly",
  },
};

export const SERVICE_SLUGS = [
  "architecture",
  "villa",
  "facade",
  "interior",
  "renovation",
  "permit-build",
] as const;

export const PROJECT_SLUGS = [
  "dasi-villa",
  "hartouni-interior",
  "karimi-residence",
  "mahmoudi-villa",
  "tosee-va-omran",
] as const;

export const ARTICLE_SLUGS = [
  "government-can-regulate-property-pricing",
  "architecture-with-modern-technology",
  "feng-shui",
] as const;

/** Publication dates from the Persian dates printed in each article. */
export const ARTICLE_DATES: Record<(typeof ARTICLE_SLUGS)[number], string> = {
  "government-can-regulate-property-pricing": "2024-11-16",
  "architecture-with-modern-technology": "2023-05-30",
  "feng-shui": "2021-12-23",
};

export const SITEMAP_PATHS = [
  "/",
  "/about",
  "/services",
  "/services/index",
  ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
  "/projects",
  ...PROJECT_SLUGS.map((slug) => `/projects/${slug}`),
  "/our-work",
  "/journal",
  ...ARTICLE_SLUGS.map((slug) => `/journal/${slug}`),
  "/credentials",
  "/faq",
  "/tools",
  "/contact",
  "/privacy",
] as const;

export const sitemapPriority = (path: string) => {
  if (path === "/") return 1;
  if (path.startsWith("/services")) return 0.9;
  if (path.startsWith("/projects")) return 0.8;
  return STATIC_SEO[path]?.priority ?? 0.6;
};

type PageMetadataInput = {
  locale: SeoLocale;
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

/**
 * One metadata builder for every route so canonical URLs, hreflang pairs,
 * Open Graph, Twitter cards and robots policy stay consistent.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  keywords,
  image = OG_IMAGE,
  type = "website",
  absoluteTitle = false,
  noIndex = false,
  publishedTime,
  modifiedTime,
  authors,
}: PageMetadataInput): Metadata {
  const url = publicUrl(localizePath(locale, path));
  const imageUrl = absoluteUrl(image);
  const siteName = SITE_NAME[locale];
  const otherLocale: SeoLocale = locale === "en" ? "fa" : "en";
  const verification = {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
      ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    applicationName: siteName,
    generator: "Next.js",
    creator: siteName,
    publisher: siteName,
    authors: (authors ?? [siteName]).map((name) => ({
      name,
      url: SITE_URL,
    })),
    category: locale === "fa" ? "مهندسی و معماری" : "Engineering & Architecture",
    classification: locale === "fa" ? "خدمات مهندسی" : "Engineering services",
    referrer: "origin-when-cross-origin",
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: otherLocale === "fa" ? ["fa_IR"] : ["en_US"],
      url,
      siteName,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: `${siteName} — ${title}`,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors: authors ?? [siteName],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: !noIndex,
      follow: true,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    ...(Object.keys(verification).length ? { verification } : {}),
  };
}

export function rootMetadata(locale: SeoLocale): Metadata {
  const seo = STATIC_SEO["/"];
  const siteName = SITE_NAME[locale];
  const url = publicUrl(localizePath(locale, "/"));
  const imageUrl = absoluteUrl(OG_IMAGE);
  const verification = {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
      ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: seo.title[locale],
      template: locale === "fa" ? "%s | ایستا" : "%s | ISTA",
    },
    description: seo.description[locale],
    keywords: seo.keywords[locale],
    applicationName: siteName,
    generator: "Next.js",
    creator: siteName,
    publisher: siteName,
    authors: [{ name: siteName, url: SITE_URL }],
    category: locale === "fa" ? "مهندسی و معماری" : "Engineering & Architecture",
    classification: locale === "fa" ? "خدمات مهندسی" : "Engineering services",
    referrer: "origin-when-cross-origin",
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: locale === "fa" ? ["en_US"] : ["fa_IR"],
      url,
      siteName,
      title: seo.title[locale],
      description: seo.description[locale],
      images: [
        {
          url: imageUrl,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: `${siteName} — ${seo.title[locale]}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title[locale],
      description: seo.description[locale],
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
      shortcut: ["/favicon.ico"],
    },
    appleWebApp: {
      capable: true,
      title: locale === "fa" ? "ایستا" : "ISTA",
      statusBarStyle: "black-translucent",
    },
    other: {
      "geo.region": "IR-07",
      "geo.placename": "Tehran",
    },
    ...(Object.keys(verification).length ? { verification } : {}),
  };
}

export function staticMetadata(locale: SeoLocale, path: keyof typeof STATIC_SEO | string) {
  const seo = STATIC_SEO[path];
  if (!seo) {
    return pageMetadata({
      locale,
      path,
      title: path,
      description: SITE_NAME[locale],
    });
  }

  return pageMetadata({
    locale,
    path,
    title: seo.title[locale],
    description: seo.description[locale],
    keywords: seo.keywords[locale],
    absoluteTitle: seo.absoluteTitle,
  });
}

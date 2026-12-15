import type { MetadataRoute } from "next";
import {
  ARTICLE_SLUGS,
  PROJECT_SLUGS,
  SERVICE_SLUGS,
  STATIC_SEO,
  localizePath,
  publicUrl,
  sitemapPriority,
} from "@/lib/seo";

export const dynamic = "force-static";

const lastModified = new Date();

const entriesFor = (path: string): MetadataRoute.Sitemap => {
  const priority = sitemapPriority(path);
  const changeFrequency =
    STATIC_SEO[path]?.changeFrequency ??
    (path.startsWith("/journal") ? "monthly" : "monthly");

  return (["en", "fa"] as const).map((locale) => ({
    url: publicUrl(localizePath(locale, path)),
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        en: publicUrl(localizePath("en", path)),
        fa: publicUrl(localizePath("fa", path)),
        "x-default": publicUrl(localizePath("en", path)),
      },
    },
  }));
};

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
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
  ];

  return paths.flatMap(entriesFor);
}

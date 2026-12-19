/**
 * Small, client-safe SEO primitives shared by server metadata and the
 * structured-data component. Keep large route dictionaries out of this file.
 */

export type SeoLocale = "en" | "fa";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://istamehrazan.ir"
).replace(/\/+$/, "");

export const SITE_NAME: Record<SeoLocale, string> = {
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

export const localizePath = (locale: SeoLocale, path = "/") => {
  const clean = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  if (locale === "fa") return clean === "/" ? "/fa" : `/fa${clean}`;
  return clean;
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

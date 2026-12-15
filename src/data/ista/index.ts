import type { Locale } from "./types";
import { site as enSite, home as enHome } from "./en";
import { site as faSite, home as faHome } from "./fa";

export const site = { en: enSite, fa: faSite } as const;
export const home = { en: enHome, fa: faHome } as const;

export function getDict(locale: Locale) {
  return { site: site[locale], home: home[locale] };
}

export function href(locale: Locale, path: string) {
  if (locale === "fa") return `/fa${path === "/" ? "" : path}`;
  return path;
}

export * from "./types";

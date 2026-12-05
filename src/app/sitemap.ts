import type { MetadataRoute } from "next";
import { data } from "@/data/site";

const base = "https://novobudowa.pl";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/o-firmie",
    "/jak-pracujemy",
    "/rozwiazania",
    "/realizacje",
    "/strefa-architekta",
    "/kontakt",
    "/polityka-cookies",
  ];

  return [
    ...pages.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...data.solutions.map((solution) => ({
      url: `${base}/rozwiazania/${solution.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...data.projects.map((project) => ({
      url: `${base}/realizacje/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

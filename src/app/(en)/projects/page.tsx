import { staticMetadata, absoluteUrl } from "@/lib/seo";
import { collectionSchema } from "@/lib/schema";
import { content } from "@/data/ista/content";
import JsonLd from "@/components/seo/JsonLd";
import { ProjectsPage, projectHref } from "@/components/ista/ProjectPages";

export default function Projects() {
  const collection = content.en.projects;
  return (
    <>
      <JsonLd
        data={collectionSchema({
          locale: "en",
          path: "/projects",
          name: "ISTA project portfolio",
          description:
            "Selected villas, residential towers, commercial complexes and interiors by ISTA Mehrazan Mandegar.",
          items: collection.cards.map((card) => ({
            name: card.title.replace(/\n/g, " "),
            url: absoluteUrl(projectHref(card.title, "en")),
          })),
        })}
      />
      <ProjectsPage locale="en" />
    </>
  );
}

export const metadata = staticMetadata("en", "/projects");

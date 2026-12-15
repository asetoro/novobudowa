import { staticMetadata, absoluteUrl } from "@/lib/seo";
import { collectionSchema } from "@/lib/schema";
import { content } from "@/data/ista/content";
import JsonLd from "@/components/seo/JsonLd";
import { ProjectsPage, projectHref } from "@/components/ista/ProjectPages";

export default function Projects() {
  const collection = content.fa.projects;
  return (
    <>
      <JsonLd
        data={collectionSchema({
          locale: "fa",
          path: "/projects",
          name: "گالری پروژه‌های ایستا",
          description:
            "گزیدهٔ ویلاها، برج‌های مسکونی، مجتمع‌های تجاری و طراحی داخلی ایستا مهرازان ماندگار.",
          items: collection.cards.map((card) => ({
            name: card.title.replace(/\n/g, " "),
            url: absoluteUrl(projectHref(card.title, "fa")),
          })),
        })}
      />
      <ProjectsPage locale="fa" />
    </>
  );
}

export const metadata = staticMetadata("fa", "/projects");

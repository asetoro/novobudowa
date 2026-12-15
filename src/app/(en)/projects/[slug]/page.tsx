import { notFound } from "next/navigation";
import { content } from "@/data/ista/content";
import { cleanTitle, pageMetadata } from "@/lib/seo";
import { projectSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import { ProjectShortPage } from "@/components/ista/ProjectPages";

const SLUGS = ["dasi-villa", "hartouni-interior", "karimi-residence", "mahmoudi-villa"] as const;
type Slug = (typeof SLUGS)[number];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) return {};
  const project = content.en.projectShorts[slug as Slug];
  return pageMetadata({
    locale: "en",
    path: `/projects/${slug}`,
    title: cleanTitle(project.title),
    description: project.lead,
    keywords: ["architecture project", "engineering case study", ...project.facts.map((fact) => fact.value)],
  });
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) notFound();
  const project = content.en.projectShorts[slug as Slug];
  return (
    <>
      <JsonLd
        data={projectSchema({
          locale: "en",
          slug,
          title: cleanTitle(project.title),
          description: project.lead,
        })}
      />
      <ProjectShortPage locale="en" slug={slug as Slug} />
    </>
  );
}

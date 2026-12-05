import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "@/components/CtaSection";
import GradientLink from "@/components/GradientLink";
import PageHero from "@/components/PageHero";
import { data } from "@/data/site";
import { Arrow } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams() {
  return data.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = data.projects.find((item) => item.slug === slug);
  return {
    title: project?.title ?? "Realizacja",
    description: project?.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const index = data.projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = data.projects[index];
  const next = data.projects[(index + 1) % data.projects.length];

  return (
    <>
      <PageHero
        eyebrow={`realizacje / ${project.location}`}
        title={project.title}
        description={`${project.project} · ${project.filters.join(" · ")}`}
      />

      <section className="page-section page-section--paper">
        <div className="container">
          <div className="media-wide">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div
          className="container two-col"
          style={{ marginTop: "clamp(40px, 6vw, 80px)" }}
        >
          <div>
            <p className="eyebrow">o realizacji</p>
            <h2 className="h2" style={{ marginTop: 18 }}>
              {project.title}
            </h2>
            <div className="detail-meta">
              <span>
                lokalizacja <strong>{project.location}</strong>
              </span>
              <span>
                projekt <strong>{project.project}</strong>
              </span>
            </div>
            <div className="detail-tags">
              {project.filters.map((filter) => (
                <span key={filter}>{filter}</span>
              ))}
            </div>
          </div>
          <div className="prose">
            <p>{project.description}</p>
            <GradientLink href="/kontakt">
              porozmawiajmy o podobnym projekcie
            </GradientLink>
          </div>
        </div>

        <div
          className="container"
          style={{
            marginTop: "clamp(50px, 7vw, 100px)",
            paddingTop: 24,
            borderTop: "1px solid var(--ink-line)",
          }}
        >
          <Link
            href={`/realizacje/${next.slug}`}
            className="realizations__all"
            style={{
              fontSize: "clamp(20px, 2.4vw, 34px)",
              letterSpacing: "-0.03em",
              borderBottom: "none",
            }}
          >
            następna realizacja: {next.title}
            <Arrow style={{ width: 26 }} />
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "@/components/CtaSection";
import GradientLink from "@/components/GradientLink";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import { data } from "@/data/site";
import { Arrow } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams() {
  return data.solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = data.solutions.find((item) => item.slug === slug);
  return {
    title: solution?.name ?? "Rozwiązanie",
    description: solution?.short,
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const solution = data.solutions.find((item) => item.slug === slug);
  if (!solution) notFound();

  const matching = data.projects.filter((project) =>
    project.filters.includes(solution.name),
  );
  const related = (matching.length ? matching : data.projects).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`rozwiązania / ${solution.name}`}
        title={solution.name}
        description={solution.short}
      />

      <section className="page-section page-section--paper">
        <div className="container two-col">
          <div
            style={{
              display: "grid",
              placeItems: "center",
              minHeight: 320,
              border: "1px solid var(--ink-line)",
              padding: 40,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={solution.icon}
              alt=""
              style={{ width: "min(70%, 220px)", height: "auto" }}
            />
          </div>
          <div className="prose">
            <p>{solution.description}</p>
            <p>
              Każde z rozwiązań projektujemy indywidualnie — dobieramy profile,
              pakiety szybowe, systemy otwierania i wykończenia do konkretnej
              architektury, ekspozycji i oczekiwań użytkowników.
            </p>
            <GradientLink href="/kontakt">skonsultuj projekt</GradientLink>
          </div>
        </div>
      </section>

      <section className="page-section page-section--paper2">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">realizacje</p>
              <h2 className="section-head__title">
                Zobacz, jak to wygląda w praktyce
              </h2>
            </div>
            <Link href="/realizacje" className="realizations__all">
              wszystkie realizacje
              <Arrow />
            </Link>
          </div>

          <div className="project-grid">
            {related.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={data.projects.indexOf(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

import type { Metadata } from "next";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import { data } from "@/data/site";

export const metadata: Metadata = {
  title: "Realizacje",
  description:
    "Wybrane realizacje NOVOBUDOWA — rezydencje, panoramiczne przeszklenia, fasady samonośne i okna kolankowe.",
};

export default function RealizationsPage() {
  return (
    <>
      <PageHero
        eyebrow="realizacje"
        title="Niemożliwe okna naszych klientów"
        description="Każdy projekt to inna historia, inna architektura i inne wyzwanie techniczne. Zobacz wybrane realizacje, które pokazują skalę naszych możliwości."
      />

      <section className="page-section page-section--paper">
        <div className="container">
          <div className="project-grid">
            {data.projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

import type { Metadata } from "next";
import CtaSection from "@/components/CtaSection";
import GradientLink from "@/components/GradientLink";
import PageHero from "@/components/PageHero";
import ProcessScene from "@/components/ProcessSceneLoader";
import { data } from "@/data/site";

export const metadata: Metadata = {
  title: "Jak pracujemy",
  description:
    "Interaktywna prezentacja procesu współpracy z NOVOBUDOWA — od analizy projektu po opiekę posprzedażową.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="jak pracujemy"
        title="Proces"
        description={data.process.description}
      />

      <section className="page-section page-section--dark">
        <div className="container two-col" style={{ alignItems: "center" }}>
          <div className="process__house">
            <ProcessScene active={0} mode="3d" />
          </div>
          <div className="prose">
            <p>
              Dobrze zaprojektowany proces jest równie ważny jak sam produkt.
              Dlatego każdą współpracę prowadzimy w jasno określonych etapach —
              z jednym opiekunem projektu, konkretnymi terminami i pełną
              transparentnością na każdym kroku.
            </p>
            <p>
              Zaczynamy od analizy projektu i weryfikacji założeń, następnie
              przygotowujemy ofertę i inwentaryzujemy budynek. Kolejne etapy to
              produkcja, montaż oraz opieka posprzedażowa — równie istotna jak
              wszystko, co dzieje się wcześniej.
            </p>
            <GradientLink href="/kontakt">skonsultuj projekt</GradientLink>
          </div>
        </div>
      </section>

      <section className="page-section page-section--paper">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">etapy</p>
              <h2 className="section-head__title">
                Sześć kroków do gotowej realizacji
              </h2>
            </div>
            <span className="micro-label">01 — 06</span>
          </div>

          <div className="timeline">
            {data.process.stages.map((stage) => (
              <div className="timeline__item" key={stage.number}>
                <span className="timeline__num">{stage.number}</span>
                <h3 className="timeline__title">{stage.title}</h3>
                <p className="timeline__text">{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

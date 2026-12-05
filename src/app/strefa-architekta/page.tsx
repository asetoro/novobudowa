import type { Metadata } from "next";
import Architect from "@/components/Architect";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { data } from "@/data/site";

export const metadata: Metadata = {
  title: "Strefa architekta",
  description:
    "Kompleksowe wsparcie merytoryczne dla architektów i biur projektowych — konsultacje, rysunki detali, próbki i kosztorysy koncepcyjne.",
};

const support = [
  {
    title: "Konsultacje techniczne",
    text: "Analizujemy projekt pod kątem możliwości wykonania konstrukcji, nośności, odwodnienia i detali montażowych.",
  },
  {
    title: "Wytyczne do projektów",
    text: "Przygotowujemy wytyczne dla konstrukcji, ścian i otworów, które ułatwiają koordynację wszystkich branż.",
  },
  {
    title: "Rysunki detali",
    text: "Opracowujemy szczegółowe rysunki połączeń, progów, narożników i ukrytych elementów nośnych.",
  },
  {
    title: "Próbki wzornicze",
    text: "Dostarczamy próbki profili, szyb, powłok i oklein, aby decyzje projektowe podejmować świadomie.",
  },
  {
    title: "Kosztorysy koncepcyjne",
    text: "Wykonujemy wstępne kosztorysy, które pozwalają realnie planować budżet na wczesnym etapie projektu.",
  },
  {
    title: "Szkolenia",
    text: "Organizujemy szkolenia produktowe i techniczne dla pracowni architektonicznych oraz biur projektowych.",
  },
];

export default function ArchitectPage() {
  return (
    <>
      <PageHero
        eyebrow="dla architektów"
        title={
          <>
            Strefa <strong>architekta</strong>
          </>
        }
        description="Kompleksowe wsparcie merytoryczne dla architektów i biur projektowych — od pierwszych analiz po próbki, rysunki detali i szkolenia."
      />

      <Architect minimal ctaHref="/kontakt" ctaLabel="skonsultuj projekt" />

      <section className="page-section page-section--dark">
        <div className="container two-col">
          <div>
            <p className="eyebrow">wsparcie</p>
            <h2 className="h2" style={{ marginTop: 18 }}>
              Wspieramy na każdym etapie projektu
            </h2>
            <p
              style={{
                marginTop: 24,
                maxWidth: 420,
                fontSize: 13,
                lineHeight: 1.7,
                color: "var(--dark-muted)",
              }}
            >
              Współpraca nad projektem, który będzie realizowany dopiero za
              kilka lat, jest dla nas czymś naturalnym. To wręcz nasza
              specjalizacja.
            </p>
          </div>

          <div className="about__values" style={{ marginTop: 0 }}>
            {support.map((item, index) => (
              <Reveal className="value" key={item.title} delay={index * 70}>
                <span className="value__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="value__content">
                  <div className="value__head">
                    <span className="value__line" aria-hidden="true" />
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Masz projekt, który wymaga niestandardowego podejścia?"
        text="Wyślij go do nas — wrócimy z konkretną analizą i propozycją rozwiązania."
      />
    </>
  );
}

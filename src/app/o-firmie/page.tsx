import type { Metadata } from "next";
import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import GradientLink from "@/components/GradientLink";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { data } from "@/data/site";

export const metadata: Metadata = {
  title: "O firmie",
  description:
    "NOVOBUDOWA — renomowany dostawca stolarki okiennej dla domów jednorodzinnych i rezydencji. Design, technologia i montaż bez kompromisów.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="o firmie"
        title={
          <>
            Dostarczamy okna
            <br />
            dla najbardziej wymagających
          </>
        }
        description={data.about.description}
      />

      <section className="page-section page-section--paper">
        <div className="container two-col">
          <div>
            <p className="eyebrow">nasze podejście</p>
            <h2 className="h2" style={{ marginTop: 18 }}>
              Kompleksowo.
              <br />
              Precyzyjnie.
              <br />
              Bez kompromisów.
            </h2>
          </div>
          <div className="prose">
            <p>
              Od ponad dekady realizujemy projekty, które wymykają się
              standardowym rozwiązaniom. Specjalizujemy się w nietypowej,
              indywidualnie projektowanej ślusarce aluminiowej oraz montażu,
              który traktujemy jak część architektury — nie jak dodatek.
            </p>
            <p>
              Pracujemy z inwestorami, biurami projektowymi i generalnymi
              wykonawcami. Doradzamy na etapie koncepcji, przygotowujemy detale
              techniczne, koordynujemy produkcję i prowadzimy montaż w
              wymagających warunkach — od trudno dostępnych działek po
              realizacje z latami planowania.
            </p>
            <p>
              Nie składamy obietnic bez pokrycia. Nasze zaplecze, doświadczenie
              i wieloletnie relacje z dostawcami pozwalają realizować projekty,
              które dla wielu pozostają nieosiągalne.
            </p>
            <GradientLink href="/kontakt">skonsultuj projekt</GradientLink>
          </div>
        </div>

        <div
          className="media-wide"
          style={{ marginTop: "clamp(44px, 6vw, 90px)" }}
        >
          <Image
            src={data.about.image}
            alt="Realizacja NOVOBUDOWA"
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </section>

      <section className="page-section page-section--dark">
        <div className="container two-col">
          <div>
            <p className="eyebrow">wartości</p>
            <h2 className="h2" style={{ marginTop: 18 }}>
              Design.
              <br />
              Technologia.
              <br />
              Montaż.
            </h2>
            <p
              style={{
                marginTop: 26,
                maxWidth: 420,
                fontSize: 13,
                lineHeight: 1.7,
                color: "var(--dark-muted)",
              }}
            >
              Trzy filary, które definiują każdą realizację NOVOBUDOWA — od
              pierwszego szkicu po ostatnią regulację skrzydła.
            </p>
          </div>
          <div className="about__values" style={{ marginTop: 0 }}>
            {data.values.map((value, index) => (
              <Reveal className="value" key={value.title} delay={index * 90}>
                <span className="value__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="value__content">
                  <div className="value__head">
                    <span className="value__line" aria-hidden="true" />
                    <h3>{value.title}</h3>
                  </div>
                  <p>{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

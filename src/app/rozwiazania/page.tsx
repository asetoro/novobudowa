import type { Metadata } from "next";
import Link from "next/link";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import { data } from "@/data/site";
import { Arrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Rozwiązania",
  description:
    "Okna przesuwne, niewidoczne skrzydła, okna wielkoformatowe, cienkoramowe, fasady szklane, witryny bezsłupowe, ogrody zimowe i osłony przeciwsłoneczne.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="nasza oferta"
        title="Rozwiązania"
        description="Niemożliwe okna w najlepszy możliwy sposób. Projektujemy i wykonujemy konstrukcje okienne dopasowane do najbardziej wymagającej architektury."
      />

      <section className="page-section page-section--paper">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">pełna oferta</p>
              <h2 className="section-head__title">
                Dziewięć kategorii. Nieograniczone możliwości.
              </h2>
            </div>
            <span className="micro-label">01 — 09</span>
          </div>

          <div className="solution-grid">
            {data.solutions.map((solution, index) => (
              <Link
                href={`/rozwiazania/${solution.slug}`}
                className="solution-card"
                key={solution.slug}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="solution-card__icon"
                    src={solution.icon}
                    alt=""
                  />
                  <span className="micro-label">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="solution-card__name">{solution.name}</h3>
                <p className="solution-card__desc">{solution.short}</p>
                <span className="solution-card__link">
                  zobacz rozwiązanie
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

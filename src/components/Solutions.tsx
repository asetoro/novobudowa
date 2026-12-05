"use client";

import Link from "next/link";
import { useState } from "react";
import { data } from "@/data/site";
import GradientLink from "./GradientLink";
import { Arrow, Plus } from "./icons";

export default function Solutions() {
  const [active, setActive] = useState(0);
  const current = data.solutions[active];

  return (
    <section className="solutions" id="rozwiazania">
      <div className="solutions__head">
        <div>
          <p className="eyebrow">nasza oferta</p>
          <h2 className="solutions__title">Rozwiązania</h2>
        </div>
        <div className="solutions__head-icon" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.solutions[0].icon} alt="" />
        </div>
      </div>

      <div className="solutions__layout">
        <div className="solutions__aside">
          <p className="solutions__lead">
            niemożliwe okna
            <br />w najlepszy możliwy sposób
          </p>

          <div className="solutions__active" key={current.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.icon} alt="" />
          </div>

          <div className="solutions__aside-copy">
            <span className="micro-label">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(data.solutions.length).padStart(2, "0")}
            </span>
            <p>{current.short}</p>
          </div>

          <GradientLink href="/rozwiazania">poznaj pełną ofertę</GradientLink>
        </div>

        <div className="solutions__list">
          {data.solutions.map((solution, index) => {
            const isActive = index === active;
            return (
              <div
                className={`sol ${isActive ? "is-active" : ""}`}
                key={solution.slug}
                onMouseEnter={() => setActive(index)}
              >
                <button
                  type="button"
                  className="sol__trigger"
                  aria-expanded={isActive}
                  aria-controls={`solution-panel-${solution.slug}`}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span className="sol__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="sol__name">{solution.name}</span>
                  <Plus className="sol__plus" />
                </button>

                <div
                  className="sol__body"
                  id={`solution-panel-${solution.slug}`}
                  aria-hidden={!isActive}
                >
                  <div className="sol__body-inner">
                    <p className="sol__description">{solution.description}</p>
                    <Link
                      href={`/rozwiazania/${solution.slug}`}
                      className="sol__link"
                      tabIndex={isActive ? 0 : -1}
                    >
                      zobacz rozwiązanie
                      <Arrow />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

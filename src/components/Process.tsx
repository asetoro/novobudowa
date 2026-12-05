"use client";

import { useEffect, useState } from "react";
import { data } from "@/data/site";
import GradientLink from "./GradientLink";
import ProcessScene from "./ProcessSceneLoader";
import { Arrow } from "./icons";

const hotspots = [
  { left: "44%", top: "40%" },
  { left: "20%", top: "57%" },
  { left: "42%", top: "70%" },
  { left: "63%", top: "24%" },
  { left: "64%", top: "60%" },
  { left: "82%", top: "52%" },
];

export default function Process() {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"2d" | "3d">("3d");
  const process = data.process;

  useEffect(() => {
    const onStage = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      if (typeof index === "number") setActive(index);
    };
    window.addEventListener("nb:stage", onStage);
    return () => window.removeEventListener("nb:stage", onStage);
  }, []);

  return (
    <section className="process" id="jak-pracujemy">
      <div className="process__head">
        <div className="process__meta">
          <p className="eyebrow">{process.tag}</p>
          <div className="process__mode">
            <span>model:</span>
            <button
              type="button"
              className={`process__mode-label ${mode === "2d" ? "is-active" : ""}`}
              onClick={() => setMode("2d")}
            >
              2d
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={mode === "3d"}
              aria-label="Przełącz model 2D / 3D"
              className={`process__switch ${mode === "3d" ? "is-on" : ""}`}
              onClick={() => setMode(mode === "3d" ? "2d" : "3d")}
            >
              <span />
            </button>
            <button
              type="button"
              className={`process__mode-label ${mode === "3d" ? "is-active" : ""}`}
              onClick={() => setMode("3d")}
            >
              3d
            </button>
          </div>
        </div>

        <div className="process__intro">
          <h2 className="process__title">{process.header}</h2>
          <p className="process__description">{process.description}</p>
          <GradientLink href="/jak-pracujemy">
            {process.buttonText}
          </GradientLink>
        </div>
      </div>

      <div className="process__pin">
        <div className="process__visual">
          <div className="process__house">
            <ProcessScene active={active} mode={mode} />

            {hotspots.map((spot, index) => (
              <button
                key={spot.left}
                type="button"
                className={`process__hotspot ${
                  index === active ? "is-active" : ""
                }`}
                style={{ left: spot.left, top: spot.top }}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-label={process.stages[index].title}
              >
                {index + 1}
              </button>
            ))}

            <span className="process__scene-tag" aria-hidden="true">
              model {mode} · {process.stages[active].number} /{" "}
              {String(process.stages.length).padStart(2, "0")}
            </span>
          </div>

          <ol className="process__stages">
            {process.stages.map((stage, index) => (
              <li key={stage.title}>
                <button
                  type="button"
                  className={`stage ${index === active ? "is-active" : ""}`}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                >
                  <span className="stage__num">{stage.number}</span>
                  <span className="stage__content">
                    <span className="stage__title">{stage.title}</span>
                    <span className="stage__text">{stage.text}</span>
                  </span>
                  <Arrow className="stage__arrow" />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { data } from "@/data/site";
import GradientLink from "./GradientLink";
import Reveal from "./Reveal";

export default function Architect({
  minimal = false,
  ctaHref,
  ctaLabel,
}: {
  minimal?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const architect = data.architect;

  return (
    <section className="architect" id="strefa-architekta">
      <span
        className="architect__corner architect__corner--tl"
        aria-hidden="true"
      />
      <span
        className="architect__corner architect__corner--tr"
        aria-hidden="true"
      />
      <span
        className="architect__corner architect__corner--bl"
        aria-hidden="true"
      />
      <span
        className="architect__corner architect__corner--br"
        aria-hidden="true"
      />

      <div className="architect__grid">
        <Reveal className="architect__art">
          <Image
            src={architect.image}
            alt="Ilustracja techniczna konstrukcji okiennej"
            width={1040}
            height={795}
            className="architect__image"
          />
        </Reveal>

        <div className="architect__content">
          {!minimal && (
            <>
              <p className="eyebrow">{architect.tag}</p>
              <div className="architect__ruler" aria-hidden="true" />
              <Reveal>
                <h2 className="architect__title">
                  {architect.header.split(" ").map((word) => (
                    <span key={word}>{word}</span>
                  ))}
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="architect__sub">
                  {architect.subheader
                    .split(/\n+/)
                    .filter(Boolean)
                    .map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                </p>
                <p className="architect__description">
                  {architect.description}
                </p>
              </Reveal>
            </>
          )}

          {minimal && (
            <Reveal>
              <p className="architect__description" style={{ marginTop: 0 }}>
                {architect.description}
              </p>
            </Reveal>
          )}

          <Reveal delay={160}>
            <GradientLink href={ctaHref ?? architect.buttonLink}>
              {ctaLabel ?? architect.buttonText}
            </GradientLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

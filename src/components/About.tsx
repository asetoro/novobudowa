import Image from "next/image";
import { data } from "@/data/site";
import GradientLink from "./GradientLink";
import Marquee from "./Marquee";
import Reveal from "./Reveal";
import { Arrow } from "./icons";

export default function About() {
  return (
    <section className="about" id="o-nas">
      <div className="about__layout">
        <p className="eyebrow about__tag">{data.about.tag}</p>

        <div className="about__main">
          <Reveal>
            <h2 className="about__title">
              {data.about.header.split(/\n+/).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
          </Reveal>

          <div className="about__values">
            {data.values.map((value, index) => (
              <Reveal className="value" key={value.title} delay={index * 90}>
                <span className="value__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="value__content">
                  <div className="value__head">
                    <span className="value__line" aria-hidden="true" />
                    <h3>{value.title}</h3>
                    <Arrow className="value__arrow" />
                  </div>
                  <p>{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="about__cta">
            <GradientLink href="/o-firmie">
              {data.about.buttonLabel}
            </GradientLink>
          </Reveal>
        </div>

        <div className="about__side">
          <Reveal>
            <p className="about__lead">{data.about.description}</p>
          </Reveal>
          <Reveal className="about__media" delay={120}>
            <Image
              src={data.about.image}
              alt="Realizacja NOVOBUDOWA"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
              className="about__image"
            />
            <span className="about__media-mark" aria-hidden="true" />
          </Reveal>
        </div>
      </div>

      <Marquee text="novobudowa" />
    </section>
  );
}

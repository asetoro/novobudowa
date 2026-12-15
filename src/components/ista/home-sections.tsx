"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { home } from "@/data/ista";
import GradientLink from "@/components/GradientLink";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import ProcessScene from "@/components/ProcessSceneLoader";
import { Arrow, Chevron, Plus } from "@/components/icons";

type Locale = "en" | "fa";

/** Only these project detail routes exist; every other card falls back to the full case. */
const PROJECT_SLUGS = new Set([
  "dasi-villa",
  "hartouni-interior",
  "karimi-residence",
  "mahmoudi-villa",
  "tosee-va-omran",
]);

export function HomeAbout({ locale }: { locale: Locale }) {
  const a = home[locale].about;
  return (
    <section className="about" id="about">
      <div className="about__layout">
        <p className="eyebrow about__tag">{a.tag}</p>

        <div className="about__main">
          <Reveal>
            <h2 className="about__title">
              {a.title.split(/\n+/).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
          </Reveal>

          <div className="about__values">
            {a.values.map((value, index) => (
              <Reveal className="value" key={value.title} delay={index * 90}>
                <span className="value__num">{value.number}</span>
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
            <GradientLink href={locale === "fa" ? "/fa/about" : "/about"}>{a.cta}</GradientLink>
          </Reveal>
        </div>

        <div className="about__side">
          <Reveal>
            <p className="about__lead">{a.lead}</p>
          </Reveal>
          <Reveal className="about__media" delay={120}>
            <Image
              src={a.image}
              alt="ISTA project"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
              className="about__image"
            />
            <span className="about__media-mark" aria-hidden="true" />
          </Reveal>
          {a.stats && <p className="about__stats">{a.stats}</p>}
          {a.caption && <p className="about__caption">{a.caption}</p>}
        </div>
      </div>

      <Marquee text={a.marquee} />
    </section>
  );
}

export function HomeSolutions({ locale }: { locale: Locale }) {
  const s = home[locale].solutions;
  const [active, setActive] = useState(0);
  const current = s.list[active];

  return (
    <section className="solutions" id="services">
      <div className="solutions__head">
        <div>
          <p className="eyebrow">{s.tag}</p>
          <h2 className="solutions__title">{s.title}</h2>
        </div>
        <div className="solutions__head-icon" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.icon} alt="" />
        </div>
      </div>

      <div className="solutions__layout">
        <div className="solutions__aside">
          <p className="solutions__lead">{s.lead}</p>

          <div className="solutions__active" key={current.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.icon} alt="" />
          </div>

          <div className="solutions__aside-copy">
            <span className="micro-label">
              {current.number} / {s.list[s.list.length - 1].number}
            </span>
            <p>{current.short}</p>
          </div>

          <GradientLink href={locale === "fa" ? "/fa/services" : "/services"}>{s.cta}</GradientLink>
          {s.note && <p className="solutions__note">{s.note}</p>}
        </div>

        <div className="solutions__list">
          {s.list.map((item, index) => {
            const isActive = index === active;
            return (
              <div
                className={`sol ${isActive ? "is-active" : ""}`}
                key={item.id}
                onMouseEnter={() => setActive(index)}
              >
                <button
                  type="button"
                  className="sol__trigger"
                  aria-expanded={isActive}
                  aria-controls={`solution-panel-${item.id}`}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span className="sol__num">{item.number}</span>
                  <span className="sol__name">{item.name}</span>
                  <Plus className="sol__plus" />
                </button>

                <div className="sol__body" id={`solution-panel-${item.id}`} aria-hidden={!isActive}>
                  <div className="sol__body-inner">
                    <p className="sol__description">{item.description}</p>
                    <Link
                      href={`${locale === "fa" ? "/fa" : ""}/services/${item.id}`}
                      className="sol__link"
                      tabIndex={isActive ? 0 : -1}
                    >
                      {locale === "fa" ? "مشاهدهٔ خدمت" : "VIEW SERVICE"}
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

export function HomeClientZone({ locale }: { locale: Locale }) {
  const z = home[locale].clientZone;
  return (
    <section className="architect" id="clients">
      <span className="architect__corner architect__corner--tl" aria-hidden="true" />
      <span className="architect__corner architect__corner--tr" aria-hidden="true" />
      <span className="architect__corner architect__corner--bl" aria-hidden="true" />
      <span className="architect__corner architect__corner--br" aria-hidden="true" />

      <div className="architect__grid">
        <div className="architect__art architect__art--empty" aria-hidden="true">
          <span className="architect__caption">{z.caption}</span>
        </div>

        <div className="architect__content">
          <p className="eyebrow">{z.tag}</p>
          <div className="architect__ruler" aria-hidden="true" />
          <Reveal>
            <h2 className="architect__title">
              {z.titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="architect__sub">{z.question}</p>
            <p className="architect__description">{z.text}</p>
          </Reveal>
          <Reveal delay={160}>
            <GradientLink href={locale === "fa" ? "/fa/credentials" : "/credentials"}>{z.cta}</GradientLink>
          </Reveal>
          {z.note && <p className="architect__note">{z.note}</p>}
        </div>
      </div>
    </section>
  );
}

const hotspots = [
  { left: "44%", top: "40%" },
  { left: "20%", top: "57%" },
  { left: "42%", top: "70%" },
  { left: "63%", top: "24%" },
  { left: "64%", top: "60%" },
  { left: "82%", top: "52%" },
];

export function HomeProcess({ locale }: { locale: Locale }) {
  const p = home[locale].process;
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"2d" | "3d">("3d");

  useEffect(() => {
    const onStage = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      if (typeof index === "number") setActive(index);
    };
    window.addEventListener("nb:stage", onStage);
    return () => window.removeEventListener("nb:stage", onStage);
  }, []);

  return (
    <section className="process" id="process">
      <div className="process__head">
        <div className="process__meta">
          <p className="eyebrow">{p.tag}</p>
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
              aria-label={locale === "fa" ? "تغییر مدل دو‌بعدی / سه‌بعدی" : "Toggle 2D / 3D model"}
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
          <h2 className="process__title">{p.title}</h2>
          <p className="process__description">{p.text}</p>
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
                className={`process__hotspot ${index === active ? "is-active" : ""}`}
                style={{ left: spot.left, top: spot.top }}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-label={`${index + 1} — ${p.stages[index]?.title ?? `Stage ${index + 1}`}`}
              >
                {index + 1}
              </button>
            ))}

            <span className="process__scene-tag" aria-hidden="true">
              model {mode} · {p.stages[active]?.number ?? "01"} / {String(p.stages.length).padStart(2, "0")}
            </span>
          </div>

          <ol className="process__stages">
            {p.stages.map((stage, index) => (
              <li key={stage.number}>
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
      {p.note && <p className="process__note">{p.note}</p>}
    </section>
  );
}

export function HomeProjects({ locale }: { locale: Locale }) {
  const pr = home[locale].projects;
  const trackRef = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.min(track.clientWidth * 0.7, 640);
    track.scrollBy({ left: amount * direction * (locale === "fa" ? -1 : 1), behavior: "smooth" });
  };

  return (
    <div className="realizations-pin">
      <section className="realizations" id="projects">
        <div className="realizations__head">
          <div>
            <p className="eyebrow">{pr.tag}</p>
            <h2 className="realizations__title">{pr.title}</h2>
          </div>
          <div className="realizations__tools">
            <Link href={locale === "fa" ? "/fa/projects" : "/projects"} className="realizations__all">
              {pr.all}
              <Arrow />
            </Link>
            <div className="realizations__arrows">
              <button type="button" aria-label="Previous" onClick={() => move(-1)}>
                <Chevron direction="left" />
              </button>
              <button type="button" aria-label="Next" onClick={() => move(1)}>
                <Chevron />
              </button>
            </div>
          </div>
        </div>

        <div className="realizations__progress" aria-hidden="true">
          <span />
        </div>

        <div className="realizations__track" ref={trackRef}>
          {pr.list.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className="project-card__top">
                <span className="project-card__num">{project.number}</span>
                <p className="project-card__tags-text">{project.tags}</p>
              </div>

              <Link
                href={`${locale === "fa" ? "/fa" : ""}/projects/${PROJECT_SLUGS.has(project.slug) ? project.slug : "tosee-va-omran"}`}
                className="project-card__media"
                aria-label={project.title}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 900px) 90vw, 34vw"
                  className="project-card__image"
                />
                <span className="project-card__cta">
                  {locale === "fa" ? "مشاهدهٔ پروژه" : "view project"}
                  <Arrow />
                </span>
              </Link>

              <div className="project-card__bottom">
                <h3>{project.title}</h3>
                <p>{project.meta}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="realizations__more">{pr.more}</p>
      </section>
    </div>
  );
}

export function HomeManagement({ locale }: { locale: Locale }) {
  const m = home[locale].management;
  return (
    <section className="management" id="management">
      <div className="management__content">
        <p className="eyebrow">{m.tag}</p>

        <Reveal className="management__quote">
          <span className="management__mark" aria-hidden="true" />
          <p>{m.quote}</p>
        </Reveal>

        {m.credentials && <p className="management__credentials">{m.credentials}</p>}

        <Reveal className="management__people" delay={120}>
          {m.people.map((person) => (
            <div key={person.name} className="person">
              <span className="person__icon">in</span>
              <span className="person__text">
                <span className="person__name">{person.name}</span>
                {person.role && <small>{person.role}</small>}
              </span>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="management__media">
        <Image
          src={m.image}
          alt={m.people.map((p) => p.name).join(" · ")}
          fill
          sizes="(max-width: 900px) 100vw, 48vw"
          className="management__image"
        />
        <span className="management__dot" aria-hidden="true" />
      </div>
    </section>
  );
}

export function HomeTestimonials({ locale }: { locale: Locale }) {
  const t = home[locale].testimonials;
  const [index, setIndex] = useState(0);
  const items = t.list;
  const total = items.length;

  useEffect(() => {
    const onTestimonial = (event: Event) => {
      const next = (event as CustomEvent<number>).detail;
      if (typeof next === "number") setIndex(next);
    };
    window.addEventListener("nb:testimonial", onTestimonial);
    return () => window.removeEventListener("nb:testimonial", onTestimonial);
  }, []);

  const goTo = (next: number) => {
    const normalised = (next + total) % total;
    setIndex(normalised);
    window.dispatchEvent(
      new CustomEvent("nb:testimonial-request", { detail: normalised }),
    );
  };

  const pad = (value: number) => String(value).padStart(2, "0");
  const counterText = `${pad((index % total) + 1)} / ${pad(total)}`;
  const counterLabel =
    locale === "fa"
      ? counterText.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])
      : counterText;

  return (
    <section className="testimonials" id="testimonials" data-count={total}>
      <div className="testimonials__head">
        <div>
          <p className="eyebrow">{t.tag}</p>
          <h2 className="testimonials__title">{t.title}</h2>
        </div>

        <div className="testimonials__tools">
          <span className="testimonials__counter" dir="ltr">
            {counterLabel}
          </span>
          <div className="testimonials__arrows">
            <button type="button" aria-label="Previous" onClick={() => goTo(index - 1)}>
              <Chevron direction="left" />
            </button>
            <button type="button" aria-label="Next" onClick={() => goTo(index + 1)}>
              <Chevron />
            </button>
          </div>
        </div>
      </div>

      <div className="testimonials-pin">
        <div className="testimonials__viewport">
          <div className="testimonials__stack">
            {items.map((item, itemIndex) => (
              <article
                className={`testimonial ${itemIndex === index ? "is-active" : ""}`}
                key={item.author}
                data-testimonial={itemIndex}
                aria-hidden={itemIndex !== index}
                style={{ "--i": itemIndex } as CSSProperties}
              >
                <div className="testimonial__body">
                  <span className="testimonial__mark" aria-hidden="true" />
                  <blockquote className="testimonial__quote">{item.quote}</blockquote>
                  <Link
                    className="testimonial__google"
                    href={locale === "fa" ? "/fa/contact" : "/contact"}
                  >
                    {t.letter}
                  </Link>

                  <div className="testimonial__meta">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="testimonial__pictogram" src="/media/icon-invisible.svg" alt="" />
                    <div>
                      <strong>{item.author}</strong>
                      <p>{item.services}</p>
                    </div>
                  </div>
                </div>

                <div className="testimonial__media">
                  <Image
                    src={item.image}
                    alt={item.author}
                    fill
                    sizes="(max-width: 900px) 100vw, 40vw"
                    className="testimonial__image"
                  />
                  {item.project && <span className="testimonial__project">{item.project}</span>}
                </div>
              </article>
            ))}
          </div>

          <div className="testimonials__scrollbar" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>

      <div className="testimonials__foot">
        <div className="testimonials__dots" role="tablist" aria-label="Testimonials">
          {items.map((item, dotIndex) => (
            <button
              key={item.author}
              type="button"
              role="tab"
              aria-selected={dotIndex === index}
              aria-label={item.author}
              className={dotIndex === index ? "is-active" : ""}
              onClick={() => goTo(dotIndex)}
            />
          ))}
        </div>

        <div className="testimonials__join">
          <p>{t.join}</p>
          <Link href={locale === "fa" ? "/fa/contact" : "/contact"} className="pill-btn pill-btn--dark">
            <span>{t.cta}</span>
            <Arrow className="pill-btn__arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

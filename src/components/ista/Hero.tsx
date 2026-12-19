"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { home } from "@/data/ista";
import { heroWordmarks } from "@/data/ista/wordmark";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ASSETS = {
  sky: "/media/find/sky.webp",
  house: "/media/find/house.webp",
  cloud: "/media/find/cloud.webp",
  smoke: "/media/find/smoke.webp",
};

/** SVG data-URI used as a CSS mask: the building render shows through the letters. */
function buildMaskUrl(viewBox: string, dy: number, paths: string[]) {
  const glyphs = paths.map((d) => `<path d="${d}"/>`).join("");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">` +
    `<g transform="translate(0 ${dy})" fill="#000">${glyphs}</g></svg>`;
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}

export default function Hero({ locale }: { locale: "en" | "fa" }) {
  const h = home[locale].hero;
  const wordmark = heroWordmarks[locale];

  const rootRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const houseRef = useRef<HTMLDivElement>(null);
  const houseImgRef = useRef<HTMLImageElement>(null);
  const compositeRef = useRef<HTMLDivElement>(null);
  const compositeHouseRef = useRef<HTMLDivElement>(null);
  const compositeImgRef = useRef<HTMLImageElement>(null);
  const cloudLRef = useRef<HTMLDivElement>(null);
  const cloudRRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const smokeImgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  const maskUrl = useMemo(
    () => buildMaskUrl(wordmark.viewBox, wordmark.dy, [...wordmark.top, ...wordmark.bottom]),
    [wordmark],
  );

  const headline = `${h.titleTop.gradient} ${h.titleTop.rest}`.trim();
  const words = headline.split(/\s+/);
  const cta = h.cta ?? {
    label: locale === "fa" ? "مشاهدهٔ پروژه‌ها" : "Explore projects",
    href: locale === "fa" ? "/fa/projects" : "/projects",
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(root, { autoAlpha: 1 });
      return;
    }

    let played = false;
    let fallback: number | undefined;
    let entry: gsap.core.Timeline | null = null;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const back = backRef.current;
      const house = houseRef.current;
      const houseImg = houseImgRef.current;
      const composite = compositeRef.current;
      const compositeHouse = compositeHouseRef.current;
      const compositeImg = compositeImgRef.current;
      const cloudL = cloudLRef.current;
      const cloudR = cloudRRef.current;
      const logo = logoRef.current;
      const smoke = smokeRef.current;
      const smokeImg = smokeImgRef.current;
      const content = contentRef.current;
      const eyebrow = eyebrowRef.current;
      const sub = subRef.current;
      const actions = actionsRef.current;
      const titleWords = Array.from(root.querySelectorAll<HTMLElement>(".stage-hero__word-inner"));
      const paths = logo ? Array.from(logo.querySelectorAll<SVGPathElement>("path")) : [];

      /* ----------------------------------------------------------
         Initial state (before the intro curtain lifts)
      ---------------------------------------------------------- */
      gsap.set(composite, { opacity: 0 });
      gsap.set(logo, { opacity: 0 });
      gsap.set(smoke, { yPercent: 70 });

      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      /* ----------------------------------------------------------
         Scroll choreography (scrubbed over the 500svh runway)
         0.0 → 0.2  headline & CTA sink and fade out
         0.0 → 1.0  building rises, clouds drift apart, fog rolls in
         0.1 → 0.4  outlined wordmark draws itself
         0.3 → 0.4  building dissolves into the wordmark mask
      ---------------------------------------------------------- */
      const scrollTl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 0.1,
          invalidateOnRefresh: true,
        },
      });

      scrollTl
        .to([house, compositeHouse], { yPercent: -40, scale: 1.3, duration: 1 }, 0)
        .to(smoke, { yPercent: 0, duration: 1 }, 0)
        .to(cloudL, { xPercent: -15, duration: 1 }, 0)
        .to(cloudR, { xPercent: 15, duration: 1 }, 0)
        .to(content, { yPercent: 20, scale: 0.9, duration: 1 }, 0)
        .to(content, { opacity: 0, duration: 0.2 }, 0)
        .to(logo, { opacity: 1, duration: 0.01 }, 0.1)
        .to(paths, { strokeDashoffset: 0, duration: 0.3 }, 0.1)
        .to(logo, { opacity: 0, duration: 0.2 }, 0.28)
        .to(composite, { opacity: 1, duration: 0.1 }, 0.3)
        .to(house, { opacity: 0, duration: 0.1 }, 0.3);

      /* ----------------------------------------------------------
         Opening reveal, played once the site's intro curtain is done
      ---------------------------------------------------------- */
      entry = gsap.timeline({ paused: true });
      entry
        .fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, 0)
        .fromTo(
          titleWords,
          { yPercent: 115 },
          { yPercent: 0, duration: 1.5, stagger: 0.09, ease: "expo.out" },
          0.04,
        )
        .fromTo(
          [eyebrow, sub, actions],
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, stagger: 0.09, ease: "expo.out" },
          0.38,
        )
        .fromTo(back, { scale: 1.08 }, { scale: 1, duration: 4.5, ease: "expo.out" }, 0)
        .fromTo(cloudL, { yPercent: 32 }, { yPercent: 0, duration: 2.8, ease: "expo.out" }, 0)
        .fromTo(cloudR, { yPercent: 46 }, { yPercent: 0, duration: 3.4, ease: "expo.out" }, 0.08)
        .fromTo(
          [houseImg, compositeImg],
          { opacity: 0, yPercent: 10 },
          { opacity: 1, yPercent: 0, duration: 2.6, ease: "expo.out" },
          0.16,
        )
        .fromTo(smokeImg, { yPercent: 100 }, { yPercent: 0, duration: 3.2, ease: "expo.out" }, 0.1);

      const play = () => {
        if (played) return;
        played = true;
        entry?.play();
      };

      const onIntroDone = () => play();
      const introActive = document.documentElement.classList.contains("nb-intro-active");

      if (window.__nbIntroDone || !introActive) {
        fallback = window.setTimeout(play, 160);
      } else {
        window.addEventListener("nb:intro-done", onIntroDone, { once: true });
        /* Safety net if the curtain was skipped or never dispatched its event. */
        fallback = window.setTimeout(play, 3200);
      }

      cleanups.push(() => {
        window.removeEventListener("nb:intro-done", onIntroDone);
        if (fallback) window.clearTimeout(fallback);
      });
    }, rootRef);

    const refresh = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    cleanups.push(() => window.cancelAnimationFrame(refresh));

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [locale]);

  return (
    <section
      className="stage-hero"
      id="top"
      ref={rootRef}
      style={{ visibility: "hidden" }}
      data-locale={locale}
    >
      <div className="stage-hero__sticky">
        <div className="stage-hero__bg" aria-hidden="true">
          <div className="stage-hero__back" ref={backRef}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.sky} alt="" width={1920} height={1306} decoding="async" />
          </div>

          <div className="stage-hero__house" ref={houseRef}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={houseImgRef}
              src={ASSETS.house}
              alt=""
              width={1920}
              height={1708}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable={false}
            />
          </div>

          <div
            className="stage-hero__composite"
            ref={compositeRef}
            style={{ WebkitMaskImage: maskUrl, maskImage: maskUrl }}
          >
            <div className="stage-hero__house" ref={compositeHouseRef}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={compositeImgRef}
                src={ASSETS.house}
                alt=""
                width={1920}
                height={1708}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>
          </div>

          <div className="stage-hero__clouds">
            <div className="stage-hero__cloud stage-hero__cloud--left" ref={cloudLRef}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ASSETS.cloud} alt="" width={1920} height={815} decoding="async" />
            </div>
            <div className="stage-hero__cloud stage-hero__cloud--right" ref={cloudRRef}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ASSETS.cloud} alt="" width={1920} height={815} decoding="async" />
            </div>
          </div>

          <div className="stage-hero__logo" ref={logoRef}>
            <svg viewBox={wordmark.viewBox} aria-hidden="true" focusable="false">
              <g transform={`translate(0 ${wordmark.dy})`}>
                {wordmark.top.map((d, index) => (
                  <path key={`top-${index}`} d={d} />
                ))}
                {wordmark.bottom.map((d, index) => (
                  <path key={`bottom-${index}`} d={d} />
                ))}
              </g>
            </svg>
          </div>

          <div className="stage-hero__smoke stage-hero__smoke--top" ref={smokeRef}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={smokeImgRef}
              src={ASSETS.smoke}
              alt=""
              width={1920}
              height={620}
              decoding="async"
            />
          </div>
        </div>

        <div className="stage-hero__content" ref={contentRef}>
          <div className="stage-hero__inner">
            <p className="stage-hero__eyebrow" ref={eyebrowRef}>
              {h.label}
            </p>

            <h1 className="stage-hero__title">
              {words.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span className="stage-hero__word">
                    <span className="stage-hero__word-inner">{word}</span>
                  </span>
                  {index < words.length - 1 ? " " : null}
                </span>
              ))}
            </h1>

            <p className="stage-hero__sub" ref={subRef}>
              {h.titleSecond}
            </p>

            <div className="stage-hero__actions" ref={actionsRef}>
              <Link href={cta.href} className="stage-hero__cta">
                <span>{cta.label}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="stage-hero__overlap" aria-hidden="true">
        <div className="stage-hero__smoke stage-hero__smoke--overlap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ASSETS.smoke} alt="" width={1920} height={620} decoding="async" />
        </div>
        <div className="stage-hero__overlay" />
      </div>
    </section>
  );
}

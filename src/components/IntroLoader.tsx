"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

declare global {
  interface Window {
    __nbIntroDone?: boolean;
    __nbLenis?: {
      scrollTo: (
        target: number | string | HTMLElement,
        options?: Record<string, unknown>,
      ) => void;
    };
  }
}

/**
 * The opening curtain from novobudowa.pl: four full-height stripes wipe the
 * page away while the wordmark rides up through a mask. It only runs on a full
 * page load, never on client-side route changes.
 */
export default function IntroLoader({ locale = "en" }: { locale?: "en" | "fa" }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    document.documentElement.classList.add("nb-intro-active");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    window.__nbLenis?.scrollTo(0, { immediate: true });
    let finished = false;
    let tl: gsap.core.Timeline | null = null;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.__nbIntroDone = true;
      document.documentElement.classList.remove("nb-intro-active");
      window.dispatchEvent(new CustomEvent("nb:intro-done"));
      setHidden(true);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      finish();
      return () => {
        document.documentElement.classList.remove("nb-intro-active");
      };
    }

    const stripes = Array.from(
      root.querySelectorAll<HTMLElement>(".intro-loader__stripe"),
    );
    const mark = root.querySelector<HTMLElement>(".intro-loader__mark-inner");
    const line = root.querySelector<HTMLElement>(".intro-loader__line");
    const meta = root.querySelector<HTMLElement>(".intro-loader__meta");

    gsap.set(root, { autoAlpha: 1 });
    gsap.set(stripes, { scaleY: 1, transformOrigin: "top center" });
    gsap.set([mark, meta], { opacity: 0 });

    tl = gsap.timeline({
      defaults: { ease: "power4.inOut" },
      onComplete: finish,
    });

    tl.to(mark, { opacity: 1, duration: 0.3, ease: "power2.out" }, 0.08)
      .fromTo(
        mark,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.9, ease: "power4.out" },
        0.08,
      )
      .fromTo(
        line,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
        0.2,
      )
      .to(meta, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.55)
      .to(meta, { opacity: 0, duration: 0.25, ease: "power2.in" }, 1.2)
      .to(mark, { yPercent: -115, duration: 0.55, ease: "power4.in" }, 1.28)
      .to(line, { scaleX: 0, duration: 0.4, ease: "power2.in" }, 1.35)
      .to(
        stripes,
        {
          scaleY: 0,
          transformOrigin: "bottom center",
          duration: 0.85,
          stagger: { each: 0.075, from: "start" },
          ease: "power4.inOut",
        },
        1.42,
      );

    /* A click / key press fast-forwards the curtain instead of trapping the user. */
    const skip = () => {
      if (!tl || finished) return;
      tl.timeScale(3.2);
    };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      tl?.kill();
      document.documentElement.classList.remove("nb-intro-active");
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      className="intro-loader"
      aria-hidden="true"
      data-locale={locale}
    >
      <div className="intro-loader__stripes">
        <span className="intro-loader__stripe" />
        <span className="intro-loader__stripe" />
        <span className="intro-loader__stripe" />
        <span className="intro-loader__stripe" />
      </div>

      <div className="intro-loader__mark">
        <span className="intro-loader__mark-mask">
          <span className="intro-loader__mark-inner">
            {locale === "fa" ? "ایستا" : "ISTA"}
          </span>
        </span>
        <span className="intro-loader__line" />
        <span className="intro-loader__sub">
          {locale === "fa" ? "مهندسی یکپارچه" : "integrated engineering"}
        </span>
      </div>

      <div className="intro-loader__meta">
        <span>{locale === "fa" ? "در حال آماده‌سازی فضا" : "preparing the space"}</span>
        <span>2026</span>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const notify = (name: string, detail: number) => {
  window.dispatchEvent(new CustomEvent(name, { detail }));
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cleanups: Array<() => void> = [];
    const header = document.querySelector<HTMLElement>(".site-header");
    header?.classList.remove("is-hidden");

    const mm = gsap.matchMedia();
    let disposed = false;

    const ctx = gsap.context(() => {
      const $ = <T extends HTMLElement>(selector: string) =>
        document.querySelector<T>(selector);
      const $$ = <T extends HTMLElement>(selector: string) =>
        Array.from(document.querySelectorAll<T>(selector));
      const inReveal = (el: Element) => Boolean(el.closest(".reveal"));

      /* ----------------------------------------------------------
         Header: hide on down-scroll, compress the wordmark, show on up
      ---------------------------------------------------------- */
      if (header) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const y = self.scroll();
            header.classList.toggle("is-compact", y > 140);

            if (y > 260 && self.direction === 1) {
              header.classList.add("is-hidden");
            } else if (self.direction === -1 || y < 120) {
              header.classList.remove("is-hidden");
            }
          },
        });
      }

      /* ----------------------------------------------------------
         Reading progress
      ---------------------------------------------------------- */
      const progressBar = $(".scroll-progress span");
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.25 },
          },
        );
      }

      /* ----------------------------------------------------------
         Hero: opening reveal + scroll parallax
      ---------------------------------------------------------- */
      const hero = $(".hero");
      if (hero) {
        const titleLines = Array.from(
          hero.querySelectorAll<HTMLElement>(".hero__title-line"),
        );
        const leftItems = Array.from(
          hero.querySelectorAll<HTMLElement>(".hero__left > *"),
        );
        const dot = hero.querySelector<HTMLElement>(".hero__dot");
        const lead = hero.querySelector<HTMLElement>(".hero__lead");
        const reasons = Array.from(
          hero.querySelectorAll<HTMLElement>(".hero__reasons li"),
        );
        const scrollHint = hero.querySelector<HTMLElement>(".hero__scroll");
        const band = hero.querySelector<HTMLElement>(".hero__band");
        const caption = hero.querySelector<HTMLElement>(".hero__band-caption");
        const copy = hero.querySelector<HTMLElement>(".hero__copy");
        const left = hero.querySelector<HTMLElement>(".hero__left");

        gsap.set(titleLines, {
          yPercent: 112,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
        });
        gsap.set(dot, { scale: 0, opacity: 0 });
        gsap.set(leftItems, { y: 20, opacity: 0 });
        gsap.set(lead, { y: 18, opacity: 0 });
        gsap.set(reasons, { y: 12, opacity: 0 });
        gsap.set(scrollHint, { y: 12, opacity: 0 });
        gsap.set(band, { clipPath: "inset(0 50% 0 50%)", opacity: 0.75 });
        gsap.set(caption, { y: 10, opacity: 0 });

        let played = false;
        const playHero = () => {
          if (played || disposed || !hero.isConnected) return;
          played = true;

          const tl = gsap.timeline({
            defaults: { ease: "power4.out" },
          });

          tl.to(
            titleLines,
            {
              yPercent: 0,
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              duration: 1.15,
              stagger: 0.12,
            },
            0.08,
          )
            .to(
              dot,
              {
                scale: 1,
                opacity: 1,
                duration: 0.75,
                ease: "back.out(2.2)",
              },
              0.35,
            )
            .to(
              leftItems,
              { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 },
              0.28,
            )
            .to(lead, { y: 0, opacity: 1, duration: 0.85 }, 0.45)
            .to(
              reasons,
              { y: 0, opacity: 1, duration: 0.65, stagger: 0.055 },
              0.68,
            )
            .to(scrollHint, { y: 0, opacity: 1, duration: 0.65 }, 0.82)
            .to(
              band,
              {
                clipPath: "inset(0 0% 0 0%)",
                opacity: 1,
                duration: 1.4,
                ease: "power4.inOut",
              },
              0.38,
            )
            .to(caption, { y: 0, opacity: 1, duration: 0.7 }, 1.15);
        };

        if (window.__nbIntroDone) {
          playHero();
        } else {
          const onIntro = () => playHero();
          window.addEventListener("nb:intro-done", onIntro, { once: true });
          cleanups.push(() =>
            window.removeEventListener("nb:intro-done", onIntro),
          );

          /* Safety net in case the loader was skipped by a fast reload. */
          const fallback = window.setTimeout(playHero, 2600);
          cleanups.push(() => window.clearTimeout(fallback));
        }

        if (copy) {
          gsap.to(copy, {
            yPercent: -15,
            opacity: 0.22,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (band) {
          gsap.to(band, {
            yPercent: -18,
            scale: 1.055,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (left) {
          gsap.to(left, {
            y: -28,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "35% top",
              scrub: true,
            },
          });
        }
      }

      /* ----------------------------------------------------------
         Inner page hero (about / projects / services / contact …)
      ---------------------------------------------------------- */
      const innerHeroes = [
        ".ip-hero__word",
        ".ap-hero__word",
        ".pc-hero__title",
        ".page-hero__title",
        ".sv-index__title",
        ".pj-title",
        ".tl-stack__label",
      ];

      innerHeroes.forEach((selector) => {
        $$(selector).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 24, opacity: 0, clipPath: "inset(0 0 100% 0)" },
            {
              yPercent: 0,
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              duration: 1.1,
              ease: "power4.out",
              delay: 0.08,
            },
          );
        });
      });

      [
        ".ip-hero__caption",
        ".ip-hero__eyebrow",
        ".ap-hero__caption",
        ".pc-hero__row",
        ".pc-hero__meta",
      ].forEach((selector) => {
        $$(selector).forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.3,
              ease: "power3.out",
            },
          );
        });
      });

      /* ----------------------------------------------------------
         Masked headline reveals throughout the site
      ---------------------------------------------------------- */
      const splitHeadlines = [
        ".about__title",
        ".architect__title",
        ".architect__sub",
      ];

      splitHeadlines.forEach((selector) => {
        $$(selector).forEach((heading) => {
          if (inReveal(heading)) return;
          const children = Array.from(heading.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement,
          );
          const targets = children.length > 1 ? children : [heading];

          gsap.fromTo(
            targets,
            {
              yPercent: 110,
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
            },
            {
              yPercent: 0,
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              duration: 1.05,
              stagger: 0.08,
              ease: "power4.out",
              scrollTrigger: {
                trigger: heading,
                start: "top 87%",
                once: true,
              },
            },
          );
        });
      });

      const singleHeadlines = [
        ".solutions__title",
        ".process__title",
        ".realizations__title",
        ".testimonials__title",
        ".management__quote p",
        ".solutions__lead",
        ".process__description",
        ".realizations__more",
        ".ft__cta-title",
        ".ft__cta-text",
        ".ip-intro__title",
        ".pj-lead__text",
      ];

      singleHeadlines.forEach((selector) => {
        $$(selector).forEach((el) => {
          if (inReveal(el)) return;

          gsap.fromTo(
            el,
            { y: 34, opacity: 0, clipPath: "inset(0 0 100% 0)" },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              duration: 1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: el,
                start: "top 89%",
                once: true,
              },
            },
          );
        });
      });

      /* Eyebrows / tags quietly slide in from the edge. */
      $$(".eyebrow, .micro-label").forEach((el) => {
        if (inReveal(el) || el.closest(".hero, .ip-hero, .ap-hero, .pc-hero")) {
          return;
        }
        gsap.fromTo(
          el,
          { x: -14, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 93%", once: true },
          },
        );
      });

      $$(
        ".about__caption, .about__stats, .architect__description, .management__credentials",
      ).forEach((el) => {
        if (inReveal(el)) return;
        gsap.fromTo(
          el,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 91%", once: true },
          },
        );
      });

      /* ----------------------------------------------------------
         Image parallax
      ---------------------------------------------------------- */
      const parallaxPairs: Array<[string, string, number, number]> = [
        [".about__image", ".about__media", -3.5, 3.5],
        [".management__image", ".management__media", -4.5, 4.5],
        [".ip-hero__image", ".ip-hero__band", -4, 4],
        [".ap-hero__image", ".ap-hero__media", -3, 3],
        [".pc-hero__image", ".pc-hero", -4, 4],
        [".ip-media__image", ".ip-media__item", -3, 3],
        [".architect__art--empty", ".architect", -3, 5],
      ];

      parallaxPairs.forEach(([imageSelector, parentSelector, from, to]) => {
        const image = $(imageSelector);
        const parent = $(parentSelector);
        if (!image || !parent) return;

        gsap.fromTo(
          image,
          { yPercent: from, scale: 1.07 },
          {
            yPercent: to,
            scale: 1.07,
            ease: "none",
            scrollTrigger: {
              trigger: parent,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          },
        );
      });

      /* ----------------------------------------------------------
         About: rules draw, side content gently floats
      ---------------------------------------------------------- */
      $$(".value__line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: line, start: "top 91%", once: true },
          },
        );
      });

      $$(".value").forEach((value, index) => {
        if (inReveal(value)) return;
        gsap.fromTo(
          value,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: index * 0.035,
            ease: "power2.out",
            scrollTrigger: { trigger: value, start: "top 92%", once: true },
          },
        );
      });

      /* ----------------------------------------------------------
         Marquee: constant drift + scroll-velocity acceleration
      ---------------------------------------------------------- */
      const marqueeTrack = $(".marquee__track");
      if (marqueeTrack) {
        const marquee = gsap.to(marqueeTrack, {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        });

        ScrollTrigger.create({
          trigger: ".marquee",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const velocity = clamp(self.getVelocity() / 900, -4, 4);
            marquee.timeScale(clamp(1 + velocity, 0.25, 4.5));
          },
        });

        gsap.fromTo(
          marqueeTrack,
          { x: 40 },
          {
            x: -40,
            ease: "none",
            scrollTrigger: {
              trigger: ".marquee",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      /* ----------------------------------------------------------
         Solutions: rows, pictogram and live content swap
      ---------------------------------------------------------- */
      const solutionRows = $$(".solutions .sol");
      if (solutionRows.length) {
        gsap.set(solutionRows, { y: 26, opacity: 0 });
        ScrollTrigger.batch(solutionRows, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.065,
              ease: "power2.out",
            }),
        });
      }

      const solutionIcon = $(".solutions__head-icon img");
      if (solutionIcon) {
        gsap.to(solutionIcon, {
          rotate: 16,
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".solutions__head",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      const solutionCopy = $(".solutions__aside-copy");
      const solutionActive = $(".solutions__active");
      if (solutionCopy) {
        const swap = () => {
          const image = solutionActive?.querySelector("img");
          if (image) {
            gsap.fromTo(
              image,
              { rotate: -24, scale: 0.72, opacity: 0 },
              {
                rotate: 0,
                scale: 1,
                opacity: 1,
                duration: 0.55,
                ease: "back.out(1.7)",
              },
            );
          }

          gsap.fromTo(
            solutionCopy.children,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.05,
              ease: "power2.out",
            },
          );
        };

        const observer = new MutationObserver(swap);
        observer.observe(solutionCopy, { childList: true, subtree: true });
        cleanups.push(() => observer.disconnect());
      }

      /* ----------------------------------------------------------
         Architect: drawing board, ruler and corner marks
      ---------------------------------------------------------- */
      const ruler = $(".architect__ruler");
      if (ruler) {
        gsap.fromTo(
          ruler,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power4.inOut",
            scrollTrigger: { trigger: ruler, start: "top 88%", once: true },
          },
        );
      }

      $$(".architect__corner").forEach((corner, index) => {
        gsap.fromTo(
          corner,
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".architect",
              start: "top 72%",
              once: true,
            },
          },
        );
      });

      /* ----------------------------------------------------------
         Process: pinned stage sequence
      ---------------------------------------------------------- */
      const processPin = $(".process__pin");
      const processVisual = $(".process__visual");
      const stageButtons = $$(".process .stage");

      if (processPin && processVisual) {
        gsap.fromTo(
          ".process__house",
          { scale: 0.93, y: 34, opacity: 0.45 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: processPin,
              start: "top bottom",
              end: "top 14%",
              scrub: true,
            },
          },
        );

        mm.add("(min-width: 980px)", () => {
          if (!stageButtons.length) return;

          let lastStage = -1;
          ScrollTrigger.create({
            trigger: processPin,
            start: "top 14%",
            end: () =>
              `+=${Math.max(
                1,
                processPin.offsetHeight - processVisual.offsetHeight,
              )}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(
                stageButtons.length - 1,
                Math.floor(self.progress * stageButtons.length),
              );
              if (index !== lastStage) {
                lastStage = index;
                notify("nb:stage", index);
              }
            },
          });
        });
      }

      gsap.fromTo(
        ".process .stage",
        { x: 24, opacity: 0 },
        {
          x: 0,
          opacity: 0.45,
          duration: 0.7,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".process__stages",
            start: "top 88%",
            once: true,
          },
          onComplete: () => gsap.set(".process .stage", { clearProps: "opacity" }),
        },
      );

      /* ----------------------------------------------------------
         Realizations: pinned horizontal travel + rising cards
      ---------------------------------------------------------- */
      const realizationsPin = $(".realizations-pin");
      const realizationsSection = $(".realizations");
      const projectTrack = $(".realizations__track");
      const projectCards = $$(".project-card");
      const projectProgress = $(".realizations__progress span");

      if (projectCards.length) {
        gsap.fromTo(
          projectCards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".realizations__head",
              start: "top 82%",
              once: true,
            },
          },
        );

        $$(".project-card__image").forEach((image) => {
          gsap.fromTo(
            image,
            { clipPath: "inset(100% 0 0 0)", scale: 1.1 },
            {
              clipPath: "inset(0% 0 0 0)",
              scale: 1.02,
              duration: 1.1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: image.parentElement,
                start: "top 88%",
                once: true,
              },
            },
          );
        });
      }

      if (realizationsPin && realizationsSection && projectTrack) {
        mm.add("(min-width: 980px)", () => {
          const measure = () => {
            const distance = Math.max(
              0,
              projectTrack.scrollWidth - projectTrack.clientWidth,
            );
            realizationsPin.style.height = `${
              window.innerHeight + distance + Math.max(90, window.innerHeight * 0.1)
            }px`;
          };

          measure();
          ScrollTrigger.addEventListener("refreshInit", measure);

          let lastProgress = -1;
          const trigger = ScrollTrigger.create({
            trigger: realizationsPin,
            start: "top top",
            end: "bottom bottom",
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const distance = Math.max(
                0,
                projectTrack.scrollWidth - projectTrack.clientWidth,
              );
              projectTrack.scrollLeft = self.progress * distance;

              if (projectProgress) {
                gsap.set(projectProgress, { scaleX: self.progress });
              }

              const rounded = Math.round(self.progress * 100);
              if (rounded !== lastProgress) {
                lastProgress = rounded;
              }
            },
          });

          return () => {
            trigger.kill();
            ScrollTrigger.removeEventListener("refreshInit", measure);
            realizationsPin.style.height = "";
          };
        });
      }

      /* ----------------------------------------------------------
         Management: pinned portrait with slow counter-parallax
      ---------------------------------------------------------- */
      if (header) {
        const management = $(".management");
        if (management) {
          gsap.fromTo(
            ".management__quote p, .management__people .person",
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: {
                trigger: management,
                start: "top 72%",
                once: true,
              },
            },
          );
        }
      }

      /* ----------------------------------------------------------
         Testimonials: the stacked-card pin
      ---------------------------------------------------------- */
      const testimonialPin = $(".testimonials-pin");
      const cards = $$(".testimonial");

      if (testimonialPin && cards.length === 1) {
        gsap.fromTo(
          cards[0],
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: testimonialPin,
              start: "top 82%",
              once: true,
            },
          },
        );

        const image = cards[0].querySelector<HTMLElement>(".testimonial__image");
        const media = cards[0].querySelector<HTMLElement>(".testimonial__media");
        if (image && media) {
          gsap.fromTo(
            image,
            { yPercent: -3, scale: 1.07 },
            {
              yPercent: 3,
              scale: 1.07,
              ease: "none",
              scrollTrigger: {
                trigger: media,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.55,
              },
            },
          );
        }
      }

      // The testimonials carousel is state driven (arrows / dots), so no
      // scroll pinning is needed here.

      /* ----------------------------------------------------------
         Footer
      ---------------------------------------------------------- */
      const footer = $(".ft");
      if (footer) {
        gsap.fromTo(
          ".ft__tagline",
          { y: 38, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 78%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          ".ft__col, .ft__services, .ft__cta, .ft__legal",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 68%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          ".ft__gradient",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".ft__gradient",
              start: "top 94%",
              once: true,
            },
          },
        );
      }

      /* ----------------------------------------------------------
         Menu panel
      ---------------------------------------------------------- */
      const onMenu = (event: Event) => {
        const open = (event as CustomEvent<boolean>).detail;
        const links = $$(".menu-panel__link");
        const aside = $$(".menu-panel__aside li");
        const preview = $(".menu-panel__preview img");

        if (open) {
          if (links.length) {
            gsap.fromTo(
              links,
              { yPercent: 105, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.06,
                delay: 0.18,
                ease: "power4.out",
              },
            );
          }

          if (aside.length) {
            gsap.fromTo(
              aside,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.04,
                delay: 0.32,
                ease: "power2.out",
              },
            );
          }

          if (preview) {
            gsap.fromTo(
              preview,
              { scale: 1.12, opacity: 0.7 },
              {
                scale: 1,
                opacity: 1,
                duration: 1.1,
                delay: 0.2,
                ease: "power3.out",
              },
            );
          }
        }
      };
      window.addEventListener("nb:menu", onMenu);
      cleanups.push(() => window.removeEventListener("nb:menu", onMenu));

      /* ----------------------------------------------------------
         Inner-page content batches
      ---------------------------------------------------------- */
      [".ip-row", ".pj-card", ".ap-person", ".sv-dept", ".tl-stack__row"].forEach(
        (selector) => {
          const rows = $$(selector);
          if (!rows.length) return;
          gsap.set(rows, { y: 28, opacity: 0 });
          ScrollTrigger.batch(rows, {
            start: "top 93%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.06,
                ease: "power2.out",
              }),
          });
        },
      );

      /* ----------------------------------------------------------
         Cursor state for large media
      ---------------------------------------------------------- */
      const cursor = $(".cursor-dot");
      if (cursor) {
        $$(
          ".project-card__media, .testimonial__media, .about__media, .management__media",
        ).forEach((media) => {
          const enter = () => cursor.classList.add("is-media");
          const leave = () => cursor.classList.remove("is-media");
          media.addEventListener("pointerenter", enter);
          media.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            media.removeEventListener("pointerenter", enter);
            media.removeEventListener("pointerleave", leave);
          });
        });
      }

      /* ----------------------------------------------------------
         Recalculate pin heights once fonts and images settle
      ---------------------------------------------------------- */
      const refresh = () => {
        if (!disposed) ScrollTrigger.refresh();
      };
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh).catch(() => undefined);
      requestAnimationFrame(refresh);
      cleanups.push(() => window.removeEventListener("load", refresh));
    });

    return () => {
      disposed = true;
      cleanups.forEach((cleanup) => cleanup());
      mm.revert();
      ctx.revert();
      header?.classList.remove("is-hidden", "is-compact");
    };
  }, [pathname]);

  return null;
}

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

export default function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const header = document.querySelector<HTMLElement>(".site-header");
    header?.classList.remove("is-hidden");

    window.scrollTo(0, 0);

    const mm = gsap.matchMedia();
    let disposed = false;

    const ctx = gsap.context(() => {
      /* ----------------------------------------------------------
         Hero entrance + parallax
      ---------------------------------------------------------- */
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
          ".hero__title-line",
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.15,
            stagger: 0.14,
          },
          0.15,
        )
          .fromTo(
            ".hero__dot",
            { scale: 0 },
            { scale: 1, duration: 0.7, ease: "back.out(2)" },
            0.55,
          )
          .fromTo(
            ".hero__left > *",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
            0.4,
          )
          .fromTo(
            ".hero__band",
            { clipPath: "inset(0 48% 0 48%)" },
            {
              clipPath: "inset(0 0% 0 0%)",
              duration: 1.4,
              ease: "power4.inOut",
            },
            0.55,
          );

        gsap.to(".hero__copy", {
          yPercent: -16,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero__band", {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero__left", {
          opacity: 0,
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "35% top",
            scrub: true,
          },
        });
      }

      /* ----------------------------------------------------------
         Inner page hero entrance
      ---------------------------------------------------------- */
      if (document.querySelector(".page-hero")) {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(
          ".page-hero__title",
          { yPercent: 35, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            yPercent: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
          },
          0.1,
        )
          .fromTo(
            ".page-hero__description",
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            0.35,
          )
          .fromTo(
            ".page-hero__band",
            { clipPath: "inset(0 48% 0 48%)" },
            {
              clipPath: "inset(0 0% 0 0%)",
              duration: 1.3,
              ease: "power4.inOut",
            },
            0.3,
          );
      }

      /* ----------------------------------------------------------
         Headings / labels
      ---------------------------------------------------------- */
      const headings = gsap.utils.toArray<HTMLElement>(
        ".solutions__title, .process__title, .realizations__title, .testimonials__title, .cta-band__title, .section-head__title, .h2",
      );

      headings.forEach((el) => {
        if (el.closest(".reveal")) return;
        gsap.fromTo(
          el,
          {
            y: 50,
            opacity: 0,
            clipPath: "inset(0 0 100% 0)",
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".eyebrow").forEach((el) => {
        if (
          el.closest(".page-hero") ||
          el.closest(".hero") ||
          el.closest(".reveal")
        ) {
          return;
        }
        gsap.fromTo(
          el,
          { opacity: 0, x: -18 },
          {
            opacity: 0.72,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      /* ----------------------------------------------------------
         Image parallax
      ---------------------------------------------------------- */
      gsap.utils
        .toArray<HTMLElement>(
          ".about__image, .management__image, .testimonial__image, .page-hero__gradient",
        )
        .forEach((el) => {
          const parent = el.parentElement;
          if (!parent) return;
          gsap.fromTo(
            el,
            { yPercent: -4, scale: 1.06 },
            {
              yPercent: 4,
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: parent,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });

      /* ----------------------------------------------------------
         Marquee — continuous + scroll-reactive
      ---------------------------------------------------------- */
      const marqueeTrack =
        document.querySelector<HTMLElement>(".marquee__track");
      if (marqueeTrack) {
        gsap.to(marqueeTrack, {
          xPercent: -50,
          duration: 24,
          ease: "none",
          repeat: -1,
        });
        gsap.fromTo(
          marqueeTrack,
          { x: 70 },
          {
            x: -70,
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
         Solutions rows
      ---------------------------------------------------------- */
      gsap.utils.toArray<HTMLElement>(".sol").forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 94%",
              once: true,
            },
          },
        );
      });

      /* ----------------------------------------------------------
         Footer
      ---------------------------------------------------------- */
      const footer = document.querySelector<HTMLElement>(".footer");
      if (footer) {
        gsap.fromTo(
          ".footer__tagline span",
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 72%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          ".footer__gradient",
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".footer__gradient",
              start: "top 94%",
              once: true,
            },
          },
        );
      }

      /* ----------------------------------------------------------
         Header hide / show
      ---------------------------------------------------------- */
      if (header) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const y = self.scroll();
            if (y > 260 && self.direction === 1) {
              header.classList.add("is-hidden");
            } else if (self.direction === -1 || y < 120) {
              header.classList.remove("is-hidden");
            }
          },
        });
      }

      /* ----------------------------------------------------------
         Top progress bar
      ---------------------------------------------------------- */
      const progressBar = document.querySelector<HTMLElement>(
        ".scroll-progress span",
      );
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
          },
        );
      }

      /* ----------------------------------------------------------
         Desktop-only pinned sequences
      ---------------------------------------------------------- */
      mm.add("(min-width: 980px)", () => {
        /* Process: pin the visual and step through the six stages. */
        const processVisual =
          document.querySelector<HTMLElement>(".process__visual");
        const processTrack = processVisual?.parentElement;
        const stages = gsap.utils.toArray<HTMLElement>(".stage");

        if (processVisual && processTrack && stages.length) {
          let lastStage = -1;

          ScrollTrigger.create({
            trigger: processTrack,
            start: "top 14%",
            end: () =>
              `+=${Math.max(
                1,
                processTrack.offsetHeight - processVisual.offsetHeight,
              )}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(
                stages.length - 1,
                Math.floor(self.progress * stages.length),
              );
              if (index !== lastStage) {
                lastStage = index;
                notify("nb:stage", index);
              }
            },
          });

          gsap.fromTo(
            ".process__house",
            { scale: 0.94, y: 30, opacity: 0.6 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: processTrack,
                start: "top bottom",
                end: "top 14%",
                scrub: true,
              },
            },
          );
        }

        /* Realisations: pin and drive the carousel horizontally. */
        const realizations =
          document.querySelector<HTMLElement>(".realizations");
        const realizationsTrack = realizations?.parentElement;
        const track = document.querySelector<HTMLElement>(
          ".realizations__track",
        );

        if (realizations && realizationsTrack && track) {
          const distance = () =>
            Math.max(0, track.scrollWidth - track.clientWidth);

          ScrollTrigger.create({
            trigger: realizationsTrack,
            start: "top top",
            end: () =>
              `+=${Math.max(
                1,
                realizationsTrack.offsetHeight - realizations.offsetHeight,
              )}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              track.scrollLeft = self.progress * distance();
              gsap.set(".realizations__progress span", {
                scaleX: self.progress,
              });
            },
          });

          gsap.fromTo(
            ".project-card",
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: realizationsTrack,
                start: "top 72%",
                once: true,
              },
            },
          );
        }

        /* Testimonials: pin the slide viewport and step through quotes. */
        const testimonialViewport = document.querySelector<HTMLElement>(
          ".testimonials__viewport",
        );
        const testimonialTrack = testimonialViewport?.parentElement;
        const total = document.querySelectorAll(
          ".testimonials__dots button",
        ).length;

        if (testimonialViewport && testimonialTrack && total > 1) {
          let lastTestimonial = -1;

          ScrollTrigger.create({
            trigger: testimonialTrack,
            start: "top 18%",
            end: () =>
              `+=${Math.max(
                1,
                testimonialTrack.offsetHeight -
                  testimonialViewport.offsetHeight,
              )}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(
                total - 1,
                Math.floor(self.progress * total),
              );
              if (index !== lastTestimonial) {
                lastTestimonial = index;
                notify("nb:testimonial", index);
              }
              gsap.set(".testimonials__scrollbar span", {
                scaleX: self.progress,
              });
            },
          });
        }
      });

      /* Solve pinned heights once fonts and images have settled. */
      const refresh = () => {
        if (!disposed) ScrollTrigger.refresh();
      };
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh).catch(() => undefined);
      requestAnimationFrame(refresh);

      return () => {
        window.removeEventListener("load", refresh);
      };
    });

    return () => {
      disposed = true;
      /* Also kills triggers created inside gsap.matchMedia(). */
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      mm.revert();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

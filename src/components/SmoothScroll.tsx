"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;
    window.__nbLenis = lenis;

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    /* Pins add a lot of scroll height; keep Lenis' limit in sync. */
    const syncLenisSize = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", syncLenisSize);

    const onMenu = (event: Event) => {
      const open = (event as CustomEvent<boolean>).detail;
      if (open) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("nb:menu", onMenu);
    window.addEventListener("nb:overlay", onMenu);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      window.removeEventListener("nb:menu", onMenu);
      window.removeEventListener("nb:overlay", onMenu);
      window.removeEventListener("load", refresh);
      ScrollTrigger.removeEventListener("refresh", syncLenisSize);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
      window.__nbLenis = undefined;
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span />
    </div>
  );
}

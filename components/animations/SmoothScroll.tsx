
"use client";

import { useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

export let lenisInstance: Lenis | null = null;

export default function SmoothScroll() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        lerp: 0.08,
        wheelMultiplier: 1,
      });

      lenisInstance = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      const update = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();

        if (lenisInstance === lenis) {
          lenisInstance = null;
        }
      };
    },
    { scope: container }
  );

  return <div ref={container} className="hidden" aria-hidden="true" />;
}

"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Full-screen loader: counts 0 → 100, then slides up.
 * It fires a "preloader-done" event so the Hero can start its intro
 * at the exact moment the loader lifts.
 * Put <Preloader /> first inside <body> / your layout.
 */
export default function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const counter = { v: 0 };
      document.body.style.overflow = "hidden";

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setDone(true);
          ScrollTrigger.refresh();
        },
      });

      tl.from(".pre-text", {
        yPercent: 110,
        stagger: 0.1,
        duration: reduce ? 0 : 0.8,
        ease: "power4.out",
      })
        .to(
          counter,
          {
            v: 100,
            duration: reduce ? 0.2 : 2.2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (numRef.current) numRef.current.textContent = String(Math.round(counter.v));
              if (barRef.current) gsap.set(barRef.current, { scaleX: counter.v / 100 });
            },
          },
          0
        )
        .add(() => {
          window.dispatchEvent(new Event("preloader-done"));
        }, ">+0.15")
        .to(rootRef.current, {
          yPercent: -100,
          duration: reduce ? 0 : 0.9,
          ease: "power4.inOut",
        });

      return () => {
        document.body.style.overflow = "";
      };
    },
    { scope: rootRef }
  );

  if (done) return null;

  return (
    <div
      id="preloader"
      ref={rootRef}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#E62929] p-6 text-[#101010] md:p-10"
    >
      <p className="overflow-hidden text-base font-medium">
        <span className="pre-text block">Creative studio, built by students</span>
      </p>

      <div>
        <p className="overflow-hidden text-[clamp(2rem,5vw,4rem)] font-extrabold leading-none tracking-[-0.06em]">
          <span className="pre-text block">Warming up the studio…</span>
        </p>

        <div className="mt-8 flex items-end justify-between gap-6">
          <div className="h-[3px] flex-1 overflow-hidden bg-[#101010]/20">
            <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-[#101010]" />
          </div>
          <p className="text-[clamp(4rem,12vw,10rem)] font-extrabold leading-[0.8] tracking-[-0.08em] tabular-nums">
            <span ref={numRef}>0</span>%
          </p>
        </div>
      </div>
    </div>
  );
}
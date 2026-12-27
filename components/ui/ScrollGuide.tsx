"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type GuideDetail = {
  label?: string;
  duration?: number;
  up?: boolean;
};

export default function ScrollGuide() {
  const rootRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef<HTMLSpanElement>(null);
  const wheelRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const mouse = mouseRef.current;
    const wheel = wheelRef.current;
    const bar = barRef.current;
    const ripple = rippleRef.current;
    const label = labelRef.current;

    if (!root || !mouse || !wheel || !bar || !ripple || !label) return;

    let tl: gsap.core.Timeline | undefined;
    let wheelTween: gsap.core.Tween | undefined;
    let mouseTween: gsap.core.Tween | undefined;

    const run = (event: Event) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const {
        label: text = "",
        duration = 1.5,
        up = false,
      } = (event as CustomEvent<GuideDetail>).detail ?? {};

      // Stop previous animation
      tl?.kill();
      wheelTween?.kill();
      mouseTween?.kill();

      gsap.killTweensOf([root, mouse, wheel, bar, ripple]);

      label.textContent = text
        ? `${up ? "Back to" : "Scrolling to"} ${text}`
        : "Scrolling…";

      gsap.set(bar, { scaleX: 0 });
      gsap.set(ripple, { scale: 0.4, opacity: 0 });
      gsap.set(mouse, { y: 0, rotation: 0, opacity: 1 });
      gsap.set(wheel, { y: 0, opacity: 1 });

      // Move the entire mouse in the scroll direction
      mouseTween = gsap.to(mouse, {
        y: up ? -12 : 12,
        rotation: up ? -8 : 8,
        duration: 0.55,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Scroll wheel animation
      wheelTween = gsap.fromTo(
        wheel,
        { y: up ? 9 : 0, opacity: 1 },
        {
          y: up ? 0 : 9,
          opacity: 0.25,
          duration: 0.4,
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true,
        }
      );

      // Main animation
      tl = gsap.timeline();

      tl.fromTo(
        root,
        { autoAlpha: 0, y: 24, scale: 0.9 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          ease: "power3.out",
        },
        0
      )
        .to(
          bar,
          {
            scaleX: 1,
            duration,
            ease: "power3.out",
          },
          0.1
        )
        // Arrival
        .add(() => {
          mouseTween?.kill();
          wheelTween?.kill();

          gsap.to(mouse, {
            y: 0,
            rotation: 0,
            duration: 0.25,
            ease: "power2.out",
          });

          gsap.to(wheel, {
            y: 0,
            opacity: 1,
            duration: 0.2,
          });
        }, duration + 0.1)
        .fromTo(
          ripple,
          { scale: 0.4, opacity: 0.9 },
          {
            scale: 2.6,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          duration + 0.1
        )
        .to(
          root,
          {
            autoAlpha: 0,
            y: -10,
            duration: 0.4,
            ease: "power2.in",
          },
          duration + 0.55
        );
    };

    window.addEventListener("nextivity:scroll-guide", run);

    return () => {
      window.removeEventListener("nextivity:scroll-guide", run);
      tl?.kill();
      wheelTween?.kill();
      mouseTween?.kill();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-theme-lock="dark"
      className="pointer-events-none invisible fixed inset-x-0 bottom-8 z-[150] mx-auto w-fit opacity-0"
    >
      <div className="relative flex items-center gap-4 overflow-hidden rounded-full border border-white/20 bg-[#080808]/90 px-6 py-3.5 shadow-2xl backdrop-blur-xl">

        {/* Animated mouse */}
        <span
          ref={mouseRef}
          className="relative block h-10 w-7 flex-none rounded-full border-2 border-[#F5F5F5]/90"
        >
          {/* Mouse wheel */}
          <span
            ref={wheelRef}
            className="absolute left-1/2 top-1.5 block h-2 w-1 -translate-x-1/2 rounded-full bg-[#E62929]"
          />

          {/* Arrival ripple */}
          <span
            ref={rippleRef}
            className="absolute left-1/2 top-1/2 block h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#E62929] opacity-0"
          />
        </span>

        {/* Label */}
        <span
          ref={labelRef}
          className="whitespace-nowrap text-sm font-medium text-[#F5F5F5]"
        >
          Scrolling…
        </span>

        {/* Journey progress */}
        <span
          ref={barRef}
          className="absolute inset-x-0 bottom-0 block h-[2px] origin-left scale-x-0 bg-[#E62929]"
        />
      </div>
    </div>
  );
}

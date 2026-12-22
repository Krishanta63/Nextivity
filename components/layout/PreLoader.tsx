"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/* ------------------------------------------------------------------
 * EDIT THESE
 * ------------------------------------------------------------------ */
const WORDS = ["Websites", "Apps", "Brands", "Motion", "Hello"]; // cycle while loading; the last one zooms out
const LABEL = "Warming up the studio";
const TAGLINE = "Student-run creative studio";
const COUNT_TIME = 2; // seconds to count 0 → 100

/**
 * Full-screen loader that matches the hero:
 *  - glass card + gradient words that change as the counter rises
 *  - a ring that draws itself with the progress
 *  - exit: the last word zooms until the screen fills with the orange→indigo
 *    gradient, then the loader wipes upward to reveal the page
 *
 * It sends a "preloader:reveal" event the moment the wipe starts,
 * so the page can play its own intro animation right then.
 */
export default function PreLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<SVGCircleElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const announce = () => window.dispatchEvent(new Event("preloader:reveal"));

      // Reduced motion: no loader at all
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(root, { display: "none" });
        announce();
        return;
      }

      /* lock scrolling while loading */
      const html = document.documentElement;
      const prevOverflow = html.style.overflow;
      // window.lenis may be missing or shaped differently, so only call what exists
      const lenis = (window as unknown as { lenis?: { stop?: () => void; start?: () => void } }).lenis;
      html.style.overflow = "hidden";
      if (typeof lenis?.stop === "function") lenis.stop();
      const unlock = () => {
        html.style.overflow = prevOverflow;
        if (typeof lenis?.start === "function") lenis.start();
      };

      /* starting state */
      const words = gsap.utils.toArray<HTMLElement>(".pl-word", root);
      gsap.set(words.slice(1), { yPercent: 115 });
      gsap.set(root, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(".pl-card", { rotationZ: -3, rotationX: 6, rotationY: -5, transformPerspective: 1100 });

      const state = { v: 0 };
      let current = 0;

      const swapTo = (next: number) => {
        const out = words[current];
        const incoming = words[next];
        current = next;
        gsap.to(out, { yPercent: -115, duration: 0.45, ease: "power3.in", overwrite: true });
        gsap.fromTo(
          incoming,
          { yPercent: 115 },
          { yPercent: 0, duration: 0.6, ease: "power3.out", delay: 0.12, overwrite: true }
        );
      };

      const bob = gsap.to(".pl-card", {
        y: -10,
        duration: 1.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        paused: true,
      });

      const tl = gsap.timeline();

      /* 1) in */
      tl.from(".pl-card", { scale: 0.85, opacity: 0, duration: 0.9, ease: "power4.out" })
        .from(".pl-ring", { scale: 0.85, opacity: 0, duration: 1, ease: "power3.out" }, 0.1)
        .from(".pl-meta", { opacity: 0, y: 12, stagger: 0.1, duration: 0.7, ease: "power3.out" }, 0.3)
        .add(() => void bob.play(), 0.9)

        /* 2) count up: words change, ring draws, glows grow */
        .to(
          state,
          {
            v: 100,
            duration: COUNT_TIME,
            ease: "power2.inOut",
            onUpdate: () => {
              const v = state.v;
              if (counterRef.current) counterRef.current.textContent = String(Math.round(v));
              if (progressRef.current) progressRef.current.style.strokeDashoffset = String(100 - v);
              const idx = Math.min(WORDS.length - 1, Math.floor(v / (100 / WORDS.length)));
              if (idx !== current) swapTo(idx);
            },
          },
          0.4
        )
        .to(".pl-glow", { opacity: 0.38, scale: 1.1, duration: COUNT_TIME, ease: "none", stagger: 0.2 }, 0.4)

        /* 3) exit: zoom the last word until the gradient fills the screen */
        .addLabel("exit", ">+0.25")
        .add(() => void bob.kill(), "exit")
        .to(".pl-meta, .pl-ring", { opacity: 0, duration: 0.4, ease: "none" }, "exit")
        .to(".pl-chrome", { opacity: 0, duration: 0.35, ease: "none" }, "exit")
        .to(".pl-card", { rotationZ: 0, rotationX: 0, rotationY: 0, y: 0, duration: 0.5, ease: "power3.out" }, "exit")
        .to(".pl-zoom", { scale: 28, duration: 1, ease: "power3.in" }, "exit+=0.2")
        .to(".pl-flood", { opacity: 1, duration: 0.6, ease: "power1.in" }, "exit+=0.5")
        .to(".pl-zoom", { opacity: 0, duration: 0.5, ease: "none" }, "exit+=0.7")

        /* 4) wipe upward and hand over to the page */
        .addLabel("wipe", "exit+=1.2")
        .add(announce, "wipe")
        .to(root, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "power4.inOut" }, "wipe")
        .add(() => {
          gsap.set(root, { display: "none" });
          unlock();
          ScrollTrigger.refresh();
        });

      return unlock;
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      id="preloader"
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] overflow-hidden bg-black text-white"
    >
      <style>{`
        .pl-warm { background: linear-gradient(90deg,#f47b2a,#dc8a72); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .pl-cool { background: linear-gradient(90deg,#b88aa6,#7380e6); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .pl-full { background: linear-gradient(90deg,#f47b2a,#c47a9a 50%,#6f7be8); -webkit-background-clip: text; background-clip: text; color: transparent; }
      `}</style>

      {/* glows: they grow as loading progresses */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="pl-glow absolute -bottom-[34%] left-[18%] h-[72%] w-[48%] rounded-full bg-[#ff5a1f] opacity-0 blur-[130px]" />
        <div className="pl-glow absolute -bottom-[38%] right-[-6%] h-[78%] w-[46%] rounded-full bg-[#3b2dff] opacity-0 blur-[140px]" />
      </div>

      {/* gradient that floods the screen at the end */}
      <div
        className="pl-flood pointer-events-none absolute inset-0 opacity-0"
        style={{ background: "linear-gradient(135deg,#ff6a1a,#5b4bff)" }}
        aria-hidden
      />

      {/* corner text */}
      <p className="pl-meta absolute left-6 top-6 text-sm text-white/60 md:left-10 md:top-10">{LABEL}</p>
      <p className="pl-meta absolute right-6 top-6 hidden text-sm text-white/40 md:right-10 md:top-10 md:block">
        {TAGLINE}
      </p>

      {/* centre: ring + glass card */}
      <div className="absolute inset-0 grid place-items-center" aria-hidden>
        <svg
          className="pl-ring absolute h-[min(76vmin,640px)] w-[min(76vmin,640px)] -rotate-90"
          viewBox="0 0 200 200"
          fill="none"
        >
          <defs>
            <linearGradient id="pl-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f47b2a" />
              <stop offset="0.55" stopColor="#c47a9a" />
              <stop offset="1" stopColor="#6f7be8" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="96" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
          <circle
            ref={progressRef}
            cx="100"
            cy="100"
            r="96"
            stroke="url(#pl-grad)"
            strokeWidth="1.2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100}
          />
        </svg>

        <div className="pl-card relative text-[clamp(2.25rem,7vw,6.5rem)]">
          <div className="pl-chrome absolute inset-0 rounded-[0.32em] border border-white/25 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl" />
          <div className="pl-zoom relative grid px-[0.5em] py-[0.16em]">
            {WORDS.map((word, i) => (
              <div key={word} className="col-start-1 row-start-1 overflow-hidden text-center">
                <span
                  className={`pl-word inline-block whitespace-nowrap pb-[0.14em] pr-[0.04em] font-light leading-[1.1] ${
                    i === WORDS.length - 1 ? "pl-full" : i % 2 ? "pl-cool" : "pl-warm"
                  }`}
                >
                  {word}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* counter */}
      <div className="pl-meta absolute bottom-6 left-6 flex items-end gap-2 md:bottom-10 md:left-10" aria-hidden>
        <span
          ref={counterRef}
          className="pl-full text-[clamp(5rem,18vw,16rem)] font-light leading-[0.85] tabular-nums"
        >
          0
        </span>
        <span className="pl-full pb-2 text-3xl font-light md:text-5xl">%</span>
      </div>
    </div>
  );
}
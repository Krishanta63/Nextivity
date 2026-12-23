
"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/* ------------------------------------------------------------------
 * EDIT THESE
 * ------------------------------------------------------------------ */

const WORDS = ["Websites", "Apps", "Brands", "Motion", "Hello"];

const LABEL = "Warming up the NEXTIVITY engine...";
const TAGLINE = "Student-run creative studio";

const COUNT_TIME = 3.5; // Total percentage counting time in seconds
const WORD_DURATION = COUNT_TIME / WORDS.length;

/* ------------------------------------------------------------------
 * PRELOADER
 * ------------------------------------------------------------------ */

export default function PreLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<SVGCircleElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const announce = () => {
        window.dispatchEvent(new Event("preloader:reveal"));
      };

      // Reduced motion
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(root, { display: "none" });
        announce();
        return;
      }

      // Lock scrolling
      const html = document.documentElement;
      const previousOverflow = html.style.overflow;

      const lenis = (
        window as unknown as {
          lenis?: {
            stop?: () => void;
            start?: () => void;
          };
        }
      ).lenis;

      html.style.overflow = "hidden";
      lenis?.stop?.();

      const unlock = () => {
        html.style.overflow = previousOverflow;
        lenis?.start?.();
      };

      // Elements
      const words = gsap.utils.toArray<HTMLElement>(".pl-word", root);

      // Initial states
      gsap.set(words, {
        yPercent: 115,
        autoAlpha: 0,
      });

      gsap.set(words[0], {
        yPercent: 0,
        autoAlpha: 1,
      });

      gsap.set(root, {
        clipPath: "inset(0% 0% 0% 0%)",
      });

      gsap.set(".pl-card", {
        rotationZ: -3,
        rotationX: 6,
        rotationY: -5,
        transformPerspective: 1100,
      });

      const state = { progress: 0 };

      let currentWord = 0;

      // ------------------------------------------------------------
      // WORD ANIMATION
      // Each word receives exactly the same amount of time.
      // Independent of the percentage counter.
      // ------------------------------------------------------------

      const changeWord = (next: number) => {
        if (next === currentWord) return;

        const previous = words[currentWord];
        const incoming = words[next];

        currentWord = next;

        gsap.set(incoming, {
          yPercent: 115,
          autoAlpha: 1,
        });

        gsap.to(previous, {
          yPercent: -115,
          duration: 0.35,
          ease: "power3.in",
          overwrite: true,
          onComplete: () => {
            gsap.set(previous, {
              autoAlpha: 0,
              yPercent: 115,
            });
          },
        });

        gsap.to(incoming, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.4,
          ease: "power3.out",
          overwrite: true,
        });
      };

      // Floating card animation
      const bob = gsap.to(".pl-card", {
        y: -10,
        duration: 1.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        paused: true,
      });

      // ------------------------------------------------------------
      // MAIN TIMELINE
      // ------------------------------------------------------------

      const tl = gsap.timeline({
        onComplete: unlock,
      });

      // 1. Entrance
      tl.from(".pl-card", {
        scale: 0.85,
        opacity: 0,
        duration: 0.9,
        ease: "power4.out",
      })
        .from(
          ".pl-ring",
          {
            scale: 0.85,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          0.1
        )
        .from(
          ".pl-meta",
          {
            opacity: 0,
            y: 12,
            stagger: 0.1,
            duration: 0.7,
            ease: "power3.out",
          },
          0.3
        )
        .add(() => bob.play(), 0.9);

      // 2. Word timeline
      // First word stays for one interval, then each word changes.
      const wordStart = 1.1;

      WORDS.slice(1).forEach((_, index) => {
        tl.call(
          () => changeWord(index + 1),
          [],
          wordStart + WORD_DURATION * (index + 1)
        );
      });

      // 3. Counter animation
      tl.to(
        state,
        {
          progress: 100,
          duration: COUNT_TIME,
          ease: "none",
          onUpdate: () => {
            const value = Math.round(state.progress);

            if (counterRef.current) {
              counterRef.current.textContent = String(value);
            }

            if (progressRef.current) {
              progressRef.current.style.strokeDashoffset = String(
                100 - state.progress
              );
            }
          },
        },
        wordStart
      );

      // 4. Glows
      tl.to(
        ".pl-glow",
        {
          opacity: 0.38,
          scale: 1.1,
          duration: COUNT_TIME,
          ease: "none",
          stagger: 0.2,
        },
        wordStart
      );

      // 5. Exit
      tl.addLabel("exit", ">+0.25");

      tl.add(() => bob.kill(), "exit");

      tl.to(
        ".pl-meta, .pl-ring",
        {
          opacity: 0,
          duration: 0.4,
          ease: "none",
        },
        "exit"
      );

      tl.to(
        ".pl-chrome",
        {
          opacity: 0,
          duration: 0.35,
          ease: "none",
        },
        "exit"
      );

      tl.to(
        ".pl-card",
        {
          rotationZ: 0,
          rotationX: 0,
          rotationY: 0,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        },
        "exit"
      );

      tl.to(
        ".pl-zoom",
        {
          scale: 28,
          duration: 1,
          ease: "power3.in",
        },
        "exit+=0.2"
      );

      tl.to(
        ".pl-flood",
        {
          opacity: 1,
          duration: 0.6,
          ease: "power1.in",
        },
        "exit+=0.5"
      );

      tl.to(
        ".pl-zoom",
        {
          opacity: 0,
          duration: 0.5,
          ease: "none",
        },
        "exit+=0.7"
      );

      // 6. Reveal page
      tl.addLabel("wipe", "exit+=1.2");

      tl.add(announce, "wipe");

      tl.to(
        root,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.9,
          ease: "power4.inOut",
        },
        "wipe"
      );

      tl.add(() => {
        gsap.set(root, { display: "none" });
        ScrollTrigger.refresh();
      });

      return () => {
        unlock();
        bob.kill();
        tl.kill();
      };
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
        .pl-warm {
          background: linear-gradient(90deg,#f47b2a,#dc8a72);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .pl-cool {
          background: linear-gradient(90deg,#b88aa6,#7380e6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .pl-full {
          background: linear-gradient(90deg,#f47b2a,#c47a9a 50%,#6f7be8);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
      `}</style>

      {/* Background glows */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div className="pl-glow absolute -bottom-[34%] left-[18%] h-[72%] w-[48%] rounded-full bg-[#ff5a1f] opacity-0 blur-[130px]" />

        <div className="pl-glow absolute -bottom-[38%] right-[-6%] h-[78%] w-[46%] rounded-full bg-[#3b2dff] opacity-0 blur-[140px]" />
      </div>

      {/* Full-screen gradient flood */}
      <div
        className="pl-flood pointer-events-none absolute inset-0 opacity-0"
        style={{
          background: "linear-gradient(135deg,#ff6a1a,#5b4bff)",
        }}
        aria-hidden
      />

      {/* Corner text */}
      <p className="pl-meta absolute left-6 top-6 text-sm text-white/60 md:left-10 md:top-10">
        {LABEL}
      </p>

      <p className="pl-meta absolute right-6 top-6 hidden text-sm text-white/40 md:right-10 md:top-10 md:block">
        {TAGLINE}
      </p>

      {/* Center ring and card */}
      <div
        className="absolute inset-0 grid place-items-center"
        aria-hidden
      >
        <svg
          className="pl-ring absolute h-[min(76vmin,640px)] w-[min(76vmin,640px)] -rotate-90"
          viewBox="0 0 200 200"
          fill="none"
        >
          <defs>
            <linearGradient
              id="pl-grad"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <stop offset="0" stopColor="#f47b2a" />
              <stop offset="0.55" stopColor="#c47a9a" />
              <stop offset="1" stopColor="#6f7be8" />
            </linearGradient>
          </defs>

          <circle
            cx="100"
            cy="100"
            r="96"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="0.6"
          />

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
            {WORDS.map((word, index) => (
              <div
                key={word}
                className="col-start-1 row-start-1 overflow-hidden text-center"
              >
                <span
                  className={`pl-word inline-block whitespace-nowrap pb-[0.14em] pr-[0.04em] font-light leading-[1.1] ${index === WORDS.length - 1
                      ? "pl-full"
                      : index % 2
                        ? "pl-cool"
                        : "pl-warm"
                    }`}
                >
                  {word}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Percentage counter */}
      <div
        className="pl-meta absolute bottom-6 left-6 flex items-end gap-2 md:bottom-10 md:left-10"
        aria-hidden
      >
        <span
          ref={counterRef}
          className="pl-full text-[clamp(5rem,18vw,16rem)] font-light leading-[0.85] tabular-nums"
        >
          0
        </span>

        <span className="pl-full pb-2 text-3xl font-light md:text-5xl">
          %
        </span>
      </div>
    </div>
  );
}


"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";


const WORDS = ["Websites", "Apps", "Brands", "Motion", "Hello"];
const LABEL = "Warming up the studio";
const TAGLINE = "Student-run creative studio";
const COUNT_TIME = 2.4;

// Preloader plays only once per browser
const PRELOADER_KEY = "nextivity-preloader-shown";

export default function PreLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<SVGCircleElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const announce = () =>
        window.dispatchEvent(new Event("preloader:reveal"));

      const alreadyShown = localStorage.getItem(PRELOADER_KEY);

      if (alreadyShown === "true") {
        gsap.set(root, { display: "none" });
        announce();
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        localStorage.setItem(PRELOADER_KEY, "true");
        gsap.set(root, { display: "none" });
        announce();
        return;
      }

      const html = document.documentElement;
      const prevOverflow = html.style.overflow;

      const lenis = (
        window as unknown as {
          lenis?: {
            stop?: () => void;
            start?: () => void;
          };
        }
      ).lenis;

      html.style.overflow = "hidden";

      if (typeof lenis?.stop === "function") {
        lenis.stop();
      }

      const unlock = () => {
        html.style.overflow = prevOverflow;

        if (typeof lenis?.start === "function") {
          lenis.start();
        }
      };


      const words = gsap.utils.toArray<HTMLElement>(".pl-word", root);

      gsap.set(words.slice(1), { yPercent: 115 });

      gsap.set(root, {
        clipPath: "inset(0% 0% 0% 0%)",
      });

      gsap.set(".pl-card", {
        rotationZ: -3,
        rotationX: 6,
        rotationY: -5,
        transformPerspective: 1100,
      });

      const state = { v: 0 };
      let current = 0;

      const swapTo = (next: number) => {
        const out = words[current];
        const incoming = words[next];

        current = next;

        gsap.to(out, {
          yPercent: -115,
          duration: 0.45,
          ease: "power3.in",
          overwrite: true,
        });

        gsap.fromTo(
          incoming,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.6,
            ease: "power3.out",
            delay: 0.12,
            overwrite: true,
          }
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
        .add(() => void bob.play(), 0.9)

        // 2. Counter, word changes and ring progress
        .to(
          state,
          {
            v: 100,
            duration: COUNT_TIME,
            ease: "power2.inOut",

            onUpdate: () => {
              const v = state.v;

              if (counterRef.current) {
                counterRef.current.textContent = String(
                  Math.round(v)
                );
              }

              if (progressRef.current) {
                progressRef.current.style.strokeDashoffset = String(
                  100 - v
                );
              }

              const idx = Math.min(
                WORDS.length - 1,
                Math.floor(v / (100 / WORDS.length))
              );

              if (idx !== current) {
                swapTo(idx);
              }
            },
          },
          0.4
        )
        .to(
          ".pl-glow",
          {
            opacity: 0.38,
            scale: 1.1,
            duration: COUNT_TIME,
            ease: "none",
            stagger: 0.2,
          },
          0.4
        )

        // 3. Exit animation
        .addLabel("exit", ">+0.25")
        .add(() => void bob.kill(), "exit")
        .to(
          ".pl-meta, .pl-ring",
          {
            opacity: 0,
            duration: 0.4,
            ease: "none",
          },
          "exit"
        )
        .to(
          ".pl-chrome",
          {
            opacity: 0,
            duration: 0.35,
            ease: "none",
          },
          "exit"
        )
        .to(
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
        )
        .to(
          ".pl-zoom",
          {
            scale: 28,
            duration: 1,
            ease: "power3.in",
          },
          "exit+=0.2"
        )
        .to(
          ".pl-flood",
          {
            opacity: 1,
            duration: 0.6,
            ease: "power1.in",
          },
          "exit+=0.5"
        )
        .to(
          ".pl-zoom",
          {
            opacity: 0,
            duration: 0.5,
            ease: "none",
          },
          "exit+=0.7"
        )

        // 4. Wipe upward and reveal website
        .addLabel("wipe", "exit+=1.2")
        .add(announce, "wipe")
        .to(
          root,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.9,
            ease: "power4.inOut",
          },
          "wipe"
        )
        .add(() => {
          // Remember permanently that the preloader has played
          localStorage.setItem(PRELOADER_KEY, "true");

          // Hide loader
          gsap.set(root, { display: "none" });

          // Restore scrolling
          unlock();

          // Refresh ScrollTrigger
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
      className="fixed inset-0 z-100 overflow-hidden bg-[#080808] text-[#f5f5f5]"
    >
      <style>{`
        .pl-warm {
          color: #E62929;
        }

        .pl-cool {
          color: #f5f5f5;
        }

        .pl-full {
          background: linear-gradient(
            90deg,
            #E62929,
            #ff6b5e 55%,
            #f5f5f5
          );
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
        <div className="pl-glow absolute bottom-[34%] left-[18%] h-[72%] w-[48%] rounded-full bg-[#E62929] opacity-0 blur-[130px]" />

        <div className="pl-glow absolute bottom-[38%] right-[-6%] h-[78%] w-[46%] rounded-full bg-[#E62929] opacity-0 blur-[140px]" />
      </div>

      {/* Full-screen gradient flood */}
      <div
        className="pl-flood pointer-events-none absolute inset-0 opacity-0"
        style={{ background: "#E62929" }}
        aria-hidden
      />

      {/* Corner text */}
      <p className="pl-meta absolute left-6 top-6 text-sm text-white/60 md:left-10 md:top-10">
        {LABEL}
      </p>

      <p className="pl-meta absolute right-6 top-6 hidden text-sm text-white/40 md:right-10 md:top-10 md:block">
        {TAGLINE}
      </p>

      {/* Centre ring and glass card */}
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
              <stop offset="0" stopColor="#E62929" />
              <stop offset="0.55" stopColor="#ff6b5e" />
              <stop offset="1" stopColor="#f5f5f5" />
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
            {WORDS.map((word, i) => (
              <div
                key={word}
                className="col-start-1 row-start-1 overflow-hidden text-center"
              >
                <span
                  className={`pl-word inline-block whitespace-nowrap pb-[0.14em] pr-[0.04em] font-light leading-[1.1] ${
                    i === WORDS.length - 1
                      ? "pl-full"
                      : i % 2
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

      {/* Progress counter */}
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

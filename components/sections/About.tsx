
"use client";

import { useRef } from "react";
import { TransitionLink } from "@/components/animations/PageTransition";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

const PHOTO = "/images/about/Chiya.jpg";

const MARQUEE = ["FIVE FRIENDS", "ONE CUP", "ONE IDEA", "NEXTIVITY"];

const PRELOADER_KEY = "nextivity-preloader-shown";

export default function About() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({
          paused: true,
          delay: 0.15,
          defaults: { ease: "power3.out" },
        });

        intro
          .from(".about-rule", {
            scaleX: 0,
            duration: 0.8,
            ease: "power3.inOut",
          })
          .from(
            ".about-label",
            {
              opacity: 0,
              y: 14,
              duration: 0.7,
              stagger: 0.1,
            },
            "-=0.5"
          )
          .from(
            ".about-line-inner",
            {
              yPercent: 120,
              rotateX: -18,
              transformOrigin: "bottom center",
              duration: 1.2,
              stagger: 0.15,
              ease: "power4.out",
            },
            "-=0.3"
          )
          .from(
            ".about-description, .about-story-link",
            {
              opacity: 0,
              y: 26,
              duration: 0.8,
              stagger: 0.12,
            },
            "-=0.7"
          )
          .from(
            ".about-visual",
            {
              clipPath: "inset(100% 0% 0% 0% round 24px)",
              duration: 1.3,
              ease: "power4.inOut",
            },
            "-=0.6"
          )
          .from(
            ".about-visual-inner",
            {
              scale: 1.15,
              duration: 1.6,
              ease: "power3.out",
            },
            "<"
          )
          .from(
            ".about-caption",
            {
              opacity: 0,
              y: 14,
              duration: 0.7,
              stagger: 0.1,
            },
            "-=0.6"
          )
          .from(
            ".about-marquee, .about-footer",
            {
              opacity: 0,
              y: 16,
              duration: 0.7,
              stagger: 0.1,
            },
            "-=0.5"
          );
        let started = false;
        let safety: ReturnType<typeof setTimeout> | undefined;

        const play = () => {
          if (started) return;

          started = true;
          intro.play();
        };

        const preloader = document.getElementById("preloader");

        const preloaderAlreadyPlayed =
          localStorage.getItem(PRELOADER_KEY) === "true";

        const preloaderVisible =
          !!preloader &&
          window.getComputedStyle(preloader).display !== "none";

        if (preloaderVisible && !preloaderAlreadyPlayed) {
          // Wait for the first-time preloader to reveal the page.
          window.addEventListener("preloader:reveal", play);

          // Fallback in case the event is missed.
          safety = setTimeout(play, 7000);
        } else {
          // Preloader has already played. Start immediately.
          play();
        }

        // Steam animation
        gsap.fromTo(
          ".about-steam-path",
          { strokeDashoffset: 38 },
          {
            strokeDashoffset: -100,
            duration: 2.8,
            ease: "sine.inOut",
            repeat: -1,
            repeatDelay: 0.2,
            stagger: 0.55,
          }
        );

        gsap.fromTo(
          ".about-steam-path",
          { opacity: 0 },
          {
            opacity: 0.9,
            duration: 1.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            repeatDelay: 0.2,
            stagger: 0.55,
          }
        );

        // Five friends orbiting the cup
        const behind = root.querySelector<SVGGElement>(
          ".about-orbit-behind"
        );

        const front = root.querySelector<SVGGElement>(
          ".about-orbit-front"
        );

        const dots = gsap.utils.toArray<SVGCircleElement>(
          ".about-dot",
          root
        );

        const place = (angle: number) => {
          dots.forEach((dot, i) => {
            const a = angle + (i * Math.PI * 2) / dots.length;
            const depth = (Math.sin(a) + 1) / 2;

            dot.setAttribute(
              "cx",
              (200 + Math.cos(a) * 150).toFixed(1)
            );

            dot.setAttribute(
              "cy",
              (176 + Math.sin(a) * 46).toFixed(1)
            );

            dot.setAttribute(
              "r",
              (5 + depth * 4).toFixed(1)
            );

            dot.setAttribute(
              "opacity",
              (0.35 + depth * 0.65).toFixed(2)
            );

            const target = Math.sin(a) < 0 ? behind : front;

            if (target && dot.parentNode !== target) {
              target.appendChild(dot);
            }
          });
        };

        const orbit = { a: 0 };

        place(0);

        gsap.to(orbit, {
          a: Math.PI * 2,
          duration: 24,
          ease: "none",
          repeat: -1,
          onUpdate: () => place(orbit.a),
        });

        // Marquee
        gsap.to(".about-marquee-track", {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        });

        // Headline lines drift sideways
        const shift = [-7, 7, -4];

        gsap.utils
          .toArray<HTMLElement>(".about-shift", root)
          .forEach((el, i) => {
            gsap.to(el, {
              xPercent: shift[i] ?? 0,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "+=75%",
                scrub: true,
              },
            });
          });

        // Parallax image
        gsap.fromTo(
          ".about-visual-inner",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-visual",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        return () => {
          window.removeEventListener("preloader:reveal", play);

          if (safety) {
            clearTimeout(safety);
          }
        };
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <main
      ref={pageRef}
      id="about"
      className="about-page relative overflow-x-clip bg-[#080808] text-[#F5F5F5]"
    >
      {/* BACKGROUND GLOW */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute right-[12%] top-[8%] h-130 w-130 rounded-full bg-[#E62929]/10 blur-[150px]" />

        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#080808]" />
      </div>
      {/* INTRO */}
      <section className="about-intro container-main relative pb-12 pt-28 md:pb-16 md:pt-36">

        {/* TOP ROW */}
        <div className="mb-10 flex items-center justify-between gap-6 md:mb-14">
          <span className="about-label flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-white/60 md:text-xs">
            <span className="about-rule h-0.5 w-7 origin-left bg-[#E62929]" />

            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E62929] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E62929]" />
            </span>

            A LITTLE ABOUT NEXTIVITY
          </span>

          <span className="about-label hidden text-[10px] font-medium tracking-[0.2em] text-white/35 sm:block">
            EST. FROM A CUP OF CHIYA
          </span>
        </div>

        {/* TWO COLUMN HERO */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

          {/* LEFT: TEXT */}
          <div className="relative z-10">

            <h1 className="text-[clamp(3.3rem,8vw,8.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.065em]">
              <span className="about-shift block">
                <span className="block overflow-hidden pb-[0.08em] perspective-midrange">
                  <span className="about-line-inner block">
                    IT STARTED
                  </span>
                </span>
              </span>

              <span className="about-shift block">
                <span className="block overflow-hidden pb-[0.08em] perspective-midrange">
                  <span className="about-line-inner block text-white/30">
                    WITH A CUP
                  </span>
                </span>
              </span>

              <span className="about-shift block">
                <span className="block overflow-hidden pb-[0.08em] pt-[0.08em] perspective-midrange">
                  <span className="about-line-inner block">
                    OF{" "}
                    <span className="relative inline-block text-[#E62929]">
                      CHIYA.

                      <svg
                        viewBox="0 0 60 50"
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[88%] left-[8%] h-[0.5em] w-[0.6em] overflow-visible"
                        fill="none"
                        stroke="#E62929"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      >
                        <path
                          className="about-steam-path"
                          pathLength={100}
                          strokeDasharray="38 200"
                          d="M10 48 C2 38 18 32 10 20 C6 14 12 8 10 2"
                        />
                        <path
                          className="about-steam-path"
                          pathLength={100}
                          strokeDasharray="38 200"
                          d="M30 48 C22 38 38 32 30 20 C26 14 32 8 30 2"
                        />
                        <path
                          className="about-steam-path"
                          pathLength={100}
                          strokeDasharray="38 200"
                          d="M50 48 C42 38 58 32 50 20 C46 14 52 8 50 2"
                        />
                      </svg>
                    </span>
                  </span>
                </span>
              </span>
            </h1>

            {/* DESCRIPTION */}
            <div className="mt-9 flex flex-col justify-between gap-8 sm:flex-row sm:items-end lg:mt-12 lg:flex-col lg:items-start">

              <p className="about-description max-w-md text-base leading-7 text-white/60 md:text-lg md:leading-8">
                Five college friends. Different creative skills. Countless
                conversations over milk tea. And one random idea that became
                Nextivity.
              </p>

              <TransitionLink
                href="/about/story"
                className="about-story-link group inline-flex items-center gap-5"
                label="Discover our story"
              >
                <span className="relative pb-2 text-xs font-semibold tracking-[0.2em] text-[#F5F5F5]">
                  DISCOVER OUR STORY

                  <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#E62929] transition-transform duration-500 group-hover:scale-x-100" />
                </span>

                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-[#F5F5F5] transition-all duration-500 group-hover:rotate-45 group-hover:border-[#E62929] group-hover:bg-[#E62929] group-hover:text-white">
                  <ArrowUpRight size={20} />
                </span>
              </TransitionLink>
            </div>
          </div>

          {/* RIGHT: PHOTO */}
          <div
            data-theme-lock="dark"
            className="about-visual group relative h-95 overflow-hidden rounded-[20px] border border-white/10 bg-[#0d0d0f] sm:h-120 lg:h-[min(68vh,680px)]"
          >
            <div className="about-visual-inner absolute inset-x-0 top-[8%] h-[116%]">
              {PHOTO ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={PHOTO}
                  alt="Where it all began"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <div className="h-64 w-64 rounded-full bg-[#E62929]/20 blur-[100px]" />
                </div>
              )}
            </div>

            {/* IMAGE OVERLAY */}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-black/20" />

            {/* TOP LABEL */}
            <div className="absolute left-6 top-6 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E62929]" />
              THE BEGINNING
            </div>

            {/* BOTTOM CAPTION */}
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 md:inset-x-8 md:bottom-8">
              <span className="about-caption text-xs font-semibold tracking-[0.2em] text-white">
                WHERE IT ALL BEGAN
              </span>

              <span className="about-caption text-right text-[10px] font-semibold tracking-[0.18em] text-white/60">
                ONE CUP.
                <br />
                ONE IDEA.
              </span>
            </div>

            {/* DECORATIVE CORNER */}
            <div className="pointer-events-none absolute right-5 top-5 h-8 w-8 border-r border-t border-[#E62929]/70" />
            <div className="pointer-events-none absolute bottom-5 left-5 h-8 w-8 border-b border-l border-[#E62929]/70" />
          </div>
        </div>
      </section>


      {/* MARQUEE */}
      <div className="about-marquee relative overflow-hidden border-y border-white/10 py-5">
        <div className="about-marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((n) => (
            <div
              key={n}
              className="flex"
              aria-hidden={n === 1}
            >
              {[...MARQUEE, ...MARQUEE].map((word, i) => (
                <span
                  key={`${n}-${i}`}
                  className="flex items-center text-[clamp(1.5rem,3vw,2.75rem)] font-bold uppercase tracking-[-0.03em] text-white/80"
                >
                  <span className="px-8">{word}</span>
                  <span className="text-[#E62929]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="about-footer container-main relative flex items-center justify-between gap-4 py-6 text-[10px] font-semibold tracking-[0.22em] text-white/45 md:text-xs">
        <span>FROM FRIENDSHIP TO POSSIBILITY.</span>

        <span className="flex items-center gap-2">
          SCROLL TO EXPLORE
          <span className="inline-block animate-bounce text-[#E62929]">
            ↓
          </span>
        </span>
      </div>
    </main>
  );
}

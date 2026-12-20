"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/animations/PageTransition";
import { projects } from "@/data/projects";

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lastIndex = useRef(0);
  const [active, setActive] = useState(0);

  const total = projects.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  /* ---------------------------------------------------------------- */
  /* MAIN ANIMATIONS                                                   */
  /* ---------------------------------------------------------------- */
  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 769px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop, motion } = ctx.conditions as Record<string, boolean>;
          const cleanups: Array<() => void> = [];
          const cards = gsap.utils.toArray<HTMLElement>(".project-card");

          // Heading lines rise out of a mask
          if (motion) {
            gsap.from(".reveal-line > span", {
              yPercent: 115,
              stagger: 0.12,
              duration: 1.1,
              ease: "power4.out",
              scrollTrigger: { trigger: section, start: "top 70%" },
            });
          }

          /* ---------- DESKTOP: pinned horizontal scroll ---------- */
          if (desktop) {
            const getDistance = () =>
              Math.max(0, track.scrollWidth - window.innerWidth);

            const horizontal = gsap.to(track, {
              x: () => -getDistance(),
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${getDistance()}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  if (progressRef.current) {
                    gsap.set(progressRef.current, { scaleX: self.progress });
                  }
                  // Update the counter only when the project changes
                  const idx = Math.min(
                    total - 1,
                    Math.floor(self.progress * (total + 0.6))
                  );
                  if (idx !== lastIndex.current) {
                    lastIndex.current = idx;
                    setActive(idx);
                  }
                },
              },
            });

            if (motion) {
              cards.forEach((card) => {
                const frame = card.querySelector<HTMLElement>(".project-image");
                const inner = card.querySelector<HTMLElement>(".project-image-inner");
                const info = card.querySelector<HTMLElement>(".project-info");
                const trig = {
                  trigger: card,
                  containerAnimation: horizontal,
                };

                // Image uncovers from left to right as the card slides in
                if (frame) {
                  gsap.fromTo(
                    frame,
                    { clipPath: "inset(0% 100% 0% 0%)" },
                    {
                      clipPath: "inset(0% 0% 0% 0%)",
                      duration: 1.1,
                      ease: "power4.inOut",
                      scrollTrigger: { ...trig, start: "left 92%" },
                    }
                  );
                }

                // Photo drifts slightly slower than the card (parallax)
                if (inner) {
                  gsap.fromTo(
                    inner,
                    { xPercent: -8 },
                    {
                      xPercent: 8,
                      ease: "none",
                      scrollTrigger: {
                        ...trig,
                        start: "left right",
                        end: "right left",
                        scrub: true,
                      },
                    }
                  );
                }

                if (info) {
                  gsap.from(info, {
                    y: 40,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { ...trig, start: "left 85%" },
                  });
                }
              });

              // Red "View" bubble that follows the mouse over project photos
              const cursor = cursorRef.current;
              if (cursor && window.matchMedia("(hover: hover)").matches) {
                gsap.set(cursor, { scale: 0, opacity: 0 });
                const xTo = gsap.quickTo(cursor, "x", { duration: 0.5, ease: "power3.out" });
                const yTo = gsap.quickTo(cursor, "y", { duration: 0.5, ease: "power3.out" });
                const move = (e: MouseEvent) => {
                  xTo(e.clientX);
                  yTo(e.clientY);
                };
                const show = () =>
                  gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
                const hide = () =>
                  gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3, ease: "power3.out", overwrite: "auto" });

                const frames = gsap.utils.toArray<HTMLElement>(".project-image");
                window.addEventListener("mousemove", move);
                frames.forEach((f) => {
                  f.addEventListener("mouseenter", show);
                  f.addEventListener("mouseleave", hide);
                });
                cleanups.push(() => {
                  window.removeEventListener("mousemove", move);
                  frames.forEach((f) => {
                    f.removeEventListener("mouseenter", show);
                    f.removeEventListener("mouseleave", hide);
                  });
                });
              }
            }
          } else if (motion) {
            /* ---------- MOBILE: simple reveals while scrolling ---------- */
            cards.forEach((card) => {
              const frame = card.querySelector<HTMLElement>(".project-image");
              const tl = gsap.timeline({
                scrollTrigger: { trigger: card, start: "top 85%" },
              });
              if (frame) {
                tl.fromTo(
                  frame,
                  { clipPath: "inset(100% 0% 0% 0%)" },
                  { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power4.inOut" }
                );
              }
              tl.from(
                card.querySelector(".project-info"),
                { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" },
                0.4
              );
            });
          }

          return () => cleanups.forEach((fn) => fn());
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  /* Counter digit slides up each time the active project changes */
  useGSAP(
    () => {
      gsap.fromTo(
        ".counter-num",
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    },
    { dependencies: [active], scope: sectionRef }
  );

  /* ---------------------------------------------------------------- */
  /* MARKUP                                                            */
  /* ---------------------------------------------------------------- */
  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-[#111111] text-[#F5F5F5] md:flex md:h-screen md:flex-col md:overflow-hidden"
    >
      {/* HEADER */}
      <div className="container-main flex flex-col justify-between gap-6 pb-10 pt-28 md:flex-row md:items-end md:pb-4 md:pt-24">
        <h2 className="text-[clamp(3rem,7vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.07em]">
          <span className="reveal-line block overflow-hidden pb-[0.08em]">
            <span className="block">Work we’re proud of.</span>
          </span>
        </h2>

        <p className="max-w-xs text-base leading-7 text-[#999999]">
          Websites, apps, brand design and motion, built by students who sweat
          the small details.
        </p>
      </div>

      {/* TRACK */}
      <div className="flex-1 md:flex md:items-center">
        <div
          ref={trackRef}
          className="flex flex-col gap-16 px-5 pb-12 md:w-max md:flex-row md:items-center md:gap-[5vw] md:px-[6vw] md:pb-0"
        >
          {projects.map((project, i) => (
            <article
              key={project.number}
              className={`project-card shrink-0 md:w-[min(34vw,38vh)] md:min-w-[300px] ${
                i % 2 === 1 ? "md:translate-y-8" : "md:-translate-y-4"
              }`}
            >
              <TransitionLink
                href={`/work/${project.slug}`}
                label={project.title}
                className="project-image group relative block aspect-[4/5] overflow-hidden bg-[#1b1b1b] md:aspect-auto md:h-[min(46vh,50vw)]"
              >
                <div
                  className="project-image-inner absolute inset-y-0 -left-[12%] -right-[12%] bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  style={{ backgroundImage: `url("${project.image}")` }}
                />
                <span className="absolute left-5 top-5 text-sm font-medium text-white mix-blend-difference">
                  {project.number}
                </span>
                <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-[#E62929] text-[#080808] transition-transform duration-500 group-hover:rotate-45 md:hidden">
                  <ArrowUpRight size={22} />
                </span>
              </TransitionLink>

              <div className="project-info pt-5">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#E62929]">{project.category}</span>
                  <span className="text-[#999999]">{project.year}</span>
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-[-0.05em] md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-7 text-[#999999] md:line-clamp-2">
                  {project.description}
                </p>
              </div>
            </article>
          ))}

          {/* FINAL CARD */}
          <div className="shrink-0 bg-[#E62929] p-8 text-[#101010] md:flex md:h-[min(52vh,60vw)] md:w-[min(38vw,60vh)] md:min-w-[340px] md:flex-col md:justify-between md:p-10">
            <p className="text-base font-medium">Got an idea?</p>

            <h3 className="my-10 text-[clamp(2.75rem,5vw,5rem)] font-extrabold leading-[0.92] tracking-[-0.07em] md:my-0">
              Let’s build it together.
            </h3>

            <a
              href="#contact"
              className="group inline-flex w-fit items-center gap-4 rounded-full bg-[#101010] px-7 py-4 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a project
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* FOOTER: progress + counter */}
      <div className="container-main py-6 md:py-8">
        <div className="h-[2px] overflow-hidden bg-white/10">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-[#E62929]"
          />
        </div>

        <div className="mt-5 flex items-center justify-between text-sm text-[#999999]">
          <p className="hidden items-baseline gap-2 md:flex">
            <span className="block overflow-hidden text-2xl font-bold leading-none text-white">
              <span className="counter-num block">{pad(active + 1)}</span>
            </span>
            of {pad(total)} projects
          </p>
          <p className="md:hidden">{pad(total)} projects</p>
          <p className="hidden md:block">Keep scrolling to explore</p>
        </div>
      </div>

      {/* Cursor bubble (desktop with a mouse only) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 -ml-11 -mt-11 hidden h-[88px] w-[88px] place-items-center rounded-full bg-[#E62929] text-sm font-semibold text-white opacity-0 md:grid"
      >
        View
      </div>
    </section>
  );
}
"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Asterisk } from "lucide-react";

function Line({ children }: { children: ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className="hero-title-line block">{children}</span>
    </span>
  );
}

const SERVICES = [
  "Web Development",
  "App Development",
  "Graphics Designing",
  "UI/UX Designing",
  "Motion Graphics",
  "Video Editing",
  "SEO Optimization",
];

// fine film grain on top of everything in the hero: makes the dark feel richer
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---------------- 1. INTRO ----------------
           Waits for the preloader (if the page has one), otherwise plays at once. */
        const intro = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
          onComplete: () =>
            void gsap.set(".hero-row, .hero-cta, .hero-subtitle, .hero-description", {
              clearProps: "opacity,visibility,transform",
            }),
        });

        intro
          .from(".hero-rule", { scaleX: 0, duration: 0.8, ease: "power3.inOut" })
          .from(".hero-label-text", { opacity: 0, y: 12, duration: 0.6 }, "-=0.45")
          .from(".hero-title-line", { yPercent: 115, duration: 1.15, stagger: 0.12, ease: "power4.out" }, "-=0.35")
          .from(".hero-asterisk", { scale: 0, rotation: -180, duration: 1, ease: "back.out(1.7)" }, "-=0.7")
          .from(".hero-subtitle, .hero-description, .hero-cta", { opacity: 0, y: 24, duration: 0.8, stagger: 0.12 }, "-=0.75")
          .from(".hero-badge", { scale: 0, rotation: -90, duration: 0.9, ease: "back.out(1.6)" }, "-=0.55")
          .from(".hero-panel-head", { opacity: 0, y: 20, duration: 0.7 }, 0.95)
          .from(".hero-row", { opacity: 0, x: 40, duration: 0.8, stagger: 0.08 }, 1.05)
          .from(".row-line", { scaleX: 0, duration: 0.9, stagger: 0.08, ease: "power3.inOut" }, 1.05)
          .from(".hero-footer", { opacity: 0, y: 12, duration: 0.6 }, "-=0.5");

        let started = false;
        const play = () => {
          if (started) return;
          started = true;
          intro.play();
        };
        let safety: ReturnType<typeof setTimeout> | undefined;
        if (document.getElementById("preloader")) {
          window.addEventListener("preloader:reveal", play);
          safety = setTimeout(play, 9000);
        } else {
          play();
        }

        /* ---------------- 2. ALWAYS-ON MOTION ---------------- */
        gsap.to(".hero-asterisk-spin", { rotation: "+=360", duration: 14, ease: "none", repeat: -1 });
        gsap.to(".hero-badge-spin", { rotation: "+=360", duration: 18, ease: "none", repeat: -1 });
        gsap.to(".hero-glow", {
          x: "random(-70, 70)",
          y: "random(-50, 50)",
          scale: "random(0.9, 1.15)",
          duration: "random(7, 11)",
          ease: "sine.inOut",
          repeat: -1,
          repeatRefresh: true,
        });

        /* ---------------- 3. SCROLL: the content drifts up and softens ---------------- */
        gsap.to(".hero-content", {
          yPercent: -6,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });

        /* ---------------- 4. MOUSE: spotlight on the grid + magnetic button ---------------- */
        const cleanups: Array<() => void> = [];

        if (window.matchMedia("(hover: hover)").matches) {
          const pos = { x: hero.clientWidth * 0.7, y: hero.clientHeight * 0.3 };
          const apply = () => {
            hero.style.setProperty("--mx", `${pos.x}px`);
            hero.style.setProperty("--my", `${pos.y}px`);
          };
          apply();

          const onMove = (e: MouseEvent) => {
            const r = hero.getBoundingClientRect();
            gsap.to(pos, {
              x: e.clientX - r.left,
              y: e.clientY - r.top,
              duration: 0.9,
              ease: "power3.out",
              overwrite: true,
              onUpdate: apply,
            });
          };
          hero.addEventListener("mousemove", onMove);
          cleanups.push(() => hero.removeEventListener("mousemove", onMove));

          const cta = ctaRef.current;
          if (cta) {
            const xTo = gsap.quickTo(cta, "x", { duration: 0.5, ease: "power3.out" });
            const yTo = gsap.quickTo(cta, "y", { duration: 0.5, ease: "power3.out" });
            const move = (e: MouseEvent) => {
              const r = cta.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            cta.addEventListener("mousemove", move);
            cta.addEventListener("mouseleave", leave);
            cleanups.push(() => {
              cta.removeEventListener("mousemove", move);
              cta.removeEventListener("mouseleave", leave);
            });
          }
        }

        return () => {
          window.removeEventListener("preloader:reveal", play);
          if (safety) clearTimeout(safety);
          cleanups.forEach((fn) => fn());
        };
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  /* A red highlight slides between the service rows */
  function moveHighlight(row: HTMLElement) {
    const hl = highlightRef.current;
    if (!hl) return;
    if (Number(gsap.getProperty(hl, "opacity")) === 0) {
      gsap.set(hl, { y: row.offsetTop, height: row.offsetHeight });
    }
    gsap.to(hl, {
      y: row.offsetTop,
      height: row.offsetHeight,
      opacity: 1,
      duration: 0.4,
      ease: "power3.out",
      overwrite: "auto",
    });
  }

  function hideHighlight() {
    const hl = highlightRef.current;
    if (hl) gsap.to(hl, { opacity: 0, duration: 0.3, overwrite: "auto" });
  }

  return (
    <section
      ref={heroRef}
      id="home"
      style={{ "--mx": "70%", "--my": "30%" } as CSSProperties}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#080808] text-[#F5F5F5]"
    >
      <style>{`
        .hero-shimmer {
          background: linear-gradient(100deg, #E62929 0%, #E62929 38%, #ff8f80 50%, #E62929 62%, #E62929 100%);
          background-size: 260% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: hero-shimmer 5s ease-in-out infinite;
        }
        @keyframes hero-shimmer { 0% { background-position: 125% 0; } 100% { background-position: -125% 0; } }
        @media (prefers-reduced-motion: reduce) {
          .hero-shimmer { animation: none; background: none; color: #E62929; }
        }
      `}</style>

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-glow absolute -left-[15%] top-[15%] h-[500px] w-[500px] rounded-full bg-[#E62929]/15 blur-[150px]" />
        <div className="hero-glow absolute -right-[10%] bottom-0 h-[450px] w-[450px] rounded-full bg-[#E62929]/10 blur-[150px]" />

        {/* faint grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

        {/* the same grid, lit in red around the mouse */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(230,41,41,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(230,41,41,0.45)_1px,transparent_1px)] bg-[size:80px_80px] [-webkit-mask-image:radial-gradient(260px_circle_at_var(--mx)_var(--my),#000,transparent)] [mask-image:radial-gradient(260px_circle_at_var(--mx)_var(--my),#000,transparent)]" />

        {/* soft light under the mouse */}
        <div
          className="absolute -ml-[200px] -mt-[200px] hidden h-[400px] w-[400px] rounded-full bg-[#E62929]/[0.07] blur-[100px] md:block"
          style={{ left: "var(--mx)", top: "var(--my)" }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#080808]/80" />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      </div>

      {/* MAIN CONTENT */}
      <div className="hero-content container-main relative flex flex-1 flex-col justify-center py-20 md:py-24">

        {/* TAGLINE */}
        <div className="mb-8 flex items-center gap-3 md:mb-10">
          <span className="hero-rule h-[2px] w-7 origin-left bg-[#E62929]" />

          <p className="hero-label-text text-[11px] font-semibold tracking-[0.24em] text-white/55 md:text-xs">
            DESIGN <span className="text-[#E62929]">·</span> DEVELOP{" "}
            <span className="text-[#E62929]">·</span> GROW
          </p>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid min-w-0 items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:gap-16 xl:gap-24">

          {/* LEFT SIDE */}
          <div className="min-w-0">

            <h1 className="text-[clamp(3.3rem,7vw,7.5rem)] font-medium leading-[0.96] tracking-[-0.065em]">
              <Line>Your Creative</Line>
              <Line>Digital</Line>
              <Line>
                <span className="hero-shimmer">Partner</span>
                <span className="hero-asterisk ml-1 inline-block align-top text-[#E62929]">
                  <span className="hero-asterisk-spin inline-block">
                    <Asterisk className="h-[0.38em] w-[0.38em]" />
                  </span>
                </span>
              </Line>
            </h1>

            <p className="hero-subtitle mt-7 max-w-xl text-xl font-medium leading-snug text-white/85 md:mt-9 md:text-2xl">
              Turning Ideas into Powerful Digital Experiences.
            </p>

            <p className="hero-description mt-4 max-w-md text-sm leading-7 text-white/45 md:text-base md:leading-8">
              We bring creativity and technology together to create digital
              solutions that make brands stand out and businesses grow.
            </p>

            {/* CTA + rotating badge */}
            <div className="hero-cta mt-8 flex items-center gap-8 md:mt-10">
              <a
                ref={ctaRef}
                href="#contact"
                className="group relative inline-flex items-center gap-5 overflow-hidden rounded-full bg-[#E62929] px-7 py-4 text-sm font-semibold transition-colors duration-300 hover:bg-[#F5F5F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E62929] md:px-8"
              >
                {/* Text colours sit on the inner spans so a global link colour can't override them */}
                <span className="relative text-[#fafafa] transition-colors duration-300 group-hover:text-[#080808]">
                  {`Let's Create Something Great Together`}
                </span>

                <span className="relative grid h-8 w-8 place-items-center rounded-full bg-black/20 text-[#fafafa] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#E62929] group-hover:text-[#fafafa]">
                  <ArrowUpRight size={18} />
                </span>
              </a>

              <a
                href="#contact"
                aria-label="Contact us"
                className="hero-badge group relative hidden h-28 w-28 flex-none place-items-center md:grid"
              >
                <svg viewBox="0 0 120 120" className="hero-badge-spin absolute inset-0 h-full w-full text-white/70" aria-hidden="true">
                  <defs>
                    <path id="hero-badge-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                  </defs>
                  <text fontSize="10.5" letterSpacing="2" className="fill-current" textLength="284" lengthAdjust="spacing">
                    <textPath href="#hero-badge-path">LET&apos;S TALK • LET&apos;S TALK • LET&apos;S TALK •</textPath>
                  </text>
                </svg>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#E62929] text-[#fafafa] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </div>

          </div>

          {/* RIGHT SIDE: SERVICES */}
          <div id="hero-services" className="relative min-w-0">
            <div className="hero-panel-head mb-1 flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-white">WHAT WE DO</p>
                <p className="mt-1 text-[11px] text-white/35">Creative solutions for your next big idea.</p>
              </div>

              <span className="text-[11px] tracking-wider text-[#E62929]">01 — 07</span>
            </div>

            <div ref={listRef} className="relative flex flex-col" onMouseLeave={hideHighlight}>
              {/* sliding highlight */}
              <span
                ref={highlightRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 w-full border-l-2 border-[#E62929] bg-[#E62929]/10 opacity-0"
              />

              {SERVICES.map((service, index) => (
                <a
                  key={service}
                  href="#contact"
                  onMouseEnter={(e) => moveHighlight(e.currentTarget)}
                  onFocus={(e) => moveHighlight(e.currentTarget)}
                  onBlur={hideHighlight}
                  className="hero-row group relative flex min-h-[59px] items-center justify-between py-3 pl-1 pr-1 focus-visible:outline-none"
                >
                  <div className="flex items-center gap-5">
                    <span className="w-5 text-[10px] tabular-nums text-[#E62929]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-base font-medium text-white/75 transition-all duration-300 group-hover:translate-x-2 group-hover:text-white">
                      {service}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-white/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E62929]"
                  />

                  {/* bottom line draws itself in */}
                  <span className="row-line absolute bottom-0 left-0 h-px w-full origin-left bg-white/15" />
                </a>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E62929]" />
              <p className="text-[11px] tracking-wide text-white/35">
                One creative team. Multiple possibilities.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div className="hero-footer relative border-t border-white/10">
        <div className="container-main flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center">
          <p className="text-sm font-bold tracking-[0.2em] text-white">
            NEXTIVITY<span className="text-[#E62929]">.</span>
          </p>

          <p className="text-xs tracking-wide text-white/40 md:text-sm">Your Growth, Our Creativity.</p>

          <a
            href="#work"
            className="group flex items-center gap-2 text-xs text-white/40 transition-colors hover:text-white"
          >
            Explore our work
            <ArrowUpRight
              size={14}
              className="text-[#E62929] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
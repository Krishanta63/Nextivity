"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Asterisk } from "lucide-react";
import Link from "next/link"


function Line({ children }: { children: ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.05em]">
      <span className="hero-title-line block">{children}</span>
    </span>
  );
}

const SERVICES = [
  { name: "Web Development", tag: "Full-Stack" },
  { name: "App Development", tag: "iOS & Android" },
  { name: "Graphics Designing", tag: "Brand Identity" },
  { name: "UI/UX Designing", tag: "Product" },
  { name: "Motion Graphics", tag: "3D & 2D" },
  { name: "Video Editing", tag: "Commercial" },
  { name: "SEO Optimization", tag: "Growth" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      const mm = gsap.matchMedia();

      const q = gsap.utils.selector(hero);

      const titleLines = q(".hero-title-line");
      const lead = q(".hero-lead");
      const cta = q(".hero-cta");
      const services = q(".hero-service");
      const footer = q(".hero-footer");
      const asterisk = q(".hero-asterisk");

      // Default visible state
      gsap.set([...titleLines, ...lead, ...cta, ...services, ...footer], {
        clearProps: "all",
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set([...lead, ...cta, ...footer], {
          autoAlpha: 0,
          y: 16,
        });

        gsap.set(titleLines, { yPercent: 110 });
        gsap.set(services, { autoAlpha: 0, y: 10 });

        gsap.to(asterisk, {
          rotation: 360,
          duration: 20,
          repeat: -1,
          ease: "none",
        });

        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        intro
          .to(titleLines, {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.09,
          })
          .to(
            services,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.05,
            },
            "-=0.5"
          )
          .to(lead, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.45")
          .to(cta, { autoAlpha: 1, y: 0, duration: 0.45 }, "-=0.3")
          .to(footer, { autoAlpha: 1, y: 0, duration: 0.4 }, "-=0.2");
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-svh flex-col justify-between bg-[#080808] text-[#F5F5F5]"
    >
      {/* MAIN CONTENT */}
      <div className="container-main relative flex flex-1 flex-col justify-center py-8 md:py-10 lg:py-12">
        <div className="grid min-w-0 items-end gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:gap-12 xl:gap-16">
          {/* LEFT SIDE */}
          <div className="min-w-0">
            <h1 className="text-[clamp(2.5rem,5.4vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.055em]">
              <Line>Your Creative</Line>
              <Line>Digital</Line>
              <Line>
                <span className="text-[#E62929]">
                  Partner
                  <Asterisk className="hero-asterisk ml-1.5 inline-block h-[0.34em] w-[0.34em] align-top" />
                </span>
              </Line>
            </h1>

            <p className="hero-lead mt-5 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base md:mt-6">
              <span className="font-medium text-white">
                Turning ideas into powerful digital experiences.
              </span>{" "}
              We bring creativity and technology together to make brands stand
              out and businesses grow.
            </p>

            {/* DUAL CTA */}
            <div className="hero-cta mt-6 flex flex-wrap items-center gap-5 md:mt-7">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full border border-[#E62929] bg-[#E62929] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#080808]!"
              >
                <span className="text-inherit!">Start a Project</span>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href="#work"
                className="group inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-medium text-white/75 transition-colors duration-300 hover:border-[#E62929] hover:text-white"
              >
                <span>View Our Work</span>
                <ArrowUpRight
                  size={14}
                  className="text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E62929]"
                />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: COMPACT SERVICES LIST */}
          <div id="services" className="min-w-0">
            <div className="mb-2 flex items-baseline justify-between border-b border-white/15 pb-2">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-white/85">
                WHAT WE DO
              </p>
              <span className="text-[11px] tabular-nums tracking-wider text-white/35">
                01 — 07
              </span>
            </div>

            <div className="flex flex-col">
              {SERVICES.map((service, index) => (
                <a
                  key={service.name}
                  href="#contact"
                  className="hero-service group flex items-center justify-between border-b border-white/10 py-2.5 transition-colors duration-300 hover:border-[#E62929]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-5 text-[11px] tabular-nums text-[#E62929]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-medium tracking-tight text-white/75 transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-white">
                      {service.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden text-[11px] text-white/30 transition-colors group-hover:text-white/60 sm:inline-block">
                      {service.tag}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E62929]"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BAR */}
      <div className="hero-footer shrink-0 border-t border-white/10">
        <div className="container-main flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center">
          <p className="text-sm font-bold tracking-[0.22em] text-white">
            NEXTIVITY<span className="text-[#E62929]">.</span>
          </p>

          <p className="text-xs tracking-wide text-white/40">
            Your Growth, Our Creativity.
          </p>

          <a
            href="#work"
            className="group flex items-center gap-2 text-xs text-white/45 transition-colors hover:text-white"
          >
            Scroll to explore
            <ArrowUpRight
              size={14}
              className="text-[#E62929] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
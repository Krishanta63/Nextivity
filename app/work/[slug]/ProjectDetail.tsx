
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import type { Project } from "@/data/projects";
import { TransitionLink } from "@/components/animations/PageTransition";

type Props = {
  project: Project;
};

export default function ProjectDetail({ project }: Props) {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      tl.from(".detail-back", {
        y: 20,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".detail-number",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".detail-title",
          {
            yPercent: 110,
            opacity: 0,
            duration: 1.1,
          },
          "-=0.4"
        )
        .from(
          ".detail-meta",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
          },
          "-=0.5"
        )
        .from(
          ".detail-hero-image",
          {
            scale: 1.12,
            opacity: 0,
            duration: 1.3,
          },
          "-=0.4"
        );

      gsap.utils.toArray<HTMLElement>(".detail-reveal").forEach((element) => {
        gsap.from(element, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <main
      ref={pageRef}
      className="min-h-screen bg-[#080808] text-[#F5F5F5] overflow-hidden"
    >
      {/* HEADER */}
      <div className="container-main pt-8">
        <div className="flex items-center justify-between">
          <Link
            href="/#work"
            className="detail-back flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-[#999999] hover:text-[#E62929] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to selected work
          </Link>

          <span className="detail-back text-xs font-bold tracking-tight">
            NEXTIVITY<span className="text-[#E62929]">.</span>
          </span>
        </div>
      </div>

      {/* PROJECT INTRO */}
      <section className="container-main pt-24 md:pt-36 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-5xl">
            <div className="overflow-hidden">
              <h1 className="detail-title text-[clamp(3.5rem,11vw,10rem)] leading-[0.82] font-extrabold tracking-[-0.09em]">
                {project.title}
                <span className="text-[#E62929]">.</span>
              </h1>
            </div>
          </div>

          <div className="detail-meta flex flex-col gap-3 md:min-w-55">
            <p className="section-label">PROJECT CATEGORY</p>
            <p className="text-sm text-[#F5F5F5]">{project.category}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 border-t border-white/10 pt-7">
          <div className="detail-meta">
            <p className="section-label mb-3">PROJECT YEAR</p>
            <p className="text-sm">{project.year}</p>
          </div>

          <div className="detail-meta">
            <p className="section-label mb-3">PROJECT TYPE</p>
            <p className="text-sm">Concept Project</p>
          </div>

          <div className="detail-meta col-span-2 md:col-span-1">
            <p className="section-label mb-3">NEXTIVITY</p>
            <p className="text-sm">NEXTIVITY®</p>
          </div>
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="container-main">
        <div className="detail-hero-image relative overflow-hidden aspect-4/3 md:aspect-16/8 bg-[#202820]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${project.image}")`,
            }}
          />

          <div className="absolute inset-0 bg-black/10" />

          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
            <span className="bg-[#E62929] text-[#080808] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em]">
              {project.title}
            </span>
          </div>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="container-main py-28 md:py-40">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
          <div className="detail-reveal">
            <p className="section-label text-[#E62929]">
              THE OVERVIEW
            </p>
          </div>

          <div className="detail-reveal">
            <h2 className="text-[clamp(2rem,5vw,4.5rem)] font-bold tracking-[-0.07em] leading-[1.05]">
              {project.description}
            </h2>

            <p className="mt-10 max-w-2xl text-sm md:text-base text-[#999999] leading-8">
              {project.overview}
            </p>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 inline-flex items-center gap-5 border-b border-[#E62929] pb-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:text-[#E62929]"
              >
                Visit live website

                <ArrowUpRight
                  size={20}
                  className="text-[#E62929] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* CHALLENGE AND SOLUTION */}
      <section className="bg-[#111111] py-24 md:py-32">
        <div className="container-main grid md:grid-cols-2 gap-16">
          <div className="detail-reveal">
            <p className="section-label text-[#E62929] mb-8">
               THE CHALLENGE
            </p>

            <h3 className="text-3xl md:text-5xl font-bold tracking-[-0.07em] mb-7">
              WHAT NEEDED TO BE SOLVED.
            </h3>

            <p className="text-sm leading-8 text-[#999999] max-w-lg">
              {project.challenge}
            </p>
          </div>

          <div className="detail-reveal">
            <p className="section-label text-[#E62929] mb-8">
               THE APPROACH
            </p>

            <h3 className="text-3xl md:text-5xl font-bold tracking-[-0.07em] mb-7">
              THE CREATIVE DIRECTION.
            </h3>

            <p className="text-sm leading-8 text-[#999999] max-w-lg">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-main py-28 md:py-36">
        <div className="detail-reveal">
          <p className="section-label text-[#E62929] mb-10">
             WHAT WE EXPLORED
          </p>

          <h2 className="text-4xl md:text-7xl font-extrabold tracking-[-0.08em] mb-14">
            SERVICES<span className="text-[#E62929]">.</span>
          </h2>
        </div>

        <div className="border-t border-white/15">
          {project.services.map((service, index) => (
            <div
              key={service}
              className="detail-reveal flex justify-between items-center py-7 border-b border-white/15"
            >
              <div className="flex items-center gap-8">
                <span className="text-xs text-[#999999]">
                  0{index + 1}
                </span>

                <h3 className="text-xl md:text-3xl font-semibold tracking-tight">
                  {service}
                </h3>
              </div>

              <ArrowUpRight className="text-[#E62929]" />
            </div>
          ))}
        </div>
      </section>

      {/* NEXT PROJECT CTA */}
      <section className="bg-[#E62929] text-[#080808] py-24 md:py-32">
        <div className="container-main">
          <p className="section-label mb-8">HAVE SOMETHING IN MIND?</p>

          <h2 className="text-[clamp(3.5rem,10vw,9rem)] leading-[0.85] font-extrabold tracking-[-0.09em]">
            {`LET'S CREATE`}
            <br />
            SOMETHING NEXT.
          </h2>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-10 mt-16">
            <TransitionLink
              href="/contact"
              label="Contact Us"
              className="group inline-flex items-center gap-3 rounded-full border border-[#E62929] bg-[#E62929] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#080808]!"
            >
              <span className="text-inherit!">Start a Project</span>

              <ArrowUpRight
                size={16}
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </TransitionLink>

            <Link
              href="/#work"
              className="flex items-center gap-3 text-xs uppercase tracking-[0.15em]"
            >
              <ArrowDown size={16} />
              Explore more projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

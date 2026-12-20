
"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siNodedotjs,
  siFigma,
  siBlender,
  siFlutter,
} from "simple-icons";

const tools = [
  { icon: siReact, name: "REACT", category: "FRONTEND DEVELOPMENT" },
  { icon: siNextdotjs, name: "NEXT.JS", category: "WEB DEVELOPMENT" },
  { icon: siTypescript, name: "TYPESCRIPT", category: "PROGRAMMING" },
  { icon: siJavascript, name: "JAVASCRIPT", category: "PROGRAMMING" },
  { icon: siTailwindcss, name: "TAILWIND CSS", category: "WEB DESIGN" },
  { icon: siNodedotjs, name: "NODE.JS", category: "BACKEND DEVELOPMENT" },
  { icon: siFigma, name: "FIGMA", category: "UI / UX DESIGN" },
  { icon: siBlender, name: "BLENDER", category: "3D DESIGN" },
  { icon: siFlutter, name: "FLUTTER", category: "MOBILE DEVELOPMENT" },
];

export default function HeroVisual() {
  const container = useRef<HTMLDivElement>(null);
  const [activeTool, setActiveTool] = useState(0);

  useGSAP(
    () => {
      const logo = container.current?.querySelector(".hero-main-logo");

      if (!logo) return;

      // Initial state
      gsap.set(logo, {
        autoAlpha: 0,
        scale: 0.75,
        y: 25,
      });

      const logoTimeline = gsap.timeline({
        repeat: -1,
      });

      tools.forEach((_, index) => {
        logoTimeline
          .call(() => {
            setActiveTool(index);
          })
          .fromTo(
            logo,
            {
              autoAlpha: 0,
              scale: 0.75,
              rotate: index % 2 === 0 ? -12 : 12,
              y: 25,
            },
            {
              autoAlpha: 1,
              scale: 1,
              rotate: 0,
              y: 0,
              duration: 0.7,
              ease: "back.out(1.7)",
            }
          )
          .to({}, { duration: 1.8 })
          .to(logo, {
            autoAlpha: 0,
            scale: 0.8,
            rotate: index % 2 === 0 ? 12 : -12,
            y: -20,
            duration: 0.45,
            ease: "power2.in",
          });
      });

      // Orbit rotation
      gsap.to(".identity-orbit", {
        rotate: 360,
        duration: 30,
        repeat: -1,
        ease: "none",
      });

      // Floating decorative cross
      gsap.to(".identity-decoration", {
        y: -12,
        rotate: 45,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Decorative orbit dots
      gsap.to(".identity-dot", {
        scale: 1.5,
        opacity: 0.5,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
        ease: "sine.inOut",
      });

      return () => {
        logoTimeline.kill();
      };
    },
    { scope: container }
  );

  const currentTool = tools[activeTool];

  return (
    <div
      ref={container}
      className="hero-identity relative mx-auto aspect-square w-full max-w-[420px] overflow-visible"
      aria-label="Creative software and technology showcase"
    >

      {/* OUTER ROTATING ORBIT */}
      <div className="identity-orbit absolute inset-[5%] rounded-full border border-dashed border-white/15">

        <span className="identity-dot absolute left-[10%] top-[20%] h-3 w-3 rounded-full bg-[#E62929] shadow-[0_0_20px_#E62929]" />

        <span className="identity-dot absolute bottom-[12%] right-[15%] h-2 w-2 rounded-full bg-white" />

      </div>

      {/* INNER ORBIT */}
      <div className="absolute inset-[17%] rounded-full border border-white/10" />

      {/* TOP LABEL */}
      <div className="absolute left-[10%] top-[8%] z-10 flex items-center gap-2">

        <span className="h-1.5 w-1.5 rounded-full bg-[#E62929]" />

        <span className="text-[8px] tracking-[0.2em] text-white/40">
          CREATIVE TECHNOLOGY
        </span>

      </div>

      {/* DECORATIVE CROSS */}
      <div className="identity-decoration absolute right-[9%] top-[10%] z-10 text-3xl font-light text-[#E62929]">
        +
      </div>

      {/* CENTER STAGE */}
      <div className="absolute inset-x-[10%] top-[17%] bottom-[25%] flex flex-col items-center justify-center">

        {/* ANIMATED LOGO */}
        <div className="hero-main-logo flex w-full flex-col items-center">

          {/* LOGO CARD */}
          <div className="hero-logo-card flex aspect-square w-[55%] items-center justify-center rounded-[28px] border border-white/15 bg-[#151515] shadow-[0_20px_80px_rgba(230,41,41,0.13)]">

            <svg
              viewBox="0 0 24 24"
              className="h-[48%] w-[48%]"
              aria-hidden="true"
            >
              <path
                d={currentTool.icon.path}
                fill={`#${currentTool.icon.hex}`}
              />
            </svg>

          </div>

          {/* TOOL NAME */}
          <div className="mt-5 w-full text-center">

            <h2 className="text-xl font-black tracking-[0.18em] text-white md:text-2xl">
              {currentTool.name}
            </h2>

            <p className="mt-2 text-[8px] tracking-[0.22em] text-white/40 md:text-[9px]">
              {currentTool.category}
            </p>

          </div>

        </div>

      </div>

      {/* DECORATIVE CIRCLE */}
      <div className="absolute bottom-[28%] left-[8%] h-5 w-5 rounded-full border border-[#E62929]/60" />

      {/* HORIZONTAL INFORMATION LINE */}
      <div className="identity-bottom absolute bottom-[5%] left-[9%] right-[9%] z-20">

        <div className="h-px w-full bg-white/20" />

        <div className="flex items-center justify-between gap-3 pt-4">

          {/* LEFT INFORMATION */}
          <div className="min-w-0">

            <p className="whitespace-nowrap text-[8px] font-medium tracking-[0.16em] text-white/55 md:text-[9px]">
              TOOLS WE CREATE WITH
            </p>

            <p className="mt-1 whitespace-nowrap text-[7px] tracking-[0.16em] text-white/30">
              CREATIVE TECHNOLOGY
            </p>

          </div>

          {/* RIGHT COUNTER */}
          <div className="shrink-0 text-right">

            <span className="text-xs font-bold tracking-wider text-[#E62929]">
              {String(activeTool + 1).padStart(2, "0")}
              <span className="mx-1 text-white/30">/</span>
              {String(tools.length).padStart(2, "0")}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

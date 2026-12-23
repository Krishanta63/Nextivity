"use client";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiFlutter,
  SiFigma,
  SiBlender,
  SiGreensock,
} from "react-icons/si";
import { Exo_2 } from "next/font/google";
import PreLoader from "@/components/layout/PreLoader";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Protfolio";
import Team from "@/components/sections/Team";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

gsap.registerPlugin(ScrollTrigger);

const exo = Exo_2({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

/* ------------------------------------------------------------------
 * EDIT THESE
 * ------------------------------------------------------------------ */
const BRAND = "Your Studio";
const HEADLINE_1 = "Building";
const HEADLINE_2 = "The Future Of";
const WORD_START = "Creat"; // + "ivity"
const BRAND_PREFIX = "Next"; // "Creat" turns into this -> "Next ivity"
const WORD_END = "Students"; // second word swap, then it zooms to fill the screen
const PIN_LENGTH = "+=1000%"; // scroll distance of the whole effect (bigger = slower)

// Tech we use: they appear one by one around the circle, and the centre logo changes with each.
// Swap, add or remove entries freely (keep 6-10 for the best spacing).
const LOGOS: { name: string; Icon: IconType; color: string }[] = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Flutter", Icon: SiFlutter, color: "#47C5FB" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  // { name: "Blender", Icon: SiBlender, color: "#F5792A" },
  // { name: "GSAP", Icon: SiGreensock, color: "#88CE02" },
];

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  /* ------------------------------------------------------------------
   * 1. Loader counter -> wipe up -> hero intro
   * ------------------------------------------------------------------ */
  // useGSAP(
  //   () => {
  //     const loader = loaderRef.current;
  //     if (!loader) return;

  //     if (reduced()) {
  //       gsap.set(loader, { display: "none" });
  //       return;
  //     }

  //     const intro = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
  //     intro
  //       .from(".nav-item", { y: -20, opacity: 0, duration: 1, stagger: 0.1 })
  //       .from(
  //         ".hero-reveal",
  //         { yPercent: 110, duration: 1.3, stagger: 0.14 },
  //         "-=0.7"
  //       )
  //       .from(
  //         ".card-intro",
  //         { y: 140, opacity: 0, scale: 0.86, duration: 1.6, ease: "power4.out" },
  //         "-=0.9"
  //       )
  //       .from(".chev-wrap", { opacity: 0, y: -10, duration: 0.8 }, "-=0.6");

  //     const count = { v: 0 };
  //     gsap
  //       .timeline()
  //       .to(count, {
  //         v: 100,
  //         duration: 2.2,
  //         ease: "power2.inOut",
  //         onUpdate: () => {
  //           if (counterRef.current) counterRef.current.textContent = String(Math.round(count.v));
  //         },
  //       })
  //       .to(".loader-meta", { opacity: 0, duration: 0.3 })
  //       .to(loader, { yPercent: -100, duration: 1, ease: "power4.inOut" })
  //       .add(() => intro.play(), "-=0.5")
  //       .set(loader, { display: "none" });
  //   },
  //   { scope: container }
  // );

  /* ------------------------------------------------------------------
   * 2. Ambient motion + the pinned scroll sequence
   * ------------------------------------------------------------------ */
  useGSAP(
    () => {
      // Resting tilt of the glass card (always on)
      gsap.set(".card-float", {
        rotationZ: -3,
        rotationX: 6,
        rotationY: -5,
        transformPerspective: 1100,
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Glows drift slowly
        gsap.to(".hero-glow", {
          x: "random(-90, 90)",
          y: "random(-40, 40)",
          scale: "random(0.9, 1.15)",
          duration: "random(7, 11)",
          ease: "sine.inOut",
          repeat: -1,
          repeatRefresh: true,
        });

        // Card bobs gently
        gsap.to(".card-float", { y: -10, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(".card-streak", {
          opacity: 0.35,
          scaleX: 0.8,
          duration: 2.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        /* ----- Pinned sequence ----- */
        const q = gsap.utils.selector(document.getElementById("home") as HTMLElement);
        const el = (s: string) => q(s)[0] as HTMLElement;
        const stack = el(".word-stack");
        const wordA = el(".word-a");
        const wordB = el(".word-b");
        const prefix = el(".prefix");
        const creat = el(".creat");
        const brand = el(".brand-prefix");
        const ivity = el(".ivity");
        const w = (n: HTMLElement) => n.offsetWidth;
        const gap = () => parseFloat(getComputedStyle(wordA).fontSize) * 0.2;

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: PIN_LENGTH,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 10, // measured before the pins in Portfolio etc.
          },
        });

        tl.to({}, { duration: 0.4 })
          .to(".chev-wrap", { opacity: 0, duration: 0.3, ease: "none" }, 0.05)

          // Swap 1: Creat -> brand prefix ("Next ivity")
          .addLabel("swap1")
          .to(".hero-lines", { opacity: 0.12, y: -40, filter: "blur(6px)", duration: 1, ease: "none" }, "swap1")
          .to(creat, { yPercent: -110, duration: 1 }, "swap1")
          .fromTo(brand, { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 1 }, "swap1")
          .fromTo(prefix, { width: () => w(creat) }, { width: () => w(brand), duration: 1 }, "swap1")
          .fromTo(wordA, { columnGap: "0em" }, { columnGap: "0.2em", duration: 1 }, "swap1")
          .to(".card-zoom", { rotation: 2.5, duration: 1 }, "swap1")
          .to({}, { duration: 0.5 })

          // Swap 2: "Next ivity" -> second word
          .addLabel("swap2")
          .to(wordA, { yPercent: -110, duration: 1 }, "swap2")
          .fromTo(wordB, { yPercent: 110, opacity: 1 }, { yPercent: 0, duration: 1 }, "swap2")
          .fromTo(
            stack,
            { width: () => w(brand) + w(ivity) + gap() },
            { width: () => w(wordB), duration: 1, immediateRender: false },
            "swap2"
          )
          .to(".card-zoom", { rotation: -1.5, duration: 1 }, "swap2")
          .to({}, { duration: 0.5 })

          // Zoom: the word gets bigger and bigger until it fills the screen
          .addLabel("zoom")
          .to(".card-chrome, .card-glow", { opacity: 0, duration: 0.4, ease: "none" }, "zoom")
          .to(".card-zoom", { rotation: 0, duration: 0.6 }, "zoom")
          .to(".card-zoom", { scale: 26, duration: 2, ease: "power3.in" }, "zoom")
          .to(".hero-flood", { opacity: 1, duration: 1, ease: "power1.in" }, "zoom+=0.9")
          // the word fades out little by little while it grows
          .to(".card-zoom", { opacity: 0, duration: 1.7, ease: "none" }, "zoom+=0.3")

          // short pause on the gradient (1-2 scrolls), then the tech stage begins
          .to({}, { duration: 0.5 })
          .addLabel("tech");

        /* ----- Tech stage: circle grows, logos appear one by one, centre logo keeps changing ----- */
        const T = tl.labels.tech;
        const chips = gsap.utils.toArray<HTMLElement>(".tech-chip");
        const centers = gsap.utils.toArray<HTMLElement>(".center-logo");
        const stageEnd = T + 1.3 + (chips.length - 1) * 0.75 + 0.5;
        const ORBIT = 70; // degrees the ring turns while you scroll

        tl.fromTo(".tech-bg", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "none" }, T)
          .fromTo(".tech-stage", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, T + 0.2)
          .fromTo(".tech-title", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, T + 0.4)
          .fromTo(".tech-disc", { scale: 0 }, { scale: 1, duration: 1.4, ease: "power3.out" }, T + 0.2)
          .fromTo(".tech-ring", { scale: 0.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.3, ease: "power3.out" }, T + 0.2)
          .fromTo(".tech-ring2", { scale: 0.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.3, ease: "power3.out" }, T + 0.45)
          .fromTo(".tech-center", { scale: 0 }, { scale: 1, duration: 0.9, ease: "back.out(1.6)" }, T + 0.5)
          .fromTo(".tech-orbit", { rotation: 0 }, { rotation: ORBIT, duration: stageEnd - (T + 1), ease: "none" }, T + 1)
          .fromTo(".chip-upright", { rotation: 0 }, { rotation: -ORBIT, duration: stageEnd - (T + 1), ease: "none" }, T + 1);

        chips.forEach((chip, i) => {
          const t = T + 1.3 + i * 0.75;
          tl.fromTo(chip, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.8)" }, t);
          if (i > 0) {
            tl.to(centers[i - 1], { opacity: 0, scale: 0.6, duration: 0.35, ease: "power2.in" }, t);
          }
          tl.fromTo(
            centers[i],
            { opacity: 0, scale: 0.6 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" },
            t + (i === 0 ? 0 : 0.15)
          );
        });

        tl.to({}, { duration: 0.6 }, "+=0.2"); // hold on the last logo before the pin releases

        // Re-measure once fonts, images and the other sections have settled,
        // so every pin below the hero starts in the right place
        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh);
        const settle = window.setTimeout(refresh, 800);
        return () => {
          window.removeEventListener("load", refresh);
          window.clearTimeout(settle);
        };
      });

      return () => mm.revert();
    },
    { scope: container }
  );

  /* ------------------------------------------------------------------
   * 3. Pointer tilt on the glass card (mouse only)
   * ------------------------------------------------------------------ */
  useEffect(() => {
    if (reduced() || !window.matchMedia("(pointer: fine)").matches) return;

    const hero = document.getElementById("home");
    const card = container.current?.querySelector<HTMLElement>(".card-float");
    const lines = container.current?.querySelector<HTMLElement>(".hero-lines");
    if (!hero || !card || !lines) return;

    const rx = gsap.quickTo(card, "rotationX", { duration: 1, ease: "power3.out" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 1, ease: "power3.out" });
    const lx = gsap.quickTo(lines, "x", { duration: 1.2, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ry(-5 + nx * 14);
      rx(6 - ny * 12);
      lx(nx * -18);
    };
    const leave = () => {
      ry(-5);
      rx(6);
      lx(0);
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  const wrap = "mx-auto w-full max-w-[1500px] px-6 md:px-10";

  return (
    <main ref={container} className={`${exo.className} min-h-screen overflow-x-clip bg-black text-white`}>
      <style>{`
        .g-warm { background: linear-gradient(90deg,#f47b2a,#dc8a72); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .g-cool { background: linear-gradient(90deg,#b88aa6,#7380e6); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .g-full { background: linear-gradient(90deg,#f47b2a,#c47a9a 50%,#6f7be8); -webkit-background-clip: text; background-clip: text; color: transparent; }
        @keyframes chev { 0% { opacity: 0; transform: translateY(-5px); } 40% { opacity: 1; } 100% { opacity: 0; transform: translateY(6px); } }
        .chev { animation: chev 1.9s ease-in-out infinite; }
        .chev:nth-child(2) { animation-delay: .2s; }
        .chev:nth-child(3) { animation-delay: .4s; }
        @media (prefers-reduced-motion: reduce) { .chev { animation: none; opacity: .7; } }
      `}</style>

      <SmoothScroll />
      <CustomCursor />

      {/* LOADER */}
      {/* <div
        ref={loaderRef}
        className="fixed inset-0 z-[100] flex flex-col justify-between bg-black p-6 md:p-10"
      >
        <p className="loader-meta text-sm text-white/60">Warming up the studio</p>
        <div className="flex items-end gap-2">
          <span
            ref={counterRef}
            className="g-full text-[clamp(6rem,22vw,20rem)] font-light leading-[0.85] tabular-nums"
          >
            0
          </span>
          <span className="loader-meta g-full pb-2 text-3xl font-light md:text-5xl">%</span>
        </div>
      </div> */}
      <PreLoader />
      {/* HEADER */}
      <Navbar />

      {/* HERO */}
      <section id="home" className="relative h-svh overflow-hidden bg-black">
        {/* Glows */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="hero-glow absolute -bottom-[34%] left-[18%] h-[72%] w-[48%] rounded-full bg-[#ff5a1f] opacity-40 blur-[130px]" />
          <div className="hero-glow absolute -bottom-[38%] right-[-6%] h-[78%] w-[46%] rounded-full bg-[#3b2dff] opacity-35 blur-[140px]" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black to-transparent" />
        </div>

        {/* Flood the zoom ends in */}
        <div
          className="hero-flood pointer-events-none absolute inset-0 z-[5] opacity-0"
          style={{ background: "linear-gradient(135deg,#ff6a1a,#5b4bff)" }}
          aria-hidden
        />

        {/* TECH STAGE (appears after the zoom) */}
        <div
          className="tech-bg pointer-events-none absolute inset-0 z-[6] opacity-0"
          style={{ background: "radial-gradient(ellipse at 50% 60%, #14122b 0%, #07070d 60%, #030306 100%)" }}
          aria-hidden
        />
        <div
          className="tech-stage pointer-events-none absolute inset-0 z-[7] flex items-center justify-center opacity-0"
          style={{ "--r": "min(34vmin, 300px)" } as CSSProperties}
          aria-hidden
        >
          <p className="tech-title absolute top-[14%] text-sm text-white/55 md:text-base">Tools we build with</p>

          <div
            className="tech-disc absolute rounded-full"
            style={{
              width: "calc(var(--r) * 2)",
              height: "calc(var(--r) * 2)",
              background:
                "radial-gradient(closest-side, rgba(115,128,230,0.28), rgba(255,106,26,0.10) 65%, transparent)",
            }}
          />
          <div
            className="tech-ring absolute rounded-full border border-white/20"
            style={{ width: "calc(var(--r) * 2)", height: "calc(var(--r) * 2)" }}
          />

          {/* Ring that turns while you scroll, carrying the logos */}
          <div
            className="tech-orbit absolute"
            style={{ width: "calc(var(--r) * 2)", height: "calc(var(--r) * 2)" }}
          >
            <div className="tech-ring2 absolute inset-[-16%] rounded-full border border-dashed border-white/10" />
            {LOGOS.map(({ name, Icon, color }, i) => {
              const a = (360 / LOGOS.length) * i;
              return (
                <div
                  key={name}
                  className="absolute left-1/2 top-1/2 h-[clamp(3rem,9vmin,4.75rem)] w-[clamp(3rem,9vmin,4.75rem)]"
                  style={{
                    transform: `translate(-50%,-50%) rotate(${a}deg) translateY(calc(var(--r) * -1)) rotate(${-a}deg)`,
                  }}
                >
                  <div className="chip-upright h-full w-full">
                    <div className="tech-chip grid h-full w-full place-items-center rounded-full border border-white/20 bg-[#0d0d16] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                      <Icon className="h-[52%] w-[52%]" style={{ color }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Centre logo: swaps as you scroll */}
          <div
            className="tech-center relative grid place-items-center rounded-full border border-white/25 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
            style={{ width: "calc(var(--r) * 0.95)", height: "calc(var(--r) * 0.95)" }}
          >
            {LOGOS.map(({ name, Icon, color }) => (
              <div
                key={name}
                className="center-logo absolute inset-0 flex flex-col items-center justify-center gap-[6%] opacity-0"
              >
                <Icon style={{ color, width: "calc(var(--r) * 0.36)", height: "calc(var(--r) * 0.36)" }} />
                <span className="text-[clamp(0.7rem,1.7vmin,1rem)] font-medium text-white/80">{name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${wrap} relative z-10 flex h-full flex-col items-center justify-center pt-8 text-center`}>
          <h1 aria-label={`${HEADLINE_1} ${HEADLINE_2} ${WORD_START}ivity`}>
            <div aria-hidden>
              {/* Headline lines */}
              <div className="hero-lines text-[clamp(2.75rem,8.6vw,8.25rem)] font-light leading-[1.04] tracking-[-0.01em] text-[#b9b9b9]">
                <div className="overflow-hidden">
                  <div className="hero-reveal">{HEADLINE_1}</div>
                </div>
                <div className="overflow-hidden">
                  <div className="hero-reveal">{HEADLINE_2}</div>
                </div>
              </div>

              {/* Glass card with the changing word */}
              <div className="card-zoom relative mx-auto mt-[1.5vw] w-fit text-[clamp(2.5rem,7.4vw,7rem)]">
                <div className="card-intro">
                  <div className="card-float relative">
                    <div
                      className="card-chrome absolute inset-0 rounded-[0.32em] border border-white/25 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                    />
                    {/* Warm light streak along the card's lower edge */}
                    <div className="card-glow pointer-events-none absolute -bottom-3 left-[6%] h-6 w-[42%]">
                      <div className="card-streak h-full w-full rounded-full bg-[#ffb36b] opacity-70 blur-xl" />
                    </div>

                    <div className="card-content relative px-[0.5em] py-[0.16em]">
                      <div className="word-stack relative inline-block overflow-hidden align-top">
                        <div className="word-a flex whitespace-nowrap font-light leading-[1.1]">
                          <span className="prefix relative block shrink-0 overflow-hidden">
                            <span className="creat g-warm inline-block pb-[0.14em] pr-[0.04em]">{WORD_START}</span>
                            <span className="brand-prefix g-warm absolute left-0 top-0 inline-block pb-[0.14em] pr-[0.04em] opacity-0">
                              {BRAND_PREFIX}
                            </span>
                          </span>
                          <span className="ivity g-cool inline-block pb-[0.14em] pr-[0.04em]">ivity</span>
                        </div>
                        <div className="word-b g-full absolute left-0 top-0 inline-block whitespace-nowrap pb-[0.14em] pr-[0.04em] font-light leading-[1.1] opacity-0">
                          {WORD_END}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </h1>
        </div>

        {/* Scroll cue */}
        <div className="chev-wrap absolute inset-x-0 bottom-8 z-10 flex justify-center" aria-hidden>
          <div className="flex flex-col items-center gap-[2px]">
            {[0, 1, 2].map((i) => (
              <svg key={i} className="chev" width="16" height="9" viewBox="0 0 16 9" fill="none">
                <path d="M1 1l7 6.5L15 1" stroke="white" strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ))}
          </div>
        </div>
      </section>
      <About />

      <Services />
      <Portfolio />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}
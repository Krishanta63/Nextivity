"use client";

import { useRef, type CSSProperties } from "react";
import { TransitionLink } from "@/components/animations/PageTransition";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";


const PHOTO = "/images/about/Chiya.jpg"; // e.g. "/images/about/chiya.jpg"

const MARQUEE = ["FIVE FRIENDS", "ONE CUP", "ONE IDEA", "NEXTIVITY"];

export default function About() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---------------- 1. INTRO (plays on load, not after scrolling) ---------------- */
        const intro = gsap.timeline({
          paused: true,
          delay: 0.15,
          defaults: { ease: "power3.out" },
        });

        intro
          .from(".about-rule", { scaleX: 0, duration: 0.8, ease: "power3.inOut" })
          .from(".about-label, .about-number", { opacity: 0, y: 14, duration: 0.7, stagger: 0.1 }, "-=0.5")
          .from(
            ".about-line-inner",
            { yPercent: 120, rotateX: -18, transformOrigin: "bottom center", duration: 1.2, stagger: 0.15, ease: "power4.out" },
            "-=0.3"
          )
          .from(".about-description, .about-story-link", { opacity: 0, y: 26, duration: 0.8, stagger: 0.12 }, "-=0.7")
          .from(
            ".about-visual",
            { clipPath: "inset(100% 0% 0% 0% round 24px)", duration: 1.3, ease: "power4.inOut" },
            "-=0.6"
          )
          .from(".about-visual-inner", { scale: 1.15, duration: 1.6, ease: "power3.out" }, "<")
          .from(".about-caption", { opacity: 0, y: 14, duration: 0.7, stagger: 0.1 }, "-=0.6")
          .from(".about-marquee, .about-footer", { opacity: 0, y: 16, duration: 0.7, stagger: 0.1 }, "-=0.5");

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
        // steam rising from "CHIYA." and from the glass
        gsap.fromTo(
          ".about-steam-path",
          { strokeDashoffset: 38 },
          { strokeDashoffset: -100, duration: 2.8, ease: "sine.inOut", repeat: -1, repeatDelay: 0.2, stagger: 0.55 }
        );
        gsap.fromTo(
          ".about-steam-path",
          { opacity: 0 },
          { opacity: 0.9, duration: 1.4, ease: "sine.inOut", repeat: -1, yoyo: true, repeatDelay: 0.2, stagger: 0.55 }
        );

        // five friends orbit the cup
        const behind = root.querySelector<SVGGElement>(".about-orbit-behind");
        const front = root.querySelector<SVGGElement>(".about-orbit-front");
        const dots = gsap.utils.toArray<SVGCircleElement>(".about-dot", root);
        const place = (angle: number) => {
          dots.forEach((dot, i) => {
            const a = angle + (i * Math.PI * 2) / dots.length;
            const depth = (Math.sin(a) + 1) / 2; // 0 = far side, 1 = near side
            dot.setAttribute("cx", (200 + Math.cos(a) * 150).toFixed(1));
            dot.setAttribute("cy", (176 + Math.sin(a) * 46).toFixed(1));
            dot.setAttribute("r", (5 + depth * 4).toFixed(1));
            dot.setAttribute("opacity", (0.35 + depth * 0.65).toFixed(2));
            const target = Math.sin(a) < 0 ? behind : front;
            if (target && dot.parentNode !== target) target.appendChild(dot);
          });
        };
        const orbit = { a: 0 };
        place(0);
        gsap.to(orbit, { a: Math.PI * 2, duration: 24, ease: "none", repeat: -1, onUpdate: () => place(orbit.a) });

        // marquee
        gsap.to(".about-marquee-track", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });

        /* ---------------- 3. SCROLL ---------------- */
        // headline lines drift sideways in opposite directions
        const shift = [-7, 7, -4];
        gsap.utils.toArray<HTMLElement>(".about-shift", root).forEach((el, i) => {
          gsap.to(el, {
            xPercent: shift[i] ?? 0,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", end: "+=75%", scrub: true },
          });
        });
        // the picture moves slower than the page
        gsap.fromTo(
          ".about-visual-inner",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: ".about-visual", start: "top bottom", end: "bottom top", scrub: 1 },
          }
        );

        /* ---------------- 4. MOUSE ---------------- */
        const cleanups: Array<() => void> = [];
        if (window.matchMedia("(hover: hover)").matches) {
          const pos = { x: root.clientWidth * 0.7, y: root.clientHeight * 0.25 };
          const apply = () => {
            root.style.setProperty("--mx", `${pos.x}px`);
            root.style.setProperty("--my", `${pos.y}px`);
          };
          apply();
          const onMove = (e: MouseEvent) => {
            const r = root.getBoundingClientRect();
            gsap.to(pos, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.9, ease: "power3.out", overwrite: true, onUpdate: apply });
          };
          root.addEventListener("mousemove", onMove);
          cleanups.push(() => root.removeEventListener("mousemove", onMove));

          // magnetic "Discover our story" link
          const link = root.querySelector<HTMLElement>(".about-story-link");
          if (link) {
            const xTo = gsap.quickTo(link, "x", { duration: 0.5, ease: "power3.out" });
            const yTo = gsap.quickTo(link, "y", { duration: 0.5, ease: "power3.out" });
            const move = (e: MouseEvent) => {
              const r = link.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            link.addEventListener("mousemove", move);
            link.addEventListener("mouseleave", leave);
            cleanups.push(() => {
              link.removeEventListener("mousemove", move);
              link.removeEventListener("mouseleave", leave);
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
    { scope: pageRef }
  );

  return (
    <main
      ref={pageRef}
      id="about"
      style={{ "--mx": "70%", "--my": "25%" } as CSSProperties}
      className="about-page relative overflow-x-clip bg-[#080808] text-[#F5F5F5]"
    >
      {/* BACKGROUND: dot grid that lights up in red around the mouse */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1.4px)] bg-[size:30px_30px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(230,41,41,0.95)_1.2px,transparent_1.8px)] bg-[size:30px_30px] [-webkit-mask-image:radial-gradient(240px_circle_at_var(--mx)_var(--my),#000,transparent)] [mask-image:radial-gradient(240px_circle_at_var(--mx)_var(--my),#000,transparent)]" />
        <div className="absolute -right-[12%] top-[8%] h-[520px] w-[520px] rounded-full bg-[#E62929]/10 blur-[150px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#080808]" />
      </div>

      <section className="about-intro container-main relative pb-10 pt-32 md:pt-40">
        {/* TOP ROW */}
        <div className="flex items-center justify-between gap-6">
          <span className="about-label flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-white/60 md:text-xs">
            <span className="about-rule h-[2px] w-7 origin-left bg-[#E62929]" />
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E62929] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E62929]" />
            </span>
            A LITTLE ABOUT NEXTIVITY
          </span>

          <span className="about-number text-[11px] font-semibold tracking-[0.24em] text-white/40 md:text-xs">
            ABOUT / 001
          </span>
        </div>

        {/* HEADLINE */}
        <h1 className="mt-10 text-[clamp(3rem,11.2vw,11.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.06em] md:mt-14">
          <span className="about-shift block">
            <span className="block overflow-hidden pb-[0.08em] [perspective:800px]">
              <span className="about-line-inner block">IT STARTED</span>
            </span>
          </span>

          <span className="about-shift block">
            <span className="block overflow-hidden pb-[0.08em] [perspective:800px]">
              <span className="about-line-inner block text-white/30">WITH A CUP</span>
            </span>
          </span>

          <span className="about-shift block">
            <span className="-mt-[0.4em] block overflow-hidden pb-[0.08em] pt-[0.5em] [perspective:800px]">
              <span className="about-line-inner block">
                OF{" "}
                <span className="relative inline-block text-[#E62929]">
                  CHIYA.
                  {/* steam rising from the word */}
                  <svg
                    viewBox="0 0 60 50"
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[88%] left-[8%] h-[0.5em] w-[0.6em] overflow-visible"
                    fill="none"
                    stroke="#E62929"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  >
                    <path className="about-steam-path" pathLength={100} strokeDasharray="38 200" d="M10 48 C2 38 18 32 10 20 C6 14 12 8 10 2" />
                    <path className="about-steam-path" pathLength={100} strokeDasharray="38 200" d="M30 48 C22 38 38 32 30 20 C26 14 32 8 30 2" />
                    <path className="about-steam-path" pathLength={100} strokeDasharray="38 200" d="M50 48 C42 38 58 32 50 20 C46 14 52 8 50 2" />
                  </svg>
                </span>
              </span>
            </span>
          </span>
        </h1>

        {/* BOTTOM ROW */}
        <div className="mt-10 flex flex-col justify-between gap-10 md:mt-14 md:flex-row md:items-end">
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
            <span className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-[#F5F5F5] transition-all duration-500 group-hover:rotate-45 group-hover:border-[#E62929] group-hover:bg-[#E62929] group-hover:text-[#fafafa]">
              <ArrowUpRight size={20} />
            </span>
          </TransitionLink>
        </div>

        {/* VISUAL: the chiya glass, with five friends circling it */}
        <div
          data-theme-lock="dark"
          className="about-visual relative mt-16 h-[min(70vh,620px)] w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0d0d0f] md:mt-20"
        >
          <div className="about-visual-inner absolute inset-x-0 -top-[8%] h-[116%]">
            {PHOTO ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={PHOTO} alt="Where it all began" className="h-full w-full object-cover" />
            ) : (
              <>
                <div className="absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E62929]/25 blur-[120px]" />
                <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" role="img" aria-label="A glass of chiya with five friends circling it">
                  {/* the far half of the orbit */}
                  <g className="about-orbit-behind">
                    <ellipse cx="200" cy="176" rx="150" ry="46" fill="none" stroke="#fff" strokeOpacity=".14" strokeDasharray="3 7" />
                  </g>

                  {/* the glass */}
                  <ellipse cx="200" cy="238" rx="62" ry="7" fill="#fff" fillOpacity=".08" stroke="#fff" strokeOpacity=".25" />
                  <path d="M160 128 L240 128 L229 221 Q227 233 215 233 L185 233 Q173 233 171 221 Z" fill="#fff" fillOpacity=".06" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M163.5 150 L236.5 150 L227 219 Q225 229 215 229 L185 229 Q175 229 173 219 Z" fill="#E62929" fillOpacity=".92" />
                  <ellipse cx="200" cy="150" rx="36.5" ry="5" fill="#ff7a6b" />
                  <path d="M172 158 L177 214" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />

                  {/* steam */}
                  <g fill="none" stroke="#F5F5F5" strokeWidth="3" strokeLinecap="round">
                    <path className="about-steam-path" pathLength={100} strokeDasharray="38 200" d="M184 120 C174 104 194 94 184 76 C179 67 187 60 184 50" />
                    <path className="about-steam-path" pathLength={100} strokeDasharray="38 200" d="M200 118 C190 100 210 88 200 68 C195 58 205 50 200 38" />
                    <path className="about-steam-path" pathLength={100} strokeDasharray="38 200" d="M216 120 C206 104 226 94 216 76 C211 67 219 60 216 50" />
                  </g>

                  {/* the near half of the orbit: the five friends */}
                  <g className="about-orbit-front" />
                  <g>
                    {[0, 1, 2, 3, 4].map((i) => {
                      const a = (i * Math.PI * 2) / 5;
                      return (
                        <circle
                          key={i}
                          className="about-dot"
                          cx={(200 + Math.cos(a) * 150).toFixed(1)}
                          cy={(176 + Math.sin(a) * 46).toFixed(1)}
                          r="6"
                          fill={i === 0 ? "#E62929" : "#F5F5F5"}
                          stroke="#0d0d0f"
                          strokeWidth="2"
                        />
                      );
                    })}
                  </g>
                </svg>
              </>
            )}
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          <div className="absolute inset-x-6 bottom-5 flex items-end justify-between text-[10px] font-semibold tracking-[0.22em] text-[#F5F5F5]/80 md:inset-x-8 md:bottom-7 md:text-xs">
            <span className="about-caption">WHERE IT ALL BEGAN</span>
            <span className="about-caption">ONE CUP. ONE IDEA.</span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="about-marquee relative overflow-hidden border-y border-white/10 py-5">
        <div className="about-marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((n) => (
            <div key={n} className="flex" aria-hidden={n === 1}>
              {[...MARQUEE, ...MARQUEE].map((word, i) => (
                <span key={`${n}-${i}`} className="flex items-center text-[clamp(1.5rem,3vw,2.75rem)] font-bold uppercase tracking-[-0.03em] text-white/80">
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
          SCROLL TO EXPLORE <span className="inline-block animate-bounce text-[#E62929]">↓</span>
        </span>
      </div>
    </main>
  );
}
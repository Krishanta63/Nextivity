"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA — replace the portfolio / cv links with each member's real ones */
/* ------------------------------------------------------------------ */
type Member = {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  skills: string[];
  image: string;
  portfolio: string;
  // cv: string; // link to PDF (e.g. "/cv/biswash.pdf") or Drive link
};

const teamMembers: Member[] = [
  {
    name: "Biswash Mainali",
    role: "Backend developer",
    specialty: "MERN stack",
    bio: "Builds the APIs, databases and logic that keep our apps fast and reliable.",
    skills: ["Node.js", "Express", "MongoDB", "React"],
    image: "/images/team/Biswashh.jpeg",
    portfolio: "https://biswash-portfolio.vercel.app/",
    // cv: "/cv/biswash-mainali.pdf",
  },
  {
    name: "Kiran Timsina",
    role: "Graphic designer",
    specialty: "Motion graphics",
    bio: "Turns brand ideas into movement, from logo reveals to full social campaigns.",
    skills: ["After Effects", "Illustrator", "Branding"],
    image: "/images/team/Kirann.jpeg",
    portfolio: "https://graphic-designer-motion-portfolio.vercel.app/",
    // cv: "/cv/kiran-timsina.pdf",
  },
  {
    name: "Abhishek Lamichhane",
    role: "Graphic designer",
    specialty: "Video editing",
    bio: "Cuts raw footage into clean, story-driven videos for brands and creators.",
    skills: ["Premiere Pro", "DaVinci Resolve", "Colour grading"],
    image: "/images/team/Ab.jpeg",
    portfolio: "https://abhishekportfolio01.my.canva.site/",
    // cv: "/cv/abhishek-lamichhane.pdf",
  },
  {
    name: "Ajay Gupta",
    role: "Project manager",
    specialty: "Graphic design",
    bio: "Keeps every project on time and on brief, and designs when the team needs a hand.",
    skills: ["Planning", "Client communication", "Photoshop"],
    image: "/images/team/Ajay.jpeg",
    portfolio: "https://my-portfolio-ten-pink-68.vercel.app/",
    // cv: "/cv/ajay-gupta.pdf",
  },
  {
    name: "Krishanta Shrestha",
    role: "Frontend developer",
    specialty: "UI / UX design",
    bio: "Designs interfaces in Figma and builds them in code, with animation that feels smooth.",
    skills: ["Next.js", "GSAP", "Tailwind", "Figma"],
    image: "/images/team/krishanta.jpeg",
    portfolio: "https://krishantaa.vercel.app/",
    // cv: "/cv/krishanta-shrestha.pdf",
  },
  {
    name: "Aayush Karki",
    role: "UI / UX Developer",
    specialty: "UI / UX design",
    bio: "Designs interfaces in Figma and builds them in code, with animation that feels smooth.",
    skills: ["Next.js", "GSAP", "Tailwind", "Figma"],
    image: "/images/team/aayush.jpeg",
    portfolio: "",
    // cv: "/cv/krishanta-shrestha.pdf",
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* PROFILE PANEL — opens when a person is clicked                      */
/* ------------------------------------------------------------------ */
function ProfilePanel({
  member,
  onClose,
}: {
  member: Member;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  useGSAP(
    () => {
      const d = prefersReducedMotion() ? 0 : 1;
      const tl = gsap.timeline();
      tl.fromTo(
        panelRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 * d, ease: "power4.inOut" }
      )
        .fromTo(
          ".panel-img",
          { scale: 1.25 },
          { scale: 1, duration: 1.2 * d, ease: "power3.out" },
          0.2 * d
        )
        .from(
          ".panel-in",
          { y: 40, opacity: 0, stagger: 0.07, duration: 0.7 * d, ease: "power3.out" },
          0.55 * d
        );
    },
    { scope: panelRef }
  );

  // Plain function: it only runs from a click or the Esc key, never during render
  function close() {
    if (closing.current) return;
    closing.current = true;
    gsap.to(panelRef.current, {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: prefersReducedMotion() ? 0 : 0.7,
      ease: "power4.inOut",
      onComplete: onClose,
    });
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} profile`}
      className="fixed inset-0 z-[100] overflow-y-auto bg-[#E62929] text-[#101010]"
    >
      <button
        onClick={close}
        aria-label="Close profile"
        className="fixed right-5 top-5 z-10 grid h-12 w-12 place-items-center rounded-full bg-[#101010] text-white transition-transform duration-300 hover:rotate-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-8 md:top-8"
      >
        <X size={20} />
      </button>

      <div className="grid min-h-full md:grid-cols-2">
        <div className="relative h-[55vh] overflow-hidden bg-[#101010] md:h-auto">
          <img
            src={member.image}
            alt={member.name}
            className="panel-img absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-8 p-8 md:p-16">
          <p className="panel-in text-base font-medium">
            {member.role}, {member.specialty}
          </p>

          <h3 className="panel-in text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
            {member.name}
          </h3>

          <p className="panel-in max-w-md text-lg leading-relaxed">{member.bio}</p>

          <ul className="panel-in flex flex-wrap gap-2">
            {member.skills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-[#101010]/60 px-4 py-1.5 text-sm"
              >
                {s}
              </li>
            ))}
          </ul>

          <div className="panel-in flex flex-wrap gap-3">
            <a
              href={member.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#101010] px-7 py-4 text-sm font-semibold !text-white transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Visit website
              <ArrowUpRight size={18} className="!text-white" />
            </a>
            {/* <a
              href={member.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#101010] px-7 py-4 text-sm font-semibold transition-colors duration-300 hover:bg-[#101010] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View CV <ArrowUpRight size={18} />
            </a> */}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TEAM SECTION                                                        */
/* ------------------------------------------------------------------ */
export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.from(".teamHeading > *", {
        y: 70,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(".team-row", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".team-list", start: "top 80%" },
      });

      // Infinite marquee (the "keep moving" strip, like Jextures' CTA)
      if (!prefersReducedMotion() && marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }

      // Floating photo that follows the cursor (desktop with mouse only)
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (min-width: 1024px)", () => {
        const el = previewRef.current;
        if (!el) return;
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const move = (e: MouseEvent) => {
          xTo(e.clientX + 32);
          yTo(e.clientY - 150);
        };
        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
      });
    },
    { scope: sectionRef }
  );

  // Show / hide the floating photo smoothly
  useGSAP(
    () => {
      gsap.to(previewRef.current, {
        autoAlpha: hovered === null ? 0 : 1,
        scale: hovered === null ? 0.85 : 1,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    },
    { dependencies: [hovered], scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="team"
      className="relative overflow-hidden bg-[#101010] py-28 text-white md:py-36"
    >
      <div className="container-main">
        {/* HEADER */}
        <div className="teamHeading mb-16 md:mb-24">
          <p className="mb-8 flex items-center gap-3 text-sm text-[#999999]">
            <span className="h-2 w-2 rounded-full bg-[#E62929]" />
            The people behind the work
          </p>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="text-[clamp(3.5rem,8vw,8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.085em]">
              We don’t
              <br />
              mass-produce.
              <br />
              <span className="text-[#E62929]">We handcraft.</span>
            </h2>

            <p className="max-w-sm text-base leading-8 text-[#999999]">
              Five students, five skills, one studio. Pick a name to see who
              they are, visit their website.
            </p>
          </div>
        </div>

        {/* TEAM LIST */}
        <ul
          className="team-list border-t border-white/15"
          onMouseLeave={() => setHovered(null)}
        >
          {teamMembers.map((m, i) => {
            const dimmed = hovered !== null && hovered !== i;
            return (
              <li key={m.name} className="team-row border-b border-white/15">
                <button
                  onClick={() => setSelected(i)}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className={`group flex w-full items-center gap-4 py-7 text-left transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E62929] md:gap-8 md:py-10 ${dimmed ? "opacity-30" : "opacity-100"
                    }`}
                >
                  {/* thumbnail on touch screens, where there is no hover */}
                  <img
                    src={m.image}
                    alt=""
                    className="h-16 w-14 flex-none rounded-sm object-cover grayscale lg:hidden"
                  />

                  <span className="flex-1 text-[clamp(1.9rem,5.5vw,5rem)] font-extrabold leading-none tracking-[-0.05em] transition-all duration-500 group-hover:translate-x-4 group-hover:text-[#E62929]">
                    {m.name}
                  </span>

                  <span className="hidden text-right text-sm text-[#999999] sm:block">
                    {m.role}
                    <br />
                    <span className="text-[#666666]">{m.specialty}</span>
                  </span>

                  <span className="grid h-12 w-12 flex-none place-items-center rounded-full border border-white/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#E62929] group-hover:bg-[#E62929] md:h-14 md:w-14">
                    <ArrowUpRight size={20} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* MARQUEE CTA */}
        <a
          href="#contact"
          className="group mt-24 block overflow-hidden border-y border-white/15 py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E62929]"
        >
          <div ref={marqueeRef} className="flex w-max whitespace-nowrap">
            {[0, 1].map((n) => (
              <div key={n} className="flex" aria-hidden={n === 1}>
                {Array.from({ length: 4 }).map((_, k) => (
                  <span
                    key={k}
                    className="px-6 text-[clamp(2rem,5vw,4.5rem)] font-extrabold tracking-[-0.04em] transition-colors duration-300 group-hover:text-[#E62929]"
                  >
                    Start a project with us <span className="text-[#E62929] group-hover:text-white">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </a>
      </div>

      {/* Photo that follows the cursor (desktop only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[300px] w-[240px] overflow-hidden bg-[#1b1b1b] opacity-0 invisible lg:block"
      >
        {teamMembers.map((m, i) => (
          <img
            key={m.name}
            src={m.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${hovered === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
              }`}
          />
        ))}
      </div>

      {selected !== null && (
        <ProfilePanel
          member={teamMembers[selected]}
          onClose={() => {
            setSelected(null);
            setHovered(null);
          }}
        />
      )}
    </section>
  );
}
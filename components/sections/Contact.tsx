"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AtSign, ChevronDown, PenLine, type LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { IconType } from "react-icons";
import ContactForm from "./ContactForm";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------
 * EDIT THESE
 * ------------------------------------------------------------------ */
const SENTENCE = ["NEXTIVITY", "say"]; // the words before the card
const HELLO = "hello!";
const WHATSAPP = "https://wa.me/9779847774304"; // no "+" in wa.me links
const EMAIL = "mailto:nextivityhub@gmail.com";
const PIN_LENGTH = "+=260%"; // scroll distance of the whole effect (smaller = faster)

type Action = {
  label: string;
  Icon: LucideIcon | IconType;
  href?: string; // normal link
  opensForm?: boolean; // opens the enquiry form instead of following a link
};

const ACTIONS: Action[] = [
  { label: "WhatsApp", href: WHATSAPP, Icon: FaWhatsapp },
  { label: "Email", href: EMAIL, Icon: AtSign },
  { label: "Enquiry form", opensForm: true, Icon: PenLine },
];

const actionClass =
  "hello-action group relative grid h-[68px] w-[68px] place-items-center rounded-full border border-white/20 bg-white/[0.03] text-white/80 transition-all duration-500 hover:border-[#E62929] hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLSpanElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);

  // The form stays hidden until the visitor clicks "Enquiry form"
  const [formOpen, setFormOpen] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        const slot = slotRef.current;
        const card = cardRef.current;
        if (!section || !slot || !card) return;

        // Offset from the card's final spot (end of the sentence) to the centre of the screen
        const dx = () => {
          const s = section.getBoundingClientRect();
          const r = slot.getBoundingClientRect();
          return s.left + s.width / 2 - (r.left + r.width / 2);
        };
        const dy = () => {
          const s = section.getBoundingClientRect();
          const r = slot.getBoundingClientRect();
          return s.top + s.height / 2 - (r.top + r.height / 2);
        };
        // How big the card gets in the middle of the screen
        const big = () =>
          Math.min(
            (section.clientWidth * 0.8) / card.offsetWidth,
            (section.clientHeight * 0.55) / card.offsetHeight
          );

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: PIN_LENGTH,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1) The big "hello!" is ALREADY visible when the section scrolls in (no empty black page).
        //    A short first scroll just grows it a little.
        tl.fromTo(".hello-bg", { opacity: 0.6 }, { opacity: 1, duration: 0.7 }, 0)
          .fromTo(
            card,
            { x: dx, y: dy, scale: () => big() * 0.78, rotation: -10 },
            { x: dx, y: dy, scale: big, rotation: -6, duration: 0.7, ease: "power1.out" },
            0
          )
          .to(".hello-hint", { opacity: 0, duration: 0.25 }, 0.45)
          .to({}, { duration: 0.15 })

          // 2) It travels to the end of the sentence while the sentence writes itself
          .addLabel("travel")
          .to(card, { x: 0, y: 0, scale: 1, rotation: 5, duration: 1.1, ease: "power3.inOut" }, "travel")
          .fromTo(
            ".hello-char",
            { opacity: 0, y: 30, filter: "blur(8px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, stagger: 0.05, ease: "power2.out" },
            "travel+=0.25"
          )

          // 3) The three contact buttons pop in
          .fromTo(
            ".hello-action",
            { opacity: 0, scale: 0.6, y: 24 },
            { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.6)" },
            "travel+=1"
          )
          .to({}, { duration: 0.35 }); // short hold before the pin releases
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  /** Smoothly bring the form into view */
  function scrollToForm() {
    const el = document.getElementById("contact-form");
    if (!el) return;
    const lenis = (window as unknown as { lenis?: { scrollTo?: (t: HTMLElement) => void } }).lenis;
    if (typeof lenis?.scrollTo === "function") {
      lenis.scrollTo(el);
    } else {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }

  function handleEnquiry() {
    if (formOpen) scrollToForm();
    else setFormOpen(true);
  }

  /* When the form first appears: fade it in, re-measure the page, scroll to it */
  useEffect(() => {
    if (!formOpen) return;

    const wrap = formWrapRef.current;
    if (wrap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        wrap,
        { opacity: 0 },
        { opacity: 1, duration: 0.9, ease: "power2.out", clearProps: "opacity" }
      );
    }

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh(); // the page just got longer
      scrollToForm();
    });
    return () => cancelAnimationFrame(raf);
  }, [formOpen]);

  return (
    <>
      <section
        ref={sectionRef}
        id="contact"
        data-theme-lock="dark"
        className="relative h-svh overflow-hidden bg-[#080808] text-[#f5f5f5]"
      >
        <style>{`
          .hg { background: linear-gradient(90deg,#E62929,#ff6b5e 60%,#f5f5f5); -webkit-background-clip: text; background-clip: text; color: transparent; }
          @keyframes hello-bob { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-8px) rotate(1.2deg); } }
          .hello-bob { animation: hello-bob 4.5s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) { .hello-bob { animation: none; } }
        `}</style>

        {/* Dark-red backdrop (already half visible when the section arrives) */}
        <div
          className="hello-bg pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, #4a0f0f 0%, #2a0a0a 40%, #130606 72%, #080808 100%)",
          }}
          aria-hidden
        />

        {/* Label so visitors know right away what this part is */}
        <p className="absolute left-1/2 top-[9vh] z-10 flex -translate-x-1/2 items-center gap-3 text-sm text-white/70">
          <span className="h-2 w-2 rounded-full bg-[#E62929]" />
          Contact us
        </p>

        <div className="relative z-10 flex h-full flex-col items-center px-6 pt-[17vh] text-center md:px-10">
          <h2
            aria-label={`${SENTENCE.join(" ")} ${HELLO}`}
            className="flex flex-wrap items-center justify-center gap-x-[0.28em] text-[clamp(2.25rem,7.4vw,7rem)] font-light leading-[1.15] text-[#f5f5f5]"
            style={{ textShadow: "0 0 24px rgba(230,41,41,0.35)" }}
          >
            {SENTENCE.map((word) => (
              <span key={word} aria-hidden className="inline-block whitespace-nowrap">
                {[...word].map((c, i) => (
                  <span key={i} className="hello-char inline-block">
                    {c}
                  </span>
                ))}
              </span>
            ))}

            {/* Slot = the card's final place. The card itself starts big in the centre. */}
            <span ref={slotRef} aria-hidden className="relative inline-block">
              <span ref={cardRef} className="relative z-20 block will-change-transform">
                <span className="hello-bob relative block">
                  <span className="absolute inset-0 rounded-[0.28em] border border-white/25 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl" />
                  <span className="hg relative block px-[0.42em] pb-[0.14em] pt-[0.04em] font-light">
                    {HELLO}
                  </span>
                </span>
              </span>
            </span>
          </h2>

          {/* Contact buttons */}
          <div className="mt-[8vh] flex items-center justify-center gap-5">
            {ACTIONS.map(({ label, href, opensForm, Icon }) => {
              const content = (
                <>
                  <Icon size={22} className="transition-transform duration-500 group-hover:scale-110" />
                  <span className="pointer-events-none absolute top-full mt-3 whitespace-nowrap text-xs text-white/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {label}
                  </span>
                </>
              );

              return opensForm ? (
                <button
                  key={label}
                  type="button"
                  onClick={handleEnquiry}
                  aria-label={label}
                  aria-expanded={formOpen}
                  aria-controls="contact-form"
                  className={actionClass}
                >
                  {content}
                </button>
              ) : (
                <a key={label} href={href} aria-label={label} className={actionClass}>
                  {content}
                </a>
              );
            })}
          </div>
        </div>

        {/* Scroll hint: disappears as soon as you start scrolling */}
        <div className="hello-hint absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-1 text-xs text-white/55">
          Scroll to say hi
          <ChevronDown size={16} className="animate-bounce" />
        </div>
      </section>

      {/* The enquiry form only exists after "Enquiry form" is clicked */}
      {formOpen && (
        <div ref={formWrapRef}>
          <ContactForm />
        </div>
      )}
    </>
  );
}
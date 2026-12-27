
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { LoaderCircle, Send } from "lucide-react";

const projectTypes = [
  "Web Development",
  "Web Applications",
  "Mobile Applications",
  "UI / UX Design",
  "Graphic Design",
  "Motion Graphics",
  "Other",
];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function FocusLine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#E62929] transition-transform duration-500 ease-out group-focus-within:scale-x-100"
    />
  );
}

export default function ContactForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef<gsap.core.Tween | null>(null);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  /* ------------------------------------------------------------ */
  /* SCROLL + AMBIENT ANIMATIONS                                   */
  /* ------------------------------------------------------------ */

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".contact-line > span", {
          yPercent: 115,
          stagger: 0.12,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        });

        gsap.from(".contact-intro", {
          y: 25,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        });

        gsap.from(".draw-line", {
          scaleX: 0,
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: ".draw-line",
            start: "top 90%",
          },
        });

        gsap.from(".contact-left", {
          y: 30,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-grid",
            start: "top 90%",
          },
        });

        gsap.from(".form-field", {
          y: 30,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 90%",
          },
        });

        if (glowRef.current) {
          gsap.to(glowRef.current, {
            x: 100,
            y: -60,
            scale: 1.15,
            duration: 9,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      });

      // Magnetic submit button
      mm.add(
        "(hover: hover) and (prefers-reduced-motion: no-preference)",
        () => {
          const btn = btnRef.current;
          if (!btn) return;

          const xTo = gsap.quickTo(btn, "x", {
            duration: 0.5,
            ease: "power3.out",
          });

          const yTo = gsap.quickTo(btn, "y", {
            duration: 0.5,
            ease: "power3.out",
          });

          const move = (e: MouseEvent) => {
            const r = btn.getBoundingClientRect();

            xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.2);
          };

          const leave = () => {
            xTo(0);
            yTo(0);
          };

          btn.addEventListener("mousemove", move);
          btn.addEventListener("mouseleave", leave);

          return () => {
            btn.removeEventListener("mousemove", move);
            btn.removeEventListener("mouseleave", leave);
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  /* ------------------------------------------------------------ */
  /* STATUS ANIMATION                                              */
  /* ------------------------------------------------------------ */

  useGSAP(
    () => {
      if (!status || prefersReduced()) return;

      gsap.from(".form-status", {
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      });

      if (status.type === "error") {
        gsap.fromTo(
          formRef.current,
          { x: -10 },
          {
            x: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.25)",
          }
        );
      }
    },
    { dependencies: [status], scope: sectionRef }
  );

  /* ------------------------------------------------------------ */
  /* CLEANUP                                                       */
  /* ------------------------------------------------------------ */

  useEffect(() => {
    const plane = planeRef.current;

    return () => {
      if (plane) gsap.killTweensOf(plane);
    };
  }, []);

  /* ------------------------------------------------------------ */
  /* PAPER PLANE ANIMATIONS                                        */
  /* ------------------------------------------------------------ */

  function takeoff(): Promise<void> {
    const plane = planeRef.current;
    const btn = btnRef.current;

    if (!plane || !btn || prefersReduced()) {
      return Promise.resolve();
    }

    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;

    gsap.killTweensOf(plane);

    gsap.set(plane, {
      x: cx,
      y: cy,
      rotation: -10,
      scale: 0.7,
      autoAlpha: 1,
    });

    return new Promise((resolve) => {
      gsap.to(plane, {
        x: cx + 110,
        y: cy - 90,
        rotation: -28,
        scale: 1.1,
        duration: 0.8,
        ease: "power2.out",
        onComplete: () => {
          hoverRef.current = gsap.to(plane, {
            x: "+=18",
            y: "+=14",
            rotation: -16,
            duration: 0.7,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          resolve();
        },
      });
    });
  }

  function flyAway() {
    const plane = planeRef.current;

    if (!plane || prefersReduced()) return;

    hoverRef.current?.kill();

    gsap
      .timeline({
        onComplete: () => {
          gsap.set(plane, { autoAlpha: 0 });
        },
      })
      .to(plane, {
        x: "+=120",
        y: "-=60",
        rotation: -385,
        duration: 1,
        ease: "power1.inOut",
      })
      .to(plane, {
        x: window.innerWidth + 160,
        y: -140,
        scale: 0.5,
        duration: 0.9,
        ease: "power2.in",
      });
  }

  function explode(cx: number, cy: number) {
    const root = sectionRef.current;
    if (!root) return;

    gsap.utils.toArray<HTMLElement>(".spark", root).forEach((s, i, all) => {
      const angle =
        (i / all.length) * Math.PI * 2 + Math.random() * 0.5;

      const dist = 50 + Math.random() * 80;

      gsap.fromTo(
        s,
        {
          x: cx,
          y: cy,
          scale: 1,
          autoAlpha: 1,
        },
        {
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist + 25,
          scale: 0,
          autoAlpha: 0,
          duration: 0.7 + Math.random() * 0.5,
          ease: "power3.out",
        }
      );
    });

    gsap.utils.toArray<HTMLElement>(".puff", root).forEach((p, i) => {
      gsap.fromTo(
        p,
        {
          x: cx + (Math.random() - 0.5) * 40,
          y: cy,
          scale: 0.4,
          autoAlpha: 0.6,
        },
        {
          y: cy - 80 - Math.random() * 60,
          scale: 2.2,
          autoAlpha: 0,
          duration: 1.6,
          delay: i * 0.07,
          ease: "power1.out",
        }
      );
    });

    const flash = root.querySelector(".flash");

    if (flash) {
      gsap.fromTo(
        flash,
        {
          x: cx,
          y: cy,
          scale: 0,
          autoAlpha: 1,
        },
        {
          scale: 3,
          autoAlpha: 0,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    }
  }

  function crash(): Promise<void> {
    const plane = planeRef.current;

    if (!plane || prefersReduced()) {
      return Promise.resolve();
    }

    hoverRef.current?.kill();

    const px = Number(gsap.getProperty(plane, "x"));
    const py = Number(gsap.getProperty(plane, "y"));

    const hitX = px + 110;
    const hitY = Math.min(window.innerHeight - 30, py + 280);

    return new Promise((resolve) => {
      gsap
        .timeline({ onComplete: resolve })
        .to(plane, {
          x: "+=5",
          y: "-=4",
          duration: 0.05,
          repeat: 7,
          yoyo: true,
        })
        .to(plane, {
          rotation: 30,
          duration: 0.35,
          ease: "power1.in",
        })
        .to(plane, {
          x: hitX,
          y: hitY,
          rotation: 100,
          scale: 0.9,
          duration: 0.75,
          ease: "power2.in",
        })
        .add(() => explode(hitX, hitY))
        .to(
          plane,
          {
            autoAlpha: 0,
            scale: 0.3,
            duration: 0.15,
          },
          "<"
        )
        .to({}, { duration: 0.9 });
    });
  }

  /* ------------------------------------------------------------ */
  /* FORM SUBMISSION                                               */
  /* ------------------------------------------------------------ */

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      projectType: String(formData.get("projectType") || ""),
      message: String(formData.get("message") || "").trim(),
    };

    const takeoffDone = takeoff();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      await takeoffDone;
      flyAway();

      setStatus({
        type: "success",
        message:
          "Your enquiry has been sent. We'll get back to you soon!",
      });

      form.reset();
    } catch (error) {
      await takeoffDone;
      await crash();

      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your enquiry. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const fieldClass =
    "mt-2 block w-full border-b border-white/20 bg-transparent px-0 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30";

  return (
    <section
      ref={sectionRef}
      id="contact-form"
      className="relative overflow-hidden bg-[#080808] px-6 py-16 text-white md:px-10 md:py-20 lg:min-h-screen lg:py-24"
    >
      {/* Ambient glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-105 w-105 rounded-full bg-[#E62929]/15 blur-[130px]"
      />

      {/* Paper plane and crash effects */}
      <div aria-hidden="true">
        <div
          ref={planeRef}
          className="invisible pointer-events-none fixed left-0 top-0 z-120 -ml-7 -mt-7 h-14 w-14 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
        >
          <svg viewBox="0 0 64 64" className="h-full w-full">
            <path d="M4 14 L60 32 L18 32 Z" fill="#ffffff" />
            <path d="M4 50 L60 32 L18 32 Z" fill="#E62929" />
          </svg>
        </div>

        <div className="flash invisible pointer-events-none fixed left-0 top-0 z-119 -ml-8 -mt-8 h-16 w-16 rounded-full bg-orange-400 blur-md" />

        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={`spark-${i}`}
            className={`spark invisible pointer-events-none fixed left-0 top-0 z-121 -ml-0.75 -mt-0.75 h-1.5 w-1.5 rounded-full ${
              i % 2 ? "bg-[#E62929]" : "bg-orange-400"
            }`}
          />
        ))}

        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={`puff-${i}`}
            className="puff invisible pointer-events-none fixed left-0 top-0 z-118 -ml-2.25 -mt-2.25 h-4.5 w-4.5 rounded-full bg-white/30 blur-[2px]"
          />
        ))}
      </div>

      <div className="container-main relative">
        {/* Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(2.8rem,6vw,5.5rem)] font-black uppercase leading-[0.88] tracking-[-0.075em]">
              <span className="contact-line block overflow-hidden pb-[0.1em]">
                <span className="block">HAVE A</span>
              </span>

              <span className="contact-line block overflow-hidden pb-[0.1em]">
                <span className="block text-[#E62929]">PROJECT?</span>
              </span>
            </h2>
          </div>

          <p className="contact-intro max-w-xs text-sm leading-6 text-[#999999] md:pb-2">
          {`Have an idea, a question or a project in mind?
            Tell us a little about it. We'd love to hear from you.`}  
          </p>
        </div>

        <div className="draw-line h-px origin-left bg-white/15" />

        {/* Main grid */}
        <div className="contact-grid grid gap-9 pt-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16 md:pt-10">
          {/* Left information */}
          <div>
            <p className="contact-left text-[10px] uppercase tracking-[0.2em] text-[#E62929]">
              HAVE SOMETHING IN MIND?
            </p>

            <h3 className="contact-left mt-4 max-w-sm text-2xl font-semibold uppercase leading-tight tracking-tighter md:text-3xl">
              {`LET'S MAKE SOMETHING GREAT TOGETHER.`}
            </h3>

            <p className="contact-left mt-4 max-w-sm text-sm leading-6 text-[#999999]">
              {`Share your goals and we'll get back to you to discuss
              how we can bring your idea to life.`}
            </p>

            <div className="contact-left mt-8 border-t border-white/15 pt-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                RESPONSE TIME
              </p>

              <p className="mt-2 text-sm text-white/80">
                {`We'll aim to respond within 1–2 business days.`}
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="form-field group relative block text-[10px] uppercase tracking-[0.15em] text-white/70">
                YOUR NAME *
                <input
                  className={fieldClass}
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
                <FocusLine />
              </label>

              <label className="form-field group relative block text-[10px] uppercase tracking-[0.15em] text-white/70">
                EMAIL ADDRESS *
                <input
                  className={fieldClass}
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  maxLength={254}
                  autoComplete="email"
                  required
                />
                <FocusLine />
              </label>
            </div>

            <label className="form-field group relative block text-[10px] uppercase tracking-[0.15em] text-white/70">
              PROJECT TYPE *
              <select
                className={`${fieldClass} cursor-pointer`}
                name="projectType"
                defaultValue=""
                required
              >
                <option value="" disabled className="bg-[#111111]">
                  Select a service
                </option>

                {projectTypes.map((type) => (
                  <option
                    key={type}
                    value={type}
                    className="bg-[#111111]"
                  >
                    {type}
                  </option>
                ))}
              </select>

              <FocusLine />
            </label>

            <label className="form-field group relative block text-[10px] uppercase tracking-[0.15em] text-white/70">
              TELL US ABOUT YOUR PROJECT *
              <textarea
                className={`${fieldClass} min-h-24 resize-y`}
                name="message"
                placeholder="Tell us about your idea, goals and what you have in mind..."
                minLength={10}
                maxLength={5000}
                required
              />
              <FocusLine />
            </label>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`form-status text-sm leading-6 ${
                  status.type === "success"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="form-field">
              <button
                ref={btnRef}
                type="submit"
                disabled={loading}
                className="group inline-flex min-h-12 items-center justify-center gap-4 bg-[#E62929] px-7 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-white hover:text-[#080808] focus-visible:outline  focus-visible:outline-offset-4 focus-visible:outline-[#E62929] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    SENDING
                    <LoaderCircle size={16} className="animate-spin" />
                  </>
                ) : (
                  <>
                    SEND ENQUIRY
                    <Send
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </div>

            <p className="form-field text-[10px] leading-5 text-white/35">
              By submitting this form, you agree that we may use
              your information to respond to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}


"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import "../../app/about/about.css";

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // MAIN INTRO ANIMATION
      const introTimeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      // Set initial animation states
      gsap.set(
        [
          ".about-intro-label",
          ".about-intro-number",
          ".about-intro-description",
          ".about-story-link",
          ".about-intro-image",
          ".about-intro-footer",
        ],
        {
          autoAlpha: 0,
        }
      );

      gsap.set(".about-intro-line", {
        yPercent: 120,
        rotateX: -15,
        transformOrigin: "bottom center",
      });

      gsap.set(".about-intro-image", {
        scale: 1.12,
      });

      // Build animation sequence
      introTimeline
        .to(".about-intro-label", {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
        })
        .to(
          ".about-intro-number",
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
          },
          "<"
        )
        .to(
          ".about-intro-line",
          {
            yPercent: 0,
            rotateX: 0,
            autoAlpha: 1,
            duration: 1.1,
            stagger: 0.16,
          },
          "-=0.25"
        )
        .to(
          ".about-intro-description",
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          "-=0.45"
        )
        .to(
          ".about-story-link",
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          "-=0.5"
        )
        .to(
          ".about-intro-image",
          {
            scale: 1,
            autoAlpha: 1,
            duration: 1.4,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .to(
          ".about-intro-footer",
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
          },
          "-=0.6"
        );

      // IMAGE PARALLAX
      gsap.to(".about-intro-image", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-intro-image",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // BUTTON HOVER ANIMATION
      const button = pageRef.current?.querySelector(
        ".about-story-link"
      );

      const arrow = button?.querySelector("span");

      if (button && arrow) {
        const moveArrow = () => {
          gsap.to(arrow, {
            x: 7,
            y: -4,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        const resetArrow = () => {
          gsap.to(arrow, {
            x: 0,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        button.addEventListener("mouseenter", moveArrow);
        button.addEventListener("mouseleave", resetArrow);

        return () => {
          button.removeEventListener("mouseenter", moveArrow);
          button.removeEventListener("mouseleave", resetArrow);
        };
      }
    },
    {
      scope: pageRef,
    }
  );

  return (
    <main ref={pageRef} className="about-page">
      {/* ABOUT INTRO */}
      <section className="about-intro" id="about">
        {/* TOP LABEL */}
        <div className="about-intro-top">
          <span className="about-intro-label">
            <span className="red-dot" />
            A LITTLE ABOUT NEXTIVITY
          </span>

          <span className="about-intro-number">
            ABOUT / 001
          </span>
        </div>

        {/* MAIN HEADING */}
        <div className="about-intro-heading">
          <div className="line-mask">
            <h1 className="about-intro-line">
              IT STARTED
            </h1>
          </div>

          <div className="line-mask">
            <h1 className="about-intro-line">
              WITH A CUP
            </h1>
          </div>

          <div className="line-mask">
            <h1 className="about-intro-line">
              OF <span>CHIYA.</span>
            </h1>
          </div>
        </div>

        {/* DESCRIPTION AND BUTTON */}
        <div className="about-intro-bottom">
          <p className="about-intro-description">
            Five college friends. Different creative skills.
            Countless conversations over milk tea.
            And one random idea that became Nextivity.
          </p>

          <Link
            href="/about/story"
            className="about-story-link"
          >
            DISCOVER OUR STORY
            <span>↗</span>
          </Link>
        </div>

        {/* CINEMATIC IMAGE */}
        <div className="about-intro-image">
          <div className="about-intro-image-overlay" />

          <div className="about-intro-image-caption">
            <span>WHERE IT ALL BEGAN</span>
            <span>ONE CUP. ONE IDEA.</span>
          </div>
        </div>

        {/* BOTTOM LABEL */}
        <div className="about-intro-footer">
          <span>FROM FRIENDSHIP TO POSSIBILITY.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>
    </main>
  );
}


"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;

    if (!cursor || !dot) return;

    // Hide until the mouse enters the page
    gsap.set([cursor, dot], {
      opacity: 0,
      xPercent: -50,
      yPercent: -50,
    });

    // Smooth cursor movement
    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.45,
      ease: "power3",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.45,
      ease: "power3",
    });

    // Inner dot follows faster
    const dotX = gsap.quickTo(dot, "x", {
      duration: 0.12,
      ease: "power3",
    });

    const dotY = gsap.quickTo(dot, "y", {
      duration: 0.12,
      ease: "power3",
    });

    const handleMouseMove = (event: MouseEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);

      dotX(event.clientX);
      dotY(event.clientY);

      gsap.to([cursor, dot], {
        opacity: 1,
        duration: 0.25,
        overwrite: "auto",
      });
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]'
        )
      ) {
        gsap.to(cursor, {
          scale: 1.8,
          backgroundColor: "rgba(163, 230, 53, 0.12)",
          borderColor: "#E62929",
          duration: 0.35,
          ease: "power3.out",
        });

        gsap.to(dot, {
          scale: 0,
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const related = event.relatedTarget as HTMLElement | null;

      const wasInteractive = target.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]'
      );

      const isStillInteractive = related?.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]'
      );

      if (wasInteractive && !isStillInteractive) {
        gsap.to(cursor, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(163, 230, 53, 0.7)",
          duration: 0.35,
          ease: "power3.out",
        });

        gsap.to(dot, {
          scale: 1,
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to([cursor, dot], {
        opacity: 0,
        duration: 0.3,
      });
    };

    const handleMouseEnter = () => {
      gsap.to([cursor, dot], {
        opacity: 1,
        duration: 0.3,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  });

  return (
    <>
      {/* Outer cursor */}
      <div
        ref={cursorRef}
        className="custom-cursor"
        aria-hidden="true"
      />

      {/* Inner cursor */}
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        aria-hidden="true"
      />
    </>
  );
}

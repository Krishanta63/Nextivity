
"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

type MagneticButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
};

export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  strength = 0.3,
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const button = buttonRef.current;
      if (!button) return;

      const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      );

      if (!canHover.matches) return;

      const xTo = gsap.quickTo(button, "x", {
        duration: 0.45,
        ease: "power3.out",
      });

      const yTo = gsap.quickTo(button, "y", {
        duration: 0.45,
        ease: "power3.out",
      });

      const handleMove: EventListener = (event) => {
        const pointerEvent = event as globalThis.PointerEvent;
        const rect = button.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const moveX = (pointerEvent.clientX - centerX) * strength;
        const moveY = (pointerEvent.clientY - centerY) * strength;

        xTo(moveX);
        yTo(moveY);
      };

      const handleLeave: EventListener = () => {
        xTo(0);
        yTo(0);
      };

      button.addEventListener("pointermove", handleMove);
      button.addEventListener("pointerleave", handleLeave);

      return () => {
        button.removeEventListener("pointermove", handleMove);
        button.removeEventListener("pointerleave", handleLeave);
      };
    },
    { scope: buttonRef }
  );

  const sharedClassName = `inline-flex items-center justify-center ${className}`;

  if (href) {
    return (
      <Link
        ref={buttonRef as React.Ref<HTMLAnchorElement>}
        href={href}
        className={sharedClassName}
        aria-label={ariaLabel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={buttonRef as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      className={sharedClassName}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

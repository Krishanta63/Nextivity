
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  Suspense,
  type ReactNode,
  type MouseEvent,
} from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";

type TransitionContextType = {
  navigateTo: (href: string, label: string) => void;
};

const TransitionContext =
  createContext<TransitionContextType | null>(null);

type ProviderProps = {
  children: ReactNode;
};

function PageTransitionContent({ children }: ProviderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  const isTransitioning = useRef(false);
  const previousPath = useRef(pathname);

  const [destination, setDestination] = useState("NEXT CHAPTER");

  // Initial overlay position
  useEffect(() => {
    if (!overlayRef.current) return;

    gsap.set(overlayRef.current, {
      yPercent: 100,
      autoAlpha: 1,
      pointerEvents: "none",
    });

    gsap.set(textRef.current, {
      y: 40,
      opacity: 0,
    });
  }, []);

  // Start navigation transition
  const navigateTo = useCallback(
    (href: string, label: string) => {
      if (isTransitioning.current || href === pathname) return;

      const overlay = overlayRef.current;
      const text = textRef.current;

      if (!overlay || !text) {
        router.push(href);
        return;
      }

      isTransitioning.current = true;
      setDestination(label.toUpperCase());

      requestAnimationFrame(() => {
        const timeline = gsap.timeline();

        timeline
          .set(overlay, {
            pointerEvents: "auto",
          })
          .to(overlay, {
            yPercent: 0,
            duration: 0.85,
            ease: "power4.inOut",
          })
          .to(
            text,
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
            },
            "-=0.25"
          )
          .add(() => {
            router.push(href);
          });
      });
    },
    [pathname, router]
  );

  // Reveal the new page after route changes
  useEffect(() => {
    if (previousPath.current === pathname) return;

    previousPath.current = pathname;

    if (!isTransitioning.current) return;

    const overlay = overlayRef.current;
    const text = textRef.current;

    if (!overlay || !text) {
      isTransitioning.current = false;
      return;
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, {
          yPercent: 100,
          pointerEvents: "none",
        });

        isTransitioning.current = false;
      },
    });

    timeline
      .to(text, {
        y: -30,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      })
      .to(
        overlay,
        {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        },
        "-=0.05"
      );
  }, [pathname]);

  const contextValue = { navigateTo };

  return (
    <TransitionContext.Provider value={contextValue}>
      {children}

      {/* PAGE TRANSITION OVERLAY */}
      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-[#E62929] text-[#080808]"
        style={{ visibility: "visible" }}
        aria-hidden="true"
      >
        <div className="absolute top-8 left-6 right-6 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] md:left-12 md:right-12">
          <span>STUDIO®</span>
          <span>DESIGN × TECHNOLOGY</span>
        </div>

        <div className="overflow-hidden px-5">
          <h2
            ref={textRef}
            className="text-center text-[clamp(2.5rem,9vw,8rem)] font-black uppercase tracking-[-0.08em] leading-none"
          >
            {destination}
          </h2>
        </div>

        <div className="absolute bottom-8 left-6 right-6 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] md:left-12 md:right-12">
          <span>{`CREATING WHAT'S NEXT`}</span>
          <span>NEPAL — WORLDWIDE</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

// Provider with Suspense boundary
export function PageTransitionProvider({ children }: ProviderProps) {
  return (
    <Suspense fallback={<>{children}</>}>
      <PageTransitionContent>
        {children}
      </PageTransitionContent>
    </Suspense>
  );
}

// Reusable navigation hook
export function usePageTransition() {
  const context = useContext(TransitionContext);

  if (!context) {
    throw new Error(
      "usePageTransition must be used inside PageTransitionProvider"
    );
  }

  return context;
}

// Reusable animated Link
type TransitionLinkProps = {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
};

export function TransitionLink({
  href,
  label,
  children,
  className,
}: TransitionLinkProps) {
  const { navigateTo } = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigateTo(href, label);
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}

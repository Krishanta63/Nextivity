"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, X } from "lucide-react";
import { lenisInstance } from "@/components/animations/SmoothScroll";
import ThemeToggle from "@/components/ui/ThemeToggle";

// "#id" = a section on the home page. "/path" = a separate page.
const navLinks = [
  { number: "01", label: "Home", href: "#home" },
  { number: "02", label: "About", href: "#about" },
  { number: "03", label: "Services", href: "#services" },
  { number: "04", label: "Team", href: "#team" },
  { number: "05", label: "Selected Work", href: "#work" },
  { number: "06", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const container = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const menuTimeline = useRef<gsap.core.Timeline | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(0);

  useGSAP(
    () => {
      const menu = overlay.current;

      if (!menu) return;

      const links = menu.querySelectorAll(".menu-link");
      const details = menu.querySelectorAll(".menu-detail");

      gsap.set(menu, {
        autoAlpha: 0,
        yPercent: -3,
      });

      gsap.set(links, {
        yPercent: 110,
        opacity: 0,
        rotate: 3,
      });

      gsap.set(details, {
        y: 20,
        opacity: 0,
      });

      const tl = gsap.timeline({ paused: true });

      tl.to(menu, {
        autoAlpha: 1,
        yPercent: 0,
        duration: 0.6,
        ease: "power4.out",
      })
        .to(
          links,
          {
            yPercent: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .to(
          details,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.5"
        );

      menuTimeline.current = tl;
    },
    { scope: container }
  );

  const openMenu = () => {
    if (!menuTimeline.current) return;

    setIsOpen(true);

    if (overlay.current) {
      overlay.current.style.pointerEvents = "auto";
    }

    menuTimeline.current.play();
  };

  const closeMenu = () => {
    if (!menuTimeline.current) return;

    setIsOpen(false);

    menuTimeline.current.eventCallback("onReverseComplete", () => {
      if (overlay.current) {
        overlay.current.style.pointerEvents = "none";
      }
    });

    menuTimeline.current.reverse();
  };

  // Close the menu with the Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleNavigation = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    closeMenu();

    // 1) A separate page, like /about
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }

    // 2) A section link while you are on another page: go home first, then to the section
    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }

    // 3) A section on the home page: smooth scroll
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    // Show the little scrolling mouse while the page glides there
    window.dispatchEvent(
      new CustomEvent("nextivity:scroll-guide", {
        detail: {
          label: navLinks.find((l) => l.href === href)?.label ?? "",
          duration: 1.5,
          up: target.getBoundingClientRect().top < 0,
        },
      })
    );

    if (lenisInstance) {
      lenisInstance.scrollTo(target, {
        offset: -20,
        duration: 1.5,
      });
    } else {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header ref={container} className="relative z-[100]">

      {/* TOP NAVIGATION */}
      <nav className="container-main flex items-center justify-between py-7">

        <a
          href="#home"
          onClick={(e) => handleNavigation(e, "#home")}
          className="text-2xl font-extrabold tracking-tighter"
        >
          NEXTIVITY<span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            onClick={isOpen ? closeMenu : openMenu}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="group flex items-center gap-4 border border-white/20 rounded-full px-5 py-3 text-xs uppercase tracking-widest hover:bg-[#E62929] hover:text-[#080808] hover:border-[#E62929] transition-all duration-300"
          >
            <span>{isOpen ? "Close" : "Menu"}</span>

            {isOpen ? (
              <X size={15} />
            ) : (
              <span className="flex flex-col gap-[4px]">
                <span className="w-4 h-[1px] bg-current" />
                <span className="w-4 h-[1px] bg-current" />
              </span>
            )}
          </button>
        </div>

      </nav>

      {/* FULLSCREEN MENU */}
      <div
        ref={overlay}
        className="menu-overlay fixed inset-0 z-[200] bg-[#080808] text-[#F5F5F5] px-5 md:px-12 py-7 flex flex-col"
        style={{ visibility: "hidden", pointerEvents: "none" }}
        aria-hidden={!isOpen}
      >

        {/* MENU HEADER */}
        <div className="flex justify-between items-center">

          <a
            href="#home"
            onClick={(e) => handleNavigation(e, "#home")}
            className="text-2xl font-extrabold tracking-tighter"
          >
            NEXTIVITY<span className="text-accent">.</span>
          </a>

          <div className="flex items-center gap-5">
            <ThemeToggle />

            <button
              onClick={closeMenu}
              className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#999999] hover:text-[#E62929] transition-colors"
            >
              CLOSE <X size={18} />
            </button>
          </div>

        </div>

        {/* MENU CONTENT */}
        <div className="flex-1 flex flex-col md:flex-row md:items-center justify-center gap-10 md:gap-20">

          {/* NAV LINKS */}
          <div className="flex-1">

            <p className="menu-detail section-label mb-8">
              NAVIGATION / EXPLORE
            </p>

            <div className="flex flex-col items-start">

              {navLinks.map((link, index) => (
                <div
                  key={link.number}
                  className="overflow-hidden"
                >
                  <a
                    href={link.href}
                    onMouseEnter={() => setActiveLink(index)}
                    onClick={(e) => handleNavigation(e, link.href)}
                    className={`menu-link flex items-center gap-4 md:gap-6 text-[clamp(2.5rem,6vw,5.5rem)] font-bold uppercase tracking-[-0.07em] leading-[1.1] transition-colors duration-300 ${
                      activeLink === index
                        ? "text-[#E62929]"
                        : "text-[#F5F5F5]/35 hover:text-[#F5F5F5]"
                    }`}
                  >
                    <span className="text-xs md:text-sm font-normal tracking-normal text-[#999999]">
                      {link.number}
                    </span>

                    {link.label}

                    <ArrowUpRight
                      className="w-6 h-6 md:w-10 md:h-10"
                    />
                  </a>
                </div>
              ))}

            </div>
          </div>

          {/* RIGHT INFORMATION */}
          <div className="hidden md:flex flex-col justify-between self-stretch w-[260px] py-12">

            <div className="menu-detail">
              <p className="section-label mb-5">
                YOU ARE EXPLORING
              </p>

              <span className="text-7xl font-bold text-[#E62929] tracking-tighter">
                {navLinks[activeLink].number}
              </span>

              <h3 className="text-2xl font-semibold mt-3">
                {navLinks[activeLink].label}
              </h3>
            </div>

            <div className="menu-detail">
              <p className="section-label mb-3">{`LET'S CONNECT`}</p>

              <a
                href="mailto:nextivityhub@gmail.com"
                className="text-sm hover:text-[#E62929] transition-colors"
              >
                Nextivityhub@gmail.com ↗
              </a>

              <p className="text-xs text-[#999999] mt-5 leading-6">
                We create meaningful digital experiences through design,
                technology and creativity.
              </p>
            </div>

          </div>

        </div>

        {/* MENU FOOTER */}
        <div className="menu-detail border-t border-white/10 pt-5 flex justify-between text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-[#999999]">

          <span>DESIGN × TECHNOLOGY × CREATIVITY</span>

          <span>{`CREATING WHAT'S NEXT ↗`}</span>

        </div>

      </div>

    </header>
  );
}
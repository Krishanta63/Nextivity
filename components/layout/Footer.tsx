"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  

useGSAP(
  () => {
    const footerTimeline = gsap.timeline({
      paused: true,
    });

    footerTimeline
      .from(".footer-label", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
      .from(
        ".footer-heading",
        {
          yPercent: 110,
          opacity: 0,
          duration: 1.1,
          ease: "power4.out",
        },
        "-=0.2"
      )
      .from(
        ".footer-top-button",
        {
          scale: 0,
          rotation: -90,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.7"
      )
      .from(
        ".footer-brand",
        {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: "power4.out",
        },
        "-=0.2"
      )
      .from(
        ".footer-column",
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.5"
      )
      .from(
        ".footer-bottom",
        {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.3"
      );

    ScrollTrigger.create({
      trigger: footerRef.current,
      start: "top 85%",
      onEnter: () => {
        footerTimeline.restart();
      },
      onLeaveBack: () => {
        footerTimeline.pause(0);
      },
    });
  },
  {
    scope: footerRef,
  }
);



  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="agency-footer"
    >
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-reveal">
            <span className="footer-label">
              <span className="footer-status-dot" />
              AVAILABLE FOR SELECT PROJECTS
            </span>

            <h2 className="footer-heading">
              HAVE A GOOD
              <br />
              <span>ONE.</span>
            </h2>
          </div>

          <button
            onClick={scrollToTop}
            className="footer-top-button footer-reveal"
            aria-label="Back to top"
          >
            <ArrowUp size={24} />
          </button>
        </div>

        <div className="footer-middle">
          <div className="footer-brand footer-reveal">
            NEXTIVITY<span>.</span>
          </div>

          <div className="footer-column footer-reveal">
            <p className="footer-column-title">EXPLORE</p>

            <Link href="/">Home</Link>
            <Link href="#about">About</Link>
            <Link href="#services">Services</Link>
            <Link href="#work">Selected Work</Link>
            <Link href="#contact">Contact</Link>
          </div>

          <div className="footer-column footer-reveal">
            <p className="footer-column-title">CONNECT</p>

            <a href="https://www.instagram.com/nex.tivity?fqnt=cXIwYXdpOHdodXE2" target="_blank">
              Instagram <ArrowUpRight size={14} />
            </a>

            <a href="https://www.facebook.com/share/18kkP3rtdP/?mibextid=wwXIfr" target="_blank">
              Facebook <ArrowUpRight size={14} />
            </a>

            <a href="https://www.tiktok.com/@nextivity?_r=1&_t=ZS-9CTGpCH7DBI" target="_blank">
              Tiktok <ArrowUpRight size={14} />
            </a>

            {/* <a href="https://dribbble.com/" target="_blank">
              Dribbble <ArrowUpRight size={14} />
            </a> */}
          </div>

          <div className="footer-column footer-reveal">
            <p className="footer-column-title">GET IN TOUCH</p>

            <a href="mailto:nextivityhub@gmail.com">
              nextivityhub@gmail.com
              <ArrowUpRight size={14} />
            </a>

            <p>Kathmandu, Nepal</p>
          </div>
        </div>

        <div className="footer-bottom footer-reveal">
          <p>© {new Date().getFullYear()} NEXTIVITY. ALL RIGHTS RESERVED.</p>

          <p>DESIGNED WITH INTENTION. BUILT FOR IMPACT.</p>

          <button onClick={scrollToTop}>
            BACK TO TOP <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
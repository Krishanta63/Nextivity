
"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
    siReact,
    siNextdotjs,
    siFigma,
    siBlender,
    siFlutter,
} from "simple-icons";

const stats = [
    {
        number: "01",
        suffix: "+",
        label: "Creative thinking",
    },
    {
        number: "∞",
        suffix: "",
        label: "Possibilities",
    },
    {
        number: "360",
        suffix: "°",
        label: "Digital solutions",
    },
];
const techStack = [
    { name: "React", icon: siReact, position: "tech-react" },
    { name: "Next.js", icon: siNextdotjs, position: "tech-next" },
    { name: "Figma", icon: siFigma, position: "tech-figma" },
    //   { name: "Photoshop", icon: siAdobephotoshop, position: "tech-photoshop" },
    //   { name: "Illustrator", icon: siAdobeillustrator, position: "tech-illustrator" },
    //   { name: "After Effects", icon: siAdobeaftereffects, position: "tech-aftereffects" },
    // { name: "Blender", icon: siBlender, position: "tech-blender" },
    { name: "Flutter", icon: siFlutter, position: "tech-flutter" },
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;

            if (!section) return;

            const mm = gsap.matchMedia();

            // DESKTOP ANIMATION
            mm.add("(min-width: 769px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: "+=1300",
                        scrub: 1,
                        pin: ".about-inner",
                        anticipatePin: 1,
                    },
                });

                tl.from(".about-label", {
                    opacity: 0,
                    y: 30,
                    duration: 0.5,
                })
                    .from(
                        ".about-heading-line",
                        {
                            yPercent: 110,
                            opacity: 0,
                            stagger: 0.18,
                            duration: 1,
                            ease: "power4.out",
                        },
                        "-=0.2"
                    )
                    .from(
                        ".about-description",
                        {
                            y: 40,
                            opacity: 0,
                            duration: 0.7,
                        },
                        "-=0.4"
                    )
                    .from(
                        ".about-stat",
                        {
                            y: 40,
                            opacity: 0,
                            stagger: 0.15,
                            duration: 0.6,
                        },
                        "-=0.3"
                    )
                    .from(
                        ".about-visual",
                        {
                            scale: 0.75,
                            rotation: -15,
                            opacity: 0,
                            duration: 1,
                            ease: "power3.out",
                        },
                        "-=0.8"
                    )
                    .to(
                        ".about-visual",
                        {
                            rotation: 15,
                            y: -20,
                            duration: 1,
                            ease: "none",
                        },
                        "-=0.2"
                    );

                return () => {
                    tl.scrollTrigger?.kill();
                    tl.kill();
                };
            });

            // MOBILE ANIMATION
            mm.add("(max-width: 768px)", () => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,
                        start: "top 75%",
                        toggleActions: "play none none reverse",
                    },
                });

                tl.from(".about-label", {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                })
                    .from(
                        ".about-heading-line",
                        {
                            y: 50,
                            opacity: 0,
                            stagger: 0.15,
                            duration: 0.8,
                            ease: "power3.out",
                        },
                        "-=0.2"
                    )
                    .from(
                        ".about-description, .about-stat, .about-visual",
                        {
                            opacity: 0,
                            y: 30,
                            stagger: 0.15,
                            duration: 0.6,
                        },
                        "-=0.3"
                    );

                return () => {
                    tl.scrollTrigger?.kill();
                    tl.kill();
                };
            });

            return () => mm.revert();
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="about"
            className="about-section relative bg-[#111111]"
        >
            <div className="about-inner container-main min-h-screen flex flex-col justify-center py-24 md:py-20">

                {/* SECTION LABEL */}
                <div className="about-label flex items-center justify-between mb-14">

                    <div className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-[#E62929] rounded-full" />
                        <span className="section-label">
                            01 / WHO WE ARE
                        </span>
                    </div>

                    <span className="section-label hidden md:block">
                        INDEPENDENT DIGITAL STUDIO
                    </span>

                </div>

                {/* MAIN CONTENT */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-12 lg:gap-20 items-center">

                    {/* LEFT CONTENT */}
                    <div>

                        <h2 className="about-heading text-[clamp(3.1rem,7.5vw,8rem)] font-extrabold tracking-[-0.085em] leading-[0.95] uppercase">

                            <span className="about-heading-mask block">
                                <span className="about-heading-line block">
                                    {`WE DON'T JUST`}
                                </span>
                            </span>

                            <span className="about-heading-mask block">
                                <span className="about-heading-line block text-outline">
                                    BUILD WEBSITES.
                                </span>
                            </span>

                            <span className="about-heading-mask block">
                                <span className="about-heading-line block text-[#E62929]">
                                    WE BUILD
                                </span>
                            </span>

                            <span className="about-heading-mask block">
                                <span className="about-heading-line block">
                                    {`WHAT'S NEXT.`}
                                </span>
                            </span>

                        </h2>

                        {/* DESCRIPTION */}
                        <div className="about-description mt-12 max-w-xl">

                            <p className="text-[#999999] text-sm md:text-base leading-8">
                                We bring together design, technology and imagination
                                to create meaningful digital experiences that help
                                businesses grow and ideas become reality.
                            </p>

                            <a
                                href="#services"
                                className="inline-flex items-center gap-3 mt-7 text-xs uppercase tracking-[0.15em] text-[#E62929] group"
                            >
                                Discover what we do

                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </a>

                        </div>

                    </div>

                    {/* RIGHT VISUAL */}

                    {/* RIGHT VISUAL - DIGITAL CREATIVE ECOSYSTEM */}
                    <div className="relative min-h-[340px] md:min-h-[420px] flex items-center justify-center">

                        <div className="about-visual relative w-full max-w-[340px] aspect-square">

                            {/* Outer orbit */}
                            <div className="absolute inset-0 rounded-full border border-[#E62929]/20" />

                            {/* Inner orbit */}
                            <div className="absolute inset-[14%] rounded-full border border-dashed border-[#E62929]/20" />

                            {/* Decorative orbit dots */}
                            <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E62929]" />
                            <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E62929]" />

                            {/* Center circle */}
                            <div className="absolute inset-[27%] rounded-full bg-[#E62929] shadow-[0_0_80px_rgba(163,230,53,0.18)] flex flex-col items-center justify-center text-center">

                                <span className="text-[#080808] text-3xl md:text-4xl font-extrabold tracking-[-0.1em]">
                                    360°
                                </span>

                                <span className="text-[#080808]/70 text-[8px] font-bold uppercase tracking-[0.2em] mt-1">
                                    Digital Studio
                                </span>

                            </div>

                            {/* Technology logos */}
                            {techStack.map((tool) => (
                                <div
                                    key={tool.name}
                                    className={`about-tech-item ${tool.position} absolute z-10`}
                                >
                                    <div className="group relative w-[58px] h-[58px] md:w-[66px] md:h-[66px] rounded-2xl bg-[#202820] border border-white/10 flex items-center justify-center shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#E62929]/60 hover:bg-[#293329]">

                                        <svg
                                            viewBox="0 0 24 24"
                                            className="w-7 h-7 md:w-8 md:h-8"
                                            fill={`#${tool.icon.hex}`}
                                            role="img"
                                            aria-label={tool.name}
                                        >
                                            <path d={tool.icon.path} />
                                        </svg>

                                        {/* Tooltip */}
                                        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#E62929] px-3 py-1 text-[9px] font-bold text-[#080808] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                            {tool.name}
                                        </span>

                                    </div>
                                </div>
                            ))}

                        </div>

                    </div>


                </div>

                {/* STATS */}
                <div className="mt-20 md:mt-24 grid grid-cols-3 border-t border-white/10 pt-8 gap-4">

                    {stats.map((stat) => (
                        <div key={stat.label} className="about-stat">

                            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter text-[#E62929]">
                                {stat.number}
                                <span>{stat.suffix}</span>
                            </h3>

                            <p className="section-label mt-3">
                                {stat.label}
                            </p>

                        </div>
                    ))}

                </div>

                {/* SCROLL INDICATOR */}
                <div className="about-label mt-12 flex justify-between items-center">

                    <span className="section-label">
                        THINK BEYOND THE ORDINARY
                    </span>

                    <ArrowDown
                        size={18}
                        className="text-[#E62929]"
                    />

                </div>

            </div>
        </section>
    );
}

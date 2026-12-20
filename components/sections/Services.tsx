
"use client";

import { useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Plus } from "lucide-react";

const services = [
    {
        number: "01",
        title: "WEB DEVELOPMENT",
        category: "DIGITAL EXPERIENCES",
        description:
            "We build fast, responsive and visually engaging websites that turn ideas into powerful digital experiences. From business websites to creative portfolios, we create digital experiences that make your brand stand out.",
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000",
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
        number: "02",
        title: "WEB APPLICATIONS",
        category: "DIGITAL PRODUCTS",
        description:
            "From dashboards to complex platforms, we develop scalable web applications designed around real business needs. We focus on functionality, performance and seamless user experiences.",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000",
        tags: ["Full Stack", "SaaS", "Dashboards", "APIs"],
    },
    {
        number: "03",
        title: "MOBILE APPLICATIONS",
        category: "MOBILE EXPERIENCES",
        description:
            "We create intuitive mobile experiences that connect people with your business through thoughtful functionality and engaging design.",
        image:
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000",
        tags: ["iOS", "Android", "React Native", "Flutter"],
    },
    {
        number: "04",
        title: "UI / UX DESIGN",
        category: "DESIGN & STRATEGY",
        description:
            "We combine user research, creative thinking and interface design to make digital products simple, intuitive and enjoyable to use.",
        image:
            "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1000",
        tags: ["Research", "Wireframes", "Prototyping", "Figma"],
    },
    {
        number: "05",
        title: "GRAPHIC DESIGN",
        category: "VISUAL IDENTITY",
        description:
            "We create distinctive visual identities, brand systems and graphics that give businesses a recognizable personality and a consistent visual voice.",
        image:
            "https://images.unsplash.com/photo-1634942536790-2536c0d6ee36?w=1000",
        tags: ["Branding", "Identity", "Print Design", "Graphics"],
    },
    {
        number: "06",
        title: "MOTION GRAPHICS",
        category: "MOTION & STORYTELLING",
        description:
            "We bring ideas to life through motion, animation and visual storytelling that captures attention and communicates meaning.",
        image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1000",
        tags: ["Animation", "Motion", "3D", "Visual Effects"],
    },
];

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const detailRefs = useRef<(HTMLDivElement | null)[]>([]);

    const moveX = useRef<((value: number) => void) | null>(null);
    const moveY = useRef<((value: number) => void) | null>(null);

    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // Desktop floating image preview movement
    useGSAP(
        () => {
            const preview = previewRef.current;
            if (!preview) return;

            gsap.set(preview, {
                xPercent: -50,
                yPercent: -50,
                scale: 0.7,
                opacity: 0,
                rotation: -8,
            });

            moveX.current = gsap.quickTo(preview, "x", {
                duration: 0.45,
                ease: "power3.out",
            });

            moveY.current = gsap.quickTo(preview, "y", {
                duration: 0.45,
                ease: "power3.out",
            });

            return () => {
                moveX.current = null;
                moveY.current = null;
            };
        },
        { scope: sectionRef }
    );

    // Animate the expanded service content
    useGSAP(
        () => {
            if (activeIndex === null) return;

            const panel = detailRefs.current[activeIndex];
            if (!panel) return;

            const content = panel.querySelector(".service-detail-content");

            if (!content) return;

            gsap.fromTo(
                content,
                {
                    opacity: 0,
                    y: 25,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    ease: "power3.out",
                }
            );
        },
        {
            scope: sectionRef,
            dependencies: [activeIndex],
            revertOnUpdate: true,
        }
    );

    const handleMouseMove = (
        event: React.MouseEvent<HTMLElement>
    ) => {
        if (window.matchMedia("(hover: none)").matches) return;

        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();

        moveX.current?.(event.clientX - rect.left + 190);
        moveY.current?.(event.clientY - rect.top - 130);
    };

    const handleMouseEnter = (index: number) => {
        if (window.matchMedia("(hover: none)").matches) return;

        setHoveredIndex(index);

        gsap.to(previewRef.current, {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
        });

        gsap.fromTo(
            ".service-preview-image",
            {
                scale: 1.2,
                opacity: 0.5,
            },
            {
                scale: 1,
                opacity: 1,
                duration: 0.7,
                ease: "power3.out",
                overwrite: "auto",
            }
        );
    };

    const handleMouseLeave = () => {
        setHoveredIndex(null);

        gsap.to(previewRef.current, {
            opacity: 0,
            scale: 0.7,
            rotation: -8,
            duration: 0.35,
            ease: "power3.inOut",
            overwrite: "auto",
        });
    };

    const toggleService = (index: number) => {
        setActiveIndex((current) =>
            current === index ? null : index
        );
    };

    const previewService =
        hoveredIndex !== null ? services[hoveredIndex] : null;

    return (
        <section
            ref={sectionRef}
            id="services"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="services-section relative overflow-hidden bg-[#080808] py-28 text-[#F5F5F5] md:py-40"
        >
            <div className="container-main">

                {/* SECTION HEADER */}
                <div className="services-header mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
                    <div>
                        <div className="mb-7 flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-[#E62929]" />

                            <p className="section-label">
                                02 / WHAT WE DO
                            </p>
                        </div>

                        <h2 className="text-[clamp(3.5rem,8vw,8rem)] font-extrabold leading-[0.85] tracking-[-0.08em]">
                            OUR
                            <br />
                            <span className="text-[#E62929]">
                                SERVICES.
                            </span>
                        </h2>
                    </div>

                    <div className="max-w-xs">
                        <p className="text-sm leading-7 text-[#999999] md:text-base">
                            From the first idea to the final experience, we
                            bring design, technology and creativity together
                            to move your business forward.
                        </p>
                    </div>
                </div>

                {/* SERVICES LIST */}
                <div className="services-list border-t border-white/15">
                    {services.map((service, index) => {
                        const isActive = activeIndex === index;

                        return (
                            <div
                                key={service.number}
                                className={`service-item group relative border-b border-white/15 transition-colors duration-500 ${isActive ? "is-active" : ""
                                    }`}
                            >
                                {/* SERVICE ROW */}
                                <button
                                    type="button"
                                    className="service-row flex w-full items-center justify-between gap-4 py-8 text-left md:py-10"
                                    onClick={() => toggleService(index)}
                                    onMouseEnter={() => handleMouseEnter(index)}
                                    onMouseLeave={handleMouseLeave}
                                    aria-expanded={isActive}
                                    aria-controls={`service-details-${service.number}`}
                                >
                                    <div className="flex items-start gap-4 md:items-center md:gap-10">
                                        <span className="service-number pt-3 text-xs text-[#999999] md:pt-0">
                                            {service.number}
                                        </span>

                                        <div>
                                            <span className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-[#999999] md:hidden">
                                                {service.category}
                                            </span>

                                            <h3 className="service-title text-[clamp(1.65rem,5.5vw,5.2rem)] font-bold uppercase leading-none tracking-[-0.065em] transition-colors duration-300">
                                                {service.title}
                                            </h3>
                                        </div>
                                    </div>

                                    <div
                                        className={`service-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition-all duration-500 md:h-14 md:w-14 ${isActive
                                            ? "rotate-45 border-[#E62929] bg-[#E62929] text-white"
                                            : ""
                                            }`}
                                    >
                                        <Plus size={22} />
                                    </div>
                                </button>

                                {/* EXPANDABLE SERVICE DETAILS */}
                                <div
                                    id={`service-details-${service.number}`}
                                    ref={(element) => {
                                        detailRefs.current[index] = element;
                                    }}
                                    aria-hidden={!isActive}
                                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                                        ? "grid-rows-[1fr] pb-10 opacity-100 md:pb-14"
                                        : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="service-detail-content grid gap-8 pl-9 pr-1 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:pl-[calc(2.5rem+2.5vw)]">

                                            {/* IMAGE */}
                                            <div className="service-detail-image relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 md:aspect-[5/4]">
                                                <div
                                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                                                    style={{
                                                        backgroundImage: `url("${service.image}")`,
                                                    }}
                                                />

                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                                <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-white/70">
                                                    {service.category}
                                                </span>
                                            </div>

                                            {/* CONTENT */}
                                            <div className="flex flex-col justify-center">
                                                <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#E62929]">
                                                    WHAT WE DELIVER / {service.number}
                                                </p>

                                                <h4 className="mb-5 text-2xl font-semibold uppercase leading-tight tracking-[-0.04em] md:text-4xl">
                                                    {service.title}
                                                </h4>

                                                <p className="max-w-xl text-sm leading-7 text-[#999999] md:text-base">
                                                    {service.description}
                                                </p>

                                                {/* SERVICE TAGS */}
                                                <div className="mt-7 flex flex-wrap gap-2">
                                                    {service.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="rounded-full border border-white/15 px-4 py-2 text-[9px] uppercase tracking-wider text-white/75 transition-colors duration-300 hover:border-[#E62929] hover:text-[#E62929]"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* CTA */}
                                                <a
                                                    href="#contact"
                                                    onClick={() => setActiveIndex(null)}
                                                    className="group/project mt-9 inline-flex w-fit items-center gap-3 border-b border-[#E62929] pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E62929]"
                                                >
                                                    START A PROJECT

                                                    <ArrowUpRight
                                                        size={17}
                                                        className="transition-transform duration-300 group-hover/project:translate-x-1 group-hover/project:-translate-y-1"
                                                    />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* SECTION FOOTER */}
                <div className="services-footer mt-12 flex flex-col justify-between gap-6 md:flex-row">
                    <p className="section-label">
                        GOOD IDEAS DESERVE GREAT EXECUTION.
                    </p>

                    <a
                        href="#contact"
                        className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-[#E62929]"
                    >
                        Have a project in mind?

                        <Plus
                            size={17}
                            className="transition-transform duration-300 group-hover:rotate-90"
                        />
                    </a>
                </div>
            </div>

            {/* FLOATING IMAGE PREVIEW - DESKTOP HOVER */}
            <div
                ref={previewRef}
                className="service-preview pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
            >
                <div className="relative aspect-[4/3] w-[280px] overflow-hidden rounded-xl border border-white/20 bg-[#111111] shadow-2xl lg:w-[350px]">
                    <div
                        className="service-preview-image absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: previewService
                                ? `url("${previewService.image}")`
                                : "none",
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-white/60">
                                {previewService?.category ?? "OUR SERVICES"}
                            </p>

                            <p className="mt-1 text-sm font-semibold">
                                {previewService?.title ?? "CREATIVE STUDIO"}
                            </p>
                        </div>

                        <ArrowUpRight size={18} className="text-[#E62929]" />
                    </div>
                </div>
            </div>
        </section>
    );
}

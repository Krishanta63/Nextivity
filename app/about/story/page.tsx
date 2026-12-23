
"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/layout/Footer";
import "../about.css";
import Link from "next/link";
import Image from "next/image";
import { X, ArrowUpRight, ArrowLeft } from "lucide-react";

const team = [
    {
        number: "01",
        name: "Biswash",
        skill: "BACKEND DEVELOPMENT",
        role: "Backend Developer",
        description: "Building the logic behind digital experiences.",
        details:
            "Biswash focuses on backend development and the MERN stack. He works on building reliable server-side systems, managing databases, and making sure everything works smoothly behind the scenes.",
        image: "/images/team/Biswashh.jpeg",
        // image: "/public/images/team/Biswashh.jpeg",
    },
    {
        number: "02",
        name: "Krishanta",
        skill: "FRONTEND DEVELOPMENT",
        role: "Frontend Developer & UI/UX Designer",
        description: "Turning ideas into interactive experiences.",
        details:
            "Krishanta focuses on frontend development and UI/UX design. He brings ideas to life through thoughtful interfaces, smooth interactions, and engaging digital experiences.",
        image: "/images/team/krishanta.jpeg",
    },
    {
        number: "03",
        name: "Kiran",
        skill: "GRAPHIC & MOTION DESIGN",
        role: "Graphic & Motion Designer",
        description: "Giving ideas a visual identity.",
        details:
            "Kiran works on graphic design and motion design, creating visual identities and engaging animations that help brands communicate their ideas.",
        image: "/images/team/Kirann.jpeg",
    },
    {
        number: "04",
        name: "Abshiek",
        skill: "VIDEO & GRAPHIC DESIGN",
        role: "Video Editor & Graphic Designer",
        description: "Creating visuals that tell stories.",
        details:
            "Abshiek focuses on video editing and graphic design. He combines visuals, storytelling, and creativity to create content that captures attention.",
        image: "/images/team/Ab.jpeg",
    },
    {
        number: "05",
        name: "Ajay",
        skill: "PROJECT MANAGEMENT",
        role: "Project Manager",
        description: "Keeping ideas and people moving forward.",
        details:
            "Ajay coordinates projects, manages workflows, and helps the team stay organized so that creative ideas turn into completed projects.",
        image: "/images/team/Ajay.jpeg",
    },
];

export default function AboutPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [selectedMember, setSelectedMember] = useState<
        (typeof team)[number] | null
    >(null);

    useGSAP(
        () => {
            gsap.registerPlugin(ScrollTrigger);

            const mm = gsap.matchMedia();

            // Opening animation
            gsap
                .timeline({ defaults: { ease: "power3.out" } })
                .from(".about-eyebrow", {
                    y: 25,
                    opacity: 0,
                    duration: 0.8,
                })
                .from(
                    ".about-hero-line",
                    {
                        yPercent: 110,
                        opacity: 0,
                        stagger: 0.15,
                        duration: 1,
                    },
                    "-=0.4"
                )
                .from(
                    ".about-hero-image",
                    {
                        scale: 1.15,
                        opacity: 0,
                        duration: 1.4,
                    },
                    "-=0.8"
                );

            // Desktop pinned storytelling
            mm.add("(min-width: 900px)", () => {
                const story = gsap.timeline({
                    scrollTrigger: {
                        trigger: ".origin-section",
                        start: "top top",
                        end: "+=1200",
                        pin: ".origin-inner",
                        scrub: 1,
                        anticipatePin: 1,
                    },
                });

                story
                    .from(".origin-label", {
                        opacity: 0,
                        y: 30,
                    })
                    .from(
                        ".origin-heading span",
                        {
                            yPercent: 110,
                            stagger: 0.15,
                            opacity: 0,
                        },
                        "-=0.2"
                    )
                    .from(
                        ".origin-copy",
                        {
                            opacity: 0,
                            y: 40,
                        },
                        "-=0.1"
                    )
                    .from(
                        ".origin-image",
                        {
                            scale: 0.8,
                            rotate: -5,
                            opacity: 0,
                        },
                        "-=0.3"
                    )
                    .to(".origin-image", {
                        scale: 1.05,
                        rotate: 0,
                    })
                    .to(".origin-heading", {
                        x: -80,
                    });
            });

            // The idea section
            gsap.from(".idea-word", {
                yPercent: 120,
                opacity: 0,
                stagger: 0.12,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: ".idea-section",
                    start: "top 75%",
                },
            });

            gsap.from(".idea-caption", {
                opacity: 0,
                y: 30,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".idea-section",
                    start: "top 65%",
                },
            });

            // Team cards
            gsap.from(".team-card", {
                y: 70,
                opacity: 0,
                stagger: 0.15,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".team-grid",
                    start: "top 80%",
                },
            });

            // Final CTA
            gsap.from(".about-cta-content > *", {
                y: 50,
                opacity: 0,
                stagger: 0.15,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".about-cta",
                    start: "top 75%",
                },
            });

            // Mobile: avoid pinned storytelling
            mm.add("(max-width: 899px)", () => {
                gsap.utils.toArray<HTMLElement>(".mobile-reveal").forEach((element) => {
                    gsap.from(element, {
                        y: 45,
                        opacity: 0,
                        duration: 0.9,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: element,
                            start: "top 88%",
                        },
                    });
                });
            });

            return () => mm.revert();
        },
        { scope: pageRef }
    );

    return (
        <div ref={pageRef} className="about-page">
            <Link
            href="/#about"
            className="detail-back flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-[#999999] hover:text-[#E62929] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to About
          </Link>

            {/* HERO */}
            <section className="about-hero">
                <div className="about-hero-top">
                    <span className="about-eyebrow">
                        <span className="red-dot" />
                        THE STORY BEHIND NEXTIVITY
                    </span>
                    <span className="about-hero-index">ABOUT / 001</span>
                </div>

                <div className="about-hero-title">
                    <div className="line-mask">
                        <h1 className="about-hero-line">
                            WE STARTED
                        </h1>
                    </div>
                    <div className="line-mask">
                        <h1 className="about-hero-line">
                            WITH <span>CHIYA.</span>
                        </h1>
                    </div>
                </div>

                <div className="about-hero-bottom">
                    <p>
                        Five friends. Different skills. One unexpected idea.
                        A story that started with a cup of milk tea.
                    </p>
                    <span className="scroll-indicator">
                        SCROLL TO DISCOVER <span>↓</span>
                    </span>
                </div>

                <div className="about-hero-image">
                    <div className="hero-image-overlay" />
                    <div className="hero-image-caption">
                        <span>THE PLACE WHERE IT ALL BEGAN</span>
                        <span>CHIYA BAR — NEPAL</span>
                    </div>
                </div>
            </section>

            {/* ORIGIN STORY */}
            <section className="origin-section">
                <div className="origin-inner">
                    <div className="origin-left">
                        <span className="origin-label">
                            01 / THE BEGINNING
                        </span>

                        <h2 className="origin-heading">
                            <span>NOT AN</span>
                            <span>OFFICE.</span>
                            <span>NOT A</span>
                            <span>BOARDROOM.</span>
                            <span className="red-text">JUST CHIYA.</span>
                        </h2>

                        <p className="origin-copy">
                            We were college friends with different interests,
                            different skills and a habit of meeting at Chiya Bar
                            after college. Almost every day, we would sit together
                            over a cup of milk tea and talk about life, our dreams,
                            technology, future plans and everything in between.
                            <br /><br />
                            Some conversations were serious. Some were completely
                            random. But those everyday conversations slowly became
                            the beginning of something bigger.
                        </p>
                    </div>

                    <div className="origin-right">
                        <div className="origin-image">
                            <div className="origin-image-label">
                                <span>THE DAILY RITUAL</span>
                                <span>01 — 05</span>
                            </div>
                        </div>
                        <span className="origin-image-note">
                            A small cup. A thousand possibilities.
                        </span>
                    </div>
                </div>
            </section>

            {/* THE IDEA */}
            <section className="idea-section">
                <div className="idea-top">
                    <span>02 / THE RANDOM IDEA</span>
                    <span>ONE CONVERSATION CHANGED EVERYTHING</span>
                </div>

                <div className="idea-main">
                    <div className="idea-line">
                        <span className="idea-word">WHAT</span>
                        <span className="idea-word red-text">IF</span>
                    </div>
                    <div className="idea-line">
                        <span className="idea-word">WE</span>
                        <span className="idea-word">STARTED</span>
                    </div>
                    <div className="idea-line">
                        <span className="idea-word">OUR OWN</span>
                    </div>
                    <div className="idea-line">
                        <span className="idea-word red-text">AGENCY?</span>
                    </div>
                </div>

                <div className="idea-bottom">
                    <p className="idea-caption">
                        It started as a joke. Then we started believing in it.
                        And eventually, we decided to build it.
                    </p>
                    <span className="idea-stamp">THE IDEA THAT BECAME REAL.</span>
                </div>
            </section>

            {/* THE TRANSFORMATION */}
            <section className="transformation-section">
                <div className="transformation-heading mobile-reveal">
                    <span>03 / FROM IDEA TO REALITY</span>
                    <h2>
                        ONE TEAM.
                        <br />
                        <span className="red-text">MANY POSSIBILITIES.</span>
                    </h2>
                </div>

                <div className="transformation-content">
                    <div className="transformation-image mobile-reveal" />

                    <div className="transformation-copy mobile-reveal">
                        <span className="small-label">THE NEXT CHAPTER</span>
                        <h3>
                            DIFFERENT SKILLS.
                            <br />
                            ONE DIRECTION.
                        </h3>
                        <p>
                            We realized that each of us brought something different.
                            Backend development, frontend development, UI/UX,
                            graphic design, motion graphics, video editing and
                            project management.
                            <br /><br />
                            Instead of keeping those skills separate, we decided
                            to bring them together. We started building our identity,
                            our website and our social presence. The joke was no
                            longer just a joke. It had become Nextivity.
                        </p>
                    </div>
                </div>
            </section>

            {/* TEAM */}
            <section className="team-section">
                <div className="team-heading">
                    <div>
                        <span>04 / THE PEOPLE</span>
                        <h2>
                            MEET THE
                            <br />
                            <span className="red-text">MINDS BEHIND IT.</span>
                        </h2>
                    </div>
                    <p>
                        Different perspectives. Different creative strengths.
                        One shared ambition to make something meaningful.
                    </p>
                </div>

                <div className="team-grid">
                    {team.map((member) => (
                        <button
                            className="team-card"
                            key={member.number}
                            onClick={() => setSelectedMember(member)}
                            type="button"
                        >
                            <div className="team-card-top">
                                <span>{member.number} / 05</span>
                                <span className="team-card-arrow">↗</span>
                            </div>

                            <div className="team-card-image">
                                <Image
                                    src={member.image}
                                    alt={`${member.name} - ${member.role}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="team-member-photo"
                                />

                                <div className="team-card-image-overlay" />
                            </div>

                            <div className="team-card-info">
                                <span className="team-skill">{member.skill}</span>
                                <h3>{member.name}</h3>
                                <h4>{member.role}</h4>
                                <p>{member.description}</p>
                            </div>
                        </button>
                    ))}
                </div>
                {selectedMember && (
                    <div
                        className="team-modal"
                        onClick={() => setSelectedMember(null)}
                    >
                        <div
                            className="team-modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="team-modal-close"
                                onClick={() => setSelectedMember(null)}
                                aria-label="Close team member details"
                                type="button"
                            >
                                <X size={24} />
                            </button>

                            <div className="team-modal-image">
                                <Image
                                    width={500}
                                    height={500}
                                    className="team-modal-image-img"
                                    src={selectedMember.image}
                                    alt={selectedMember.name}
                                />

                                <span className="team-modal-image-number">
                                    {selectedMember.number} / 05
                                </span>
                            </div>

                            <div className="team-modal-info">
                                <span className="team-skill">
                                    <span className="red-dot" />
                                    {selectedMember.skill}
                                </span>

                                <h2>{selectedMember.name}</h2>

                                <h3>{selectedMember.role}</h3>

                                <div className="team-modal-divider" />

                                <p>{selectedMember.details}</p>

                                <span className="team-modal-footer">
                                    PART OF THE NEXTIVITY TEAM
                                    <ArrowUpRight size={18} />
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* VISION */}
            <section className="vision-section">
                <span>{`05 / WHAT'S NEXT`}</span>
                <h2>
                    {`WE'RE`}
                    <br />
                    <span className="red-text">JUST GETTING</span>
                    <br />
                    STARTED.
                </h2>
                <p>
                    {`Today, we're learning, creating, collaborating and looking
          for opportunities to turn ambitious ideas into real digital
          experiences. The next chapter is still being written.`}
                </p>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <div className="about-cta-content">
                    <span>{`HAVE AN IDEA? LET'S TALK.`}</span>
                    <h2>
                        MAYBE YOUR
                        <br />
                        IDEA IS OUR
                        <br />
                        <span>NEXT STORY.</span>
                    </h2>
                    <Link href="/#contact" className="about-cta-link">
                        {`LET'S CREATE SOMETHING `}<span>↗</span>
                    </Link>
                </div>
                <span className="about-cta-watermark">N.</span>
            </section>

            <Footer />
        </div>
    );
}

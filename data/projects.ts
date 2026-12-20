
export type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  year: string;
  image: string;
  color: string;
  overview: string;
  services: string[];
  challenge: string;
  solution: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "nova-commerce",
    title: "NOVA COMMERCE",
    category: "E-COMMERCE / WEB DEVELOPMENT",
    description:
      "A modern digital shopping experience built around simplicity, speed and conversion.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400",
    color: "#D5E7D2",
    overview:
      "NOVA COMMERCE is a concept for a modern e-commerce experience. The goal is to make online shopping feel effortless through a clean interface, thoughtful product presentation and a streamlined customer journey.",
    services: ["Web Development", "UI/UX Design", "E-Commerce"],
    challenge:
      "Create a shopping experience that feels visually engaging while keeping product discovery and checkout simple.",
    solution:
      "We explored a minimal visual system, clear product hierarchy and a responsive interface designed around an intuitive shopping journey.",
  },
  {
    number: "02",
    slug: "architect-studio",
    title: "ARCHITECT STUDIO",
    category: "BRANDING / UI UX DESIGN",
    description:
      "A refined digital identity and portfolio experience for a contemporary architecture studio.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400",
    color: "#D6C8B5",
    overview:
      "ARCHITECT STUDIO is a concept portfolio for a contemporary architecture practice, built to let its spaces, materials and visual identity take center stage.",
    services: ["Branding", "UI/UX Design", "Web Design"],
    challenge:
      "Present architectural work in a way that feels premium, restrained and visually immersive.",
    solution:
      "A typography-led layout, generous spacing and large architectural imagery create a calm digital gallery.",
  },
  {
    number: "03",
    slug: "pulse-fitness",
    title: "PULSE FITNESS",
    category: "MOBILE APP / UI UX",
    description:
      "An energetic mobile-first fitness experience designed to make everyday movement engaging.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400",
    color: "#B8C8D8",
    overview:
      "PULSE FITNESS is a mobile fitness app concept focused on helping people build consistent, enjoyable movement habits.",
    services: ["Mobile App Design", "UI/UX Design", "Prototyping"],
    challenge:
      "Make fitness information easy to understand and daily progress motivating.",
    solution:
      "A focused mobile interface brings workouts, activity progress and personal goals into one accessible experience.",
  },
  {
    number: "04",
    slug: "form-and-function",
    title: "FORM & FUNCTION",
    category: "WEB APPLICATION / DEVELOPMENT",
    description:
      "A streamlined digital workspace concept for managing creative projects and teams.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400",
    color: "#D8D0BE",
    overview:
      "FORM & FUNCTION explores a digital workspace where creative teams can organize projects, collaborate and keep their work moving.",
    services: ["Web Application", "UI/UX Design", "Development"],
    challenge:
      "Bring project information and team workflows together without overwhelming the user.",
    solution:
      "A structured dashboard concept uses clear navigation, useful visual hierarchy and focused workspace views.",
  },
  {
    number: "05",
    slug: "mono-identity",
    title: "MONO IDENTITY",
    category: "GRAPHIC DESIGN / BRANDING",
    description:
      "A bold visual identity system exploring typography, composition and brand expression.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1634942536790-2536c0d6ee36?w=1400",
    color: "#C9D5C1",
    overview:
      "MONO IDENTITY is a branding concept exploring how typography, graphic composition and a consistent visual language can shape a memorable identity.",
    services: ["Brand Identity", "Graphic Design", "Art Direction"],
    challenge:
      "Develop a distinctive visual language that remains recognizable across different formats.",
    solution:
      "A bold typographic system and flexible graphic elements form the foundation of the identity.",
  },
  {
    number: "06",
    slug: "motion-lab",
    title: "MOTION LAB",
    category: "MOTION GRAPHICS / CREATIVE",
    description:
      "A visual storytelling concept combining movement, digital art and experimental animation.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1400",
    color: "#C6C4E1",
    overview:
      "MOTION LAB is an experimental creative concept exploring movement, digital imagery and motion-led storytelling.",
    services: ["Motion Graphics", "Creative Direction", "Digital Art"],
    challenge:
      "Create a visual experience that communicates through movement while maintaining a clear creative direction.",
    solution:
      "A playful visual system combines bold compositions, expressive imagery and motion-led storytelling.",
  },
];

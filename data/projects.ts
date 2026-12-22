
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
  liveUrl: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "hamalbazar",
    title: "HAMALBAZAR",
    category: "E-COMMERCE / FULL STACK DEVELOPMENT",
    description:
      "An online grocery shopping platform bringing authentic Nepali and South Asian products to customers across Malta.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400",
    color: "#D5E7D2",
    overview:
      "HamalBazar is an e-commerce platform designed to make Nepali and South Asian groceries accessible to customers across Malta and Gozo. The platform provides product discovery, shopping cart, customer accounts and an online ordering experience.",
    services: [
      "Frontend Development",
      "E-Commerce Development",
      "UI/UX Implementation",
      "Full Stack Development",
    ],
    challenge:
      "Build a convenient online grocery shopping experience that makes product discovery, ordering and customer account management simple.",
    solution:
      "Developed an e-commerce experience with organized product categories, featured products, promotional offers and a streamlined shopping journey.",
    liveUrl: "https://hamalbazar.com",
  },
  {
    number: "02",
    slug: "gulf-empire",
    title: "GULF EMPIRE",
    category: "CORPORATE WEBSITE / WEB DEVELOPMENT",
    description:
      "A professional manpower recruitment platform connecting skilled professionals with employment opportunities across the Middle East.",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400",
    color: "#D6C8B5",
    overview:
      "Gulf Empire is a manpower recruitment and supply platform designed to connect skilled workers with companies across Kuwait, UAE, Saudi Arabia and Qatar. The website presents recruitment services, job opportunities and company information through a professional digital experience.",
    services: [
      "Frontend Development",
      "UI/UX Implementation",
      "Admin Dashboard",
      "Web Application Development",
    ],
    challenge:
      "Create a professional recruitment platform that serves both employers and job seekers while making services and employment opportunities easy to access.",
    solution:
      "Built a responsive corporate website with dedicated service sections, recruitment information, job listings and a structured interface for different user needs.",
    liveUrl: "https://manpower-project-iota.vercel.app/",
  },
];

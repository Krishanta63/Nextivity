
"use client";

import PreLoader from "@/components/layout/PreLoader";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/layout/SmoothScroll";

import Hero from "@/components/sections/Hero";
// import Heroo from "@/components/sections/Heroo";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Protfolio";
import Team from "@/components/sections/Team";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import ScrollGuide from "@/components/ui/ScrollGuide";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080808] text-white">
      <PreLoader />

      <SmoothScroll />

      <CustomCursor />

      <Navbar />
      <ScrollGuide />

      <Hero />
      {/* <Heroo /> */}

      <About />

      <Services />

      <Portfolio />

      <Team />

      <Contact />

      <Footer />
    </main>
  );
}

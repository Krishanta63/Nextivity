
"use client";

import ContactForm from "@/components/sections/ContactForm";
import { TransitionLink } from "@/components/animations/PageTransition";
import { ArrowLeft } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080808]">
      <div className="mx-auto flex w-full max-w-350 items-center px-6 pt-7 md:px-10">
        <TransitionLink
          href="/"
          label="HOME"
          className="group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.15em] text-white/60 transition-colors duration-300 hover:text-[#E62929]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          <span>Back to Home</span>
        </TransitionLink>
      </div>

      <ContactForm />
    </main>
  );
}

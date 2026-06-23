"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Architecture from "@/components/sections/Architecture";
import Certifications from "@/components/sections/Certifications";
import FutureVision from "@/components/sections/FutureVision";
import Contact from "@/components/sections/Contact";
import CommandPalette from "@/components/ui/CommandPalette";
import Preloader from "@/components/ui/Preloader";
import TechMarquee from "@/components/ui/TechMarquee";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <CommandPalette />

      <main className="relative">
        <Hero />

        {/* Tech stack marquee between hero and about */}
        <div className="relative border-y border-white/[0.04] bg-[#050508]/50 backdrop-blur-sm">
          <TechMarquee />
        </div>

        <div className="section-divider" />
        <About />

        <div className="section-divider" />
        <Experience />

        <div className="section-divider" />
        <Skills />

        <div className="section-divider" />
        <Projects />

        <div className="section-divider" />
        <Architecture />

        <div className="section-divider" />
        <Certifications />

        <div className="section-divider" />
        <FutureVision />

        <div className="section-divider" />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

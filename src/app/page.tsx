import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Highlights from "@/components/sections/Highlights";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Architecture from "@/components/sections/Architecture";
import Credentials from "@/components/sections/Credentials";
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

        <div className="relative border-y border-white/[0.05] bg-[#07070f]/60 backdrop-blur-sm">
          <TechMarquee />
        </div>

        <About />
        <div className="section-divider" />
        <Highlights />
        <div className="section-divider" />
        <Experience />
        <Projects />
        <div className="section-divider" />
        <Skills />
        <div className="section-divider" />
        <Architecture />
        <div className="section-divider" />
        <Credentials />
        <div className="section-divider" />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

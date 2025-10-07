import React, { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";
import OrbBackground from "./components/OrbBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0); // 0..1

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => t, // linear easing; change if needed
      smoothWheel: true,
      smoothTouch: false,
    });

    // Lenis emits scroll events with progress property
    const onScroll = (e) => {
      if (e && typeof e.progress === "number") {
        setScrollProgress(e.progress); // update 0..1
      } else {
        // fallback: compute progress manually
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? window.scrollY / max : 0);
      }
    };

    lenis.on("scroll", onScroll);

    // RAF loop for Lenis
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // cleanup
    return () => {
      lenis.off("scroll", onScroll);
      // no lenis.destroy() in some versions; otherwise call if available
    };
  }, []);

  return (
    <div className="relative font-inter text-zinc-100 overflow-x-hidden bg-[#0a0a0a]">
      {/* pass numeric progress to OrbBackground */}
      <OrbBackground progress={scrollProgress} />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

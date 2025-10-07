import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[rgba(10,10,10,0.8)] border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent"
        >
          KK
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#about"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            About
          </a>
          <a
            href="#projects"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Projects
          </a>
          <a
            href="#achievements"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Achievements
          </a>
          <a href="#contact" className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg font-semibold text-sm hover:shadow-glow transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}


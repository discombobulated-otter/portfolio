import React, { useState } from "react";
import {
  FaLaptopCode,
  FaCube,
  FaWifi,
  FaLinux,
  FaExternalLinkAlt,
  FaGithub,
  FaCheckCircle,
  FaTimes,
} from "react-icons/fa";

const projects = {
  "cow-genix": {
    title: "Cow Genix",
    subtitle: "GDG Challenge 2025 • Team Lead",
    image: "https://images.unsplash.com/photo-1516192518150-0d8fee5425e3?w=800&h=600&fit=crop",
    description: [
      "Led team in Google Developer Groups (GDG) Challenge",
      "Engineered RESTful API with Node.js/Express.js for 500+ users",
      "Integrated GenAI Python service for real-time cattle health diagnostics",
      "Designed responsive React.js frontend for seamless user interaction",
      "Managed data persistence using MongoDB for breed/health records",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Python", "GenAI"],
    links: { github: "#", live: "#" },
    icon: <FaLaptopCode className="text-white" />,
  },
  cubologist: {
    title: "Cubologist",
    subtitle: "Personal Project",
    image: "https://images.unsplash.com/photo-1550439062-609e1531270e?w=800&h=600&fit=crop",
    description: [
      "Developed interactive 3D Rubik's Cube with React Three Fiber",
      "Implemented Kociemba algorithm for optimal (sub-20 move) solutions",
      "Created 2D face editor for easy cube state input",
      "Built solve timer with session tracking to monitor progress",
      "Deployed on GitHub Pages for public access",
    ],
    tech: ["React", "Three.js", "Tailwind CSS", "JavaScript"],
    links: { github: "#", live: "https://discombobulated-otter.github.io/cubologist/" },
    icon: <FaCube className="text-white" />,
  },
  "iwd-manager": {
    title: "IWD Network Manager",
    subtitle: "Personal Project",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
    description: [
      "Built desktop GUI with Python/Qt for iwd on Linux",
      "Implemented network discovery and secure config storage",
      "Utilized D-Bus for real-time communication with iwd service",
      "Provided GUI alternative to command-line tools like iwctl",
    ],
    tech: ["Python", "Qt", "Linux", "D-Bus"],
    links: { github: "#" },
    icon: <FaWifi className="text-white" />,
  },
  lfs: {
    title: "Linux From Scratch",
    subtitle: "Personal Project",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&h=600&fit=crop",
    description: [
      "Constructed a custom Linux OS from source code, following LFS guide",
      "Automated compilation with Bash scripts and toolchain management",
      "Configured bootloader, users, and essential system utilities",
      "Built a minimal bootable OS for deep system-level insight",
    ],
    tech: ["Bash", "Linux", "Kernel", "System"],
    links: { github: "#" },
    icon: <FaLinux className="text-white" />,
  },
};

export default function Projects() {
  const [modal, setModal] = useState(null);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-zinc-400">Some of my recent work</p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(projects).map(([key, proj]) => (
            <div
              key={key}
              onClick={() => setModal(proj)}
              className="bg-[rgba(24,24,27,0.6)] backdrop-blur-xl border border-white/10 rounded-2xl p-8 cursor-pointer hover:border-sky-500/30 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center">
                  {proj.icon}
                </div>
                <FaExternalLinkAlt className="text-zinc-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{proj.title}</h3>
              <p className="text-sm text-zinc-400 mb-4">{proj.subtitle}</p>
              <p className="text-zinc-300 mb-6">{proj.description[0]}</p>
              <div className="flex flex-wrap gap-2">
                {proj.tech.slice(0, 3).map((t) => (
                  <span key={t} className="text-xs px-3 py-1 bg-zinc-800 rounded-full text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {modal && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4 z-50"
            onClick={() => setModal(null)}
          >
            <div
              className="max-w-4xl w-full bg-[rgba(24,24,27,0.9)] border border-white/10 rounded-2xl p-8 relative overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModal(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center"
              >
                <FaTimes className="text-zinc-400" />
              </button>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-3xl font-bold mb-2">{modal.title}</h3>
                  <p className="text-zinc-400 mb-6">{modal.subtitle}</p>
                  <div className="space-y-3 text-zinc-300 mb-6">
                    {modal.description.map((d, i) => (
                      <p key={i} className="flex items-start gap-2">
                        <FaCheckCircle className="text-blue-400 mt-1" />
                        <span>{d}</span>
                      </p>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {modal.tech.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 bg-zinc-800 rounded-full text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {modal.links.live && (
                      <a
                        href={modal.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-5 py-2 rounded-lg font-semibold flex items-center gap-2"
                      >
                        <FaExternalLinkAlt /> View Live
                      </a>
                    )}
                    {modal.links.github && (
                      <a
                        href={modal.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/5 text-zinc-300 px-5 py-2 rounded-lg font-semibold flex items-center gap-2 border border-white/10 hover:bg-white/10 transition"
                      >
                        <FaGithub /> View Code
                      </a>
                    )}
                  </div>
                </div>
                <div>
                  <div className="aspect-video rounded-xl overflow-hidden bg-zinc-900">
                    <img src={modal.image} alt="Project" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}


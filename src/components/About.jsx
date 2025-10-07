import React from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-zinc-400">Get to know more about my background</p>
        </div>

        {/* Experience + Education */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Experience */}
          <div className="bg-[rgba(24,24,27,0.6)] backdrop-blur-xl border border-white/10 rounded-2xl p-8 transition duration-300 hover:bg-[rgba(24,24,27,0.8)] hover:border-sky-500/30 hover:-translate-y-1 hover:shadow-glow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                <FaBriefcase className="text-blue-400 text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Experience</h3>
                <p className="text-sm text-zinc-400">My journey so far</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="font-semibold">Open Source Contributor</p>
                <p className="text-sm text-zinc-400">SWOC • Dec 2024 - Feb 2025</p>
                <p className="text-sm text-zinc-500 mt-1">
                  Improved UI components, fixed bugs, and collaborated via GitHub in agile sprints.
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="bg-[rgba(24,24,27,0.6)] backdrop-blur-xl border border-white/10 rounded-2xl p-8 transition duration-300 hover:bg-[rgba(24,24,27,0.8)] hover:border-purple-500/30 hover:-translate-y-1 hover:shadow-glow">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                <FaGraduationCap className="text-purple-400 text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Education</h3>
                <p className="text-sm text-zinc-400">Academic background</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="font-semibold">B.Tech, Computer Science</p>
                <p className="text-sm text-zinc-400">Galgotias University • 2023 - 2027</p>
                <p className="text-sm text-zinc-500 mt-1">
                  CGPA: <span className="text-white font-semibold">8.77</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">Tech Stack</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "React.js",
              "Node.js",
              "Express.js",
              "MongoDB",
              "JavaScript",
              "Python",
              "Three.js",
              "REST APIs",
              "Git",
              "Linux",
              "GenAI",
              "MySQL",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 text-sm font-medium rounded-full border border-sky-500/20 text-sky-400 bg-sky-500/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


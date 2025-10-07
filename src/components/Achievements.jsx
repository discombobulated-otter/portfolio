import React from "react";
import { FaTrophy, FaCode, FaStar, FaCertificate } from "react-icons/fa";

export default function Achievements() {
  const data = [
    { icon: <FaTrophy />, title: "Hackathon", text: "Top 10 in Clash of Codes 2024 (300+ participants)" },
    { icon: <FaCode />, title: "LeetCode", text: "Solved 200+ problems" },
    { icon: <FaStar />, title: "CodeChef", text: "Global Rank 1608 (Top Percentile)" },
    { icon: <FaCertificate />, title: "MongoDB", text: "Python Developer - MongoDB University" },
    { icon: <FaCertificate />, title: "Oracle", text: "Database Design - Oracle" },
  ];

  return (
    <section id="achievements" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Achievements</h2>
          <p className="text-zinc-400">Recognition and certifications</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item, i) => (
            <div
              key={i}
              className="bg-[rgba(24,24,27,0.6)] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-glow transition"
            >
              <div className="inline-flex items-center gap-3 bg-sky-500/10 border border-sky-500/20 text-sky-400 px-4 py-2 rounded-xl mb-4">
                {item.icon} <span className="font-semibold">{item.title}</span>
              </div>
              <p className="text-zinc-300">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


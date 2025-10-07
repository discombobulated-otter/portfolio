import React from "react";
import { FaEnvelope, FaDownload, FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import {motion} from 'framer-motion';
export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <motion.div
        className="max-w-6xl w-full"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >

      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <div className="inline-block mb-4 px-4 py-2 bg-blue-500/10 rounded-full border border-blue-500/20">
              <span className="text-sm text-blue-400">👋 Available for opportunities</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
                Kartik Kaushik
              </span>
            </h1>

            <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
              Full-Stack Developer specializing in MERN stack and GenAI integration. 
              Building scalable web applications with modern technologies.
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-4 flex-wrap mb-8">
              <a
                href="mailto:kartik14704@gmail.com"
                className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:shadow-glow transition"
                >
                <FaEnvelope /> Get in touch
              </a>

              <a
                href="resume_webdev-1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 text-zinc-300 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 border border-white/10 hover:bg-white/10 transition"
                >
                <FaDownload /> Download CV
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/discombobulated-otter"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                >
                <FaGithub size={26} />
              </a>

              <a
                href="https://linkedin.com/in/kartik-kaushikk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                >
                <FaLinkedin size={26} />
              </a>

              <a
                href="https://leetcode.com/u/Discombobulated_otter/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-white transition-colors"
                >
                <FaCode size={26} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-[400px] h-[500px] md:w-[400px] md:h-[500px]">
              <img
                src="src/assets/kartik.png"
                alt="Kartik Kaushik"
                className="w-full h-full object-cover opacity-90 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,0.8)_70%,rgba(0,0,0,0)_100%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,0.8)_70%,rgba(0,0,0,0)_100%)]"
                />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  </section>
  );
}


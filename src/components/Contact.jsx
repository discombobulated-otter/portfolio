import React from "react";
import { FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Work Together</h2>
        <p className="text-xl text-zinc-400 mb-12">
          Open for new opportunities and collaborations
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a
            href="mailto:kartik14704@gmail.com"
            className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:shadow-glow transition"
          >
            <FaEnvelope /> Send Email
          </a>

          <a
            href="tel:+917456830335"
            className="bg-white/5 text-zinc-300 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 border border-white/10 hover:bg-white/10 transition"
          >
            <FaPhone /> Call Me
          </a>
        </div>
      </div>
    </section>
  );
}


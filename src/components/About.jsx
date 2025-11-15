import React from "react";
import { Link } from "react-router-dom";
import { FaPython, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="
        relative min-h-screen 
        flex flex-col items-center justify-start
        px-6 pt-40 sm:pt-48 pb-28 
        text-white 
        bg-gradient-to-b from-darkBg via-[#080808] to-black
        overflow-hidden
      "
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute -top-24 -left-24 w-[380px] h-[380px] bg-orangePrimary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* MAIN CONTENT WRAPPER */}
      <div className="relative z-10 w-full max-w-3xl mx-auto text-center">

        {/* Heading */}
        <Reveal>
          <h2 className="text-4xl sm:text-5xl font-space font-bold mb-6">
            Hi — I’m <span className="text-orangePrimary">Hetal Anand</span>
          </h2>
        </Reveal>

        {/* Paragraph 1 */}
        <Reveal>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-6">
            I build clean, human-centred digital experiences — from Python automations
            and AI companions to modern React web apps. I focus on clarity, speed,
            and thoughtful user experience.
          </p>
        </Reveal>

        {/* Paragraph 2 */}
        <Reveal>
          <p className="text-gray-300 text-base mb-10">
            My approach combines logical engineering with expressive design.
            I write reliable code, iterate quickly, and aim for tools that feel
            effortless and a little magical to use.
          </p>
        </Reveal>

        {/* QUICK HIGHLIGHTS */}
        <Reveal>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
            <div className="px-5 py-3 rounded-lg bg-white/5 border border-white/10">
              <div className="text-sm text-gray-300">Availability</div>
              <div className="mt-1 text-lg font-semibold">Freelance · Part-time</div>
            </div>

            <div className="px-5 py-3 rounded-lg bg-white/5 border border-white/10">
              <div className="text-sm text-gray-300">Typical Stack</div>
              <div className="mt-1 text-lg font-semibold">Python · React · Tailwind</div>
            </div>

            <div className="px-5 py-3 rounded-lg bg-white/5 border border-white/10">
              <div className="text-sm text-gray-300">Work Style</div>
              <div className="mt-1 text-lg font-semibold">Iterative · Fast · Clear</div>
            </div>
          </div>
        </Reveal>

        {/* SKILLS */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <span className="flex items-center gap-2 bg-[#0e0e0e] px-3 py-1 rounded-full border border-white/10 text-sm">
              <FaPython /> Python
            </span>

            <span className="flex items-center gap-2 bg-[#0e0e0e] px-3 py-1 rounded-full border border-white/10 text-sm">
              <FaReact /> React
            </span>

            <span className="flex items-center gap-2 bg-[#0e0e0e] px-3 py-1 rounded-full border border-white/10 text-sm">
              <SiTailwindcss /> Tailwind
            </span>

            <span className="flex items-center gap-2 bg-[#0e0e0e] px-3 py-1 rounded-full border border-white/10 text-sm">
              <FaGitAlt /> Git
            </span>
          </div>
        </Reveal>

        {/* WHY HIRE ME + CTA */}
        <Reveal>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="max-w-lg text-left text-gray-300">
              <h3 className="text-lg font-semibold mb-2">Why hire me?</h3>
              <ul className="list-disc list-inside text-sm">
                <li>Clear, fast communication</li>
                <li>Rapid prototyping & iteration</li>
                <li>Human-first UX with thoughtful design</li>
              </ul>
            </div>

            <div className="flex flex-col items-center">
              <Link
                to="/contact"
                className="
                  bg-orangePrimary text-black px-6 py-3 rounded-lg font-semibold
                  shadow-[0_8px_30px_rgba(255,122,0,0.18)]
                  hover:scale-[1.05] transition-transform duration-200
                "
              >
                Let’s talk — hire me
              </Link>

              <a
                href="https://github.com/Mybadiscoming"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 text-sm text-gray-400 hover:text-white"
              >
                View GitHub →
              </a>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
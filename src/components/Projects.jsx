import React from "react";
import { projects } from "../data/projects";
import { motion } from "framer-motion";
import { FaPython, FaBrain, FaCode } from "react-icons/fa";
import { SiReact, SiTailwindcss } from "react-icons/si";

const Projects = () => {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="
        min-h-screen relative flex flex-col items-center justify-center
        px-6 py-32 text-white
        bg-gradient-to-b from-darkBg via-[#0a0a0a] to-black
        overflow-hidden
      "
    >

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        <div className="
          w-full h-full 
          bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),
             linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)]
          bg-[size:40px_40px]
        "></div>
      </div>

      {/* Orange Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[380px] h-[380px] bg-orangePrimary/25 rounded-full blur-3xl"></div>

      {/* Blue Glow – stronger for visibility */}
      <div className="absolute bottom-[-200px] right-[-200px] w-[450px] h-[450px] bg-neonBlue/30 rounded-full blur-[160px]"></div>

      {/* TITLE */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-space font-bold mb-4">
          🚀 My Projects
        </h2>

        {/* Neon Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "140px" }}
          transition={{ duration: 0.7 }}
          className="
            mx-auto h-[3px] 
            bg-gradient-to-r from-orangePrimary via-neonBlue to-orangePrimary 
            rounded-full shadow-[0_0_15px_#00baff]
          "
        ></motion.div>
      </div>

      {/* PROJECT GRID */}
      <div className="
        relative z-10 grid gap-10
        sm:grid-cols-2 lg:grid-cols-3
        max-w-7xl w-full
      ">
        {projects.map((proj, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            viewport={{ once: true }}
            className="
              bg-white/5 backdrop-blur-xl border border-white/10
              p-6 rounded-2xl
              shadow-[0_0_30px_rgba(0,186,255,0.15)]
              hover:shadow-[0_0_40px_rgba(0,186,255,0.45)]
              hover:-translate-y-2 hover:scale-[1.03]
              transition-all duration-300
            "
          >
            {/* Project Title */}
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2 text-orangePrimary">
              <FaCode className="text-neonBlue drop-shadow-[0_0_4px_#00baff]" /> 
              {proj.title}
            </h3>

            {/* Description */}
            <p className="text-gray-300 mb-4">{proj.desc}</p>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {proj.tech.map((t, i) => {
                let Icon;
                const tech = t.toLowerCase();

                if (tech.includes("python")) Icon = FaPython;
                else if (tech.includes("react")) Icon = SiReact;
                else if (tech.includes("tailwind")) Icon = SiTailwindcss;
                else if (tech.includes("ai")) Icon = FaBrain;
                else Icon = FaCode;

                return (
                  <span
                    key={i}
                    className="
                      flex items-center gap-2 text-sm
                      bg-white/10 border border-white/10
                      px-3 py-1 rounded-full
                    "
                  >
                    <Icon className="text-neonBlue drop-shadow-[0_0_4px_#00baff]" /> 
                    {t}
                  </span>
                );
              })}
            </div>

            {/* VIEW PROJECT LINK */}
            <a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-neonBlue underline
                drop-shadow-[0_0_4px_#00baff]
                hover:text-orangePrimary hover:drop-shadow-[0_0_6px_#ff7a00]
                transition-all duration-300
              "
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>

    </motion.section>
  );
};

export default Projects;
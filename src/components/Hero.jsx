import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[92vh] text-center overflow-hidden bg-gradient-to-b from-darkBg to-darkerBg">

      {/* Orange Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-[-120px] left-[-80px] w-[450px] h-[450px] bg-orangePrimary/20 rounded-full blur-3xl"
      />

      {/* BLUE Glow (fixed) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8 }}
        className="absolute bottom-[-150px] right-[-120px] w-[550px] h-[550px] 
                   bg-[rgba(0,186,255,0.20)] rounded-full blur-[120px]"
      />

      {/* Rotating Outline Circle */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        className="absolute top-[20%] left-[12%] w-[200px] h-[200px] border border-orangePrimary/40 rounded-full"
      />

      {/* Floating BLUE Square */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute bottom-[28%] left-[18%] 
                   w-[80px] h-[80px] bg-[rgba(0,186,255,0.20)] 
                   rounded-lg rotate-12 blur-[1px]"
      />

      {/* Diagonal BLUE → Orange Line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 1.6 }}
        className="absolute top-[45%] right-[10%] w-[260px] h-[4px] 
                   bg-gradient-to-r from-[#00baff] to-orangePrimary 
                   rotate-45 opacity-30 rounded-full"
      />

      {/* Soft ring */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute top-[60%] left-[50%] -translate-x-1/2 
                   w-[280px] h-[280px] border border-textMuted/20 rounded-full blur-[1px]"
      />

      {/* MAIN CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 max-w-3xl px-6 mt-10"
      >
        <h1 className="text-5xl sm:text-6xl font-space font-bold mb-6 text-textLight leading-tight">
          Hey, I’m <span className="text-orangePrimary">Hetal Anand</span> 👋
        </h1>

        <p className="text-lg sm:text-xl text-textMuted font-inter mb-12">
          I build intelligent automations, AI companions, and futuristic web
          experiences that combine{" "}
          <span className="text-orangePrimary">logic</span> with{" "}
          <span className="text-[#00baff]">emotion</span>.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <Link
            to="/projects"
            className="bg-orangePrimary text-black px-8 py-3 rounded-lg font-semibold 
                       shadow-glow hover:bg-orangePrimary/90 hover:scale-105 transition-all duration-300"
          >
            View My Work 🚀
          </Link>

          {/* Blue fixed */}
          <Link
            to="/contact"
            className="border border-[#00baff] text-[#00baff] 
                       px-8 py-3 rounded-lg font-semibold 
                       hover:bg-[#00baff] hover:text-black transition-all duration-300"
          >
            Get in Touch ✉
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "60%" }}
        transition={{ duration: 1.3, ease: "easeInOut", delay: 0.4 }}
        className="relative z-10 mt-16 h-[2px] 
                   bg-gradient-to-r from-orangePrimary via-[#00baff] to-orangePrimary 
                   rounded-full"
      />
    </section>
  );
}
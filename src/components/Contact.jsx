import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaEnvelope, FaCopy, FaCheck } from "react-icons/fa";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("hetalanand22@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="
        relative min-h-screen flex flex-col justify-center items-center
        bg-gradient-to-b from-black via-[#0a0a0a] to-darkBg
        text-center text-white overflow-hidden px-6 py-28
      "
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      {/* Glows */}
      <div className="absolute top-[-100px] left-[-80px] w-[400px] h-[400px] bg-[#ff7a00]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-150px] right-[-120px] w-[500px] h-[500px] bg-[#00baff]/20 blur-3xl rounded-full"></div>

      {/* Floating shapes */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-[35%] left-[12%] w-[90px] h-[90px] bg-white/5 border border-white/10 rounded-lg rotate-12"
      ></motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[22%] right-[18%] w-[180px] h-[180px] border border-[#00baff]/40 rounded-full"
      ></motion.div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <h3 className="text-4xl sm:text-5xl font-space font-bold mb-8">
          <span className="text-[#ff7a00]">Let’s Connect</span> ✉
        </h3>

        <p className="text-gray-300 text-lg sm:text-xl font-inter mb-12 leading-relaxed">
          Want to collaborate, hire me, or start something creative together?  
          I’d love to hear from you — let’s bring your ideas to life.
        </p>

        {/* Contact Buttons */}
        <div className="flex flex-col gap-5 items-center">

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/hetal-anand1"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-3
              bg-white/5 px-8 py-3 rounded-lg border border-white/10
              hover:bg-[#00baff] hover:text-black transition-all duration-300
            "
          >
            <FaLinkedin className="text-[#00baff] text-2xl" />
            LinkedIn
          </a>

          {/* Email + Copy */}
          <div className="flex items-center gap-3 bg-white/5 px-8 py-3 rounded-lg border border-white/10">
            <FaEnvelope className="text-[#ff7a00] text-xl" />

            <span className="text-[#ff7a00] font-semibold">
              hetalanand22@gmail.com
            </span>

            <button
              onClick={copyEmail}
              className="ml-4 text-gray-300 hover:text-white transition"
            >
              {copied ? (
                <FaCheck className="text-green-400 text-lg" />
              ) : (
                <FaCopy className="text-xl" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Divider */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "55%" }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
        className="relative z-10 mt-16 h-[2px] bg-gradient-to-r from-[#ff7a00] via-[#00baff] to-[#ff7a00] rounded-full"
      ></motion.div>
    </motion.section>
  );
}
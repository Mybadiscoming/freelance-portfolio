import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header
      className="
        fixed top-0 left-0 z-50 w-full
        bg-black/90 backdrop-blur-md
        border-b border-gray-800
        shadow-[0_0_25px_rgba(255,122,0,0.35)]
      "
      style={{ height: "80px" }}
    >
      <div
        className="
          max-w-7xl mx-auto
          flex items-center justify-between
          px-4 sm:px-10
          h-full
        "
      >
        {/* LEFT — TITLE */}
        <h1
          className="
            text-base sm:text-2xl font-space font-semibold tracking-wide
            text-orangePrimary hover:text-white
            transition-colors duration-300
            whitespace-nowrap select-none
          "
        >
          Freelance Sprint — November 2025
        </h1>

        {/* RIGHT — ORANGE BOX */}
        <div
          className="
            flex items-center
            bg-black/40
            border-orangePrimary
          "
          style={{
            gap: window.innerWidth < 640 ? "10px" : "20px",
            padding: window.innerWidth < 640 ? "5px 12px" : "8px 20px",
            border: window.innerWidth < 640 ? "1.5px solid #ff7a00" : "2px solid #ff7a00",
            borderRadius: "10px",
            boxShadow: "0 0 15px rgba(255, 122, 0, 0.4)",
          }}
        >
          {/* Links */}
          <Link
            to="/projects"
            style={{
              color: "#ff7a00",
              fontSize: window.innerWidth < 640 ? "13px" : "16px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Projects
          </Link>

          <div
            style={{
              width: "1.5px",
              height: window.innerWidth < 640 ? "16px" : "20px",
              backgroundColor: "#ff7a00",
            }}
          ></div>

          <Link
            to="/contact"
            style={{
              color: "#ff7a00",
              fontSize: window.innerWidth < 640 ? "13px" : "16px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Contact Us
          </Link>

          <div
            style={{
              width: "1.5px",
              height: window.innerWidth < 640 ? "16px" : "20px",
              backgroundColor: "#ff7a00",
            }}
          ></div>

          <Link
            to="/about"
            style={{
              color: "#ff7a00",
              fontSize: window.innerWidth < 640 ? "13px" : "16px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            About me
          </Link>
        </div>
      </div>
    </header>
  );
}
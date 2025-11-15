/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src//*.{js,jsx,ts,tsx}",    // ✅ SCANS ALL COMPONENTS
  ],
  theme: {
    extend: {
      colors: {
        orangePrimary: "#ff7a00",
        neonBlue: "#00baff",
        darkBg: "#0a0a0a",
        darkerBg: "#000000",
        textLight: "#e5e5e5",
        textMuted: "#9ca3af",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        space: ["Space Grotesk", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(255, 122, 0, 0.5)",
        glowBlue: "0 0 12px rgba(0,186,255,0.5)",
        glowOrange: "0 0 12px rgba(255,122,0,0.5)",
      },
    },
  },
  plugins: [],
};
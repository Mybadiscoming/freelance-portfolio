import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

import AnimatedRoutes from "./AnimatedRoutes";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <Router>

      {/* Scroll to top should run on ANY route change */}
      <ScrollToTop />

      <div className="min-h-screen w-full bg-black text-gray-100 font-inter">

        {/* Navbar */}
        <Navbar />

        {/* Leave space for fixed navbar */}
        <main className="pt-[140px] pb-12">
          <AnimatedRoutes />
        </main>

        {/* Footer */}
        <footer className="text-center py-6 text-gray-500 text-sm border-t border-gray-800 mt-16">
          © 2025 Freelance Sprint • Built with ❤ by Hetal Anand
        </footer>
      </div>
    </Router>
  );
}
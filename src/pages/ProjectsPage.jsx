import React from "react";
import Projects from "../components/Projects"; // your existing Projects component (grid card UI)

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black text-gray-100">
      {/* keep some top padding so header doesn't overlap */}
      <main className="pt-24 pb-12">
        <Projects />
      </main>
    </div>
  );
}
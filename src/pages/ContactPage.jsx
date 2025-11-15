import React from "react";
import Contact from "../components/Contact"; // your existing Contact component

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-gray-100">
      <main className="pt-24 pb-12">
        <Contact />
      </main>
    </div>
  );
}

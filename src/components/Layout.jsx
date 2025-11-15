import React from "react";
import Navbar from "./components/Navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black text-gray-100 font-inter">
      <Navbar />
      <main className="pt-24 pb-16">{children}</main>
    </div>
  );
}
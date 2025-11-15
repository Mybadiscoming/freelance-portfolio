import React from "react";
import { Link } from "react-router-dom";

export default function NavLinks({ className = "" }) {
  return (
    <nav className={className}>
      <Link to="/projects" className="mx-3 text-gray-300 hover:text-orangePrimary transition-all">
        Projects
      </Link>
      <Link to="/contact" className="mx-3 text-gray-300 hover:text-orangePrimary transition-all">
        Contact&nbsp;Us
      </Link>
      <Link to="/about" className="mx-3 text-gray-300 hover:text-orangePrimary transition-all">
        About me
      </Link>
    </nav>
    
  );
}
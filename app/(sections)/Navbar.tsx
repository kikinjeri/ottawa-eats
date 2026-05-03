"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">
          Ottawa‑Eats
        </a>

        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          <a href="#explore">Explore</a>
          <a href="#featured-dishes">Dishes</a>
          <a href="#directories">Directories</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}


"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Mountain } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Adventures", href: "#adventures" },
  { label: "Destinations", href: "#destinations" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href="/" className="brand">
          <span className="brand-icon">
            <Mountain size={25} />
          </span>

          <span>
            <strong>NOSOWILD</strong>
            <small>Find your wild.</small>
          </span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="#contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Plan Your Trip
          </Link>
        </nav>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

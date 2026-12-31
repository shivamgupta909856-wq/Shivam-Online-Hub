"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("soh-theme");
    const nextTheme: Theme = savedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("soh-theme", nextTheme);
  };

  return (
    <nav className="navbar v2-navbar">
      <div className="navbar-inner v2-navbar-inner">
        <Link href="/" className="navbar-logo v2-navbar-logo" onClick={closeMenu}>
          <img src="/shivam-online-hub-logo.svg" alt="Shivam Online Hub" />
          <div className="navbar-brand">
            <strong>Shivam <span>Online Hub</span></strong>
            <small>Jan Suvidha Kendra</small>
          </div>
        </Link>

        <div className="navbar-menu v2-navbar-menu">
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/services" onClick={closeMenu}>Services</Link>
          <Link href="/about" onClick={closeMenu}>About</Link>
          <Link href="/contact" onClick={closeMenu}>Contact</Link>
        </div>

        <div className="v2-navbar-actions">
          <button type="button" className="v2-theme-toggle" onClick={toggleTheme} aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"} title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}>
            <span aria-hidden="true">{theme === "light" ? "DARK" : "LIGHT"}</span>
            <small>{theme === "light" ? "Dark" : "Light"}</small>
          </button>
          <button type="button" className={`navbar-toggle ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""} v2-mobile-menu`}>
        <Link href="/" onClick={closeMenu}>Home</Link>
        <Link href="/services" onClick={closeMenu}>Services</Link>
        <Link href="/about" onClick={closeMenu}>About</Link>
        <Link href="/contact" onClick={closeMenu}>Contact</Link>
        <button type="button" className="v2-mobile-theme" onClick={toggleTheme}>{theme === "light" ? "Switch to dark theme" : "Switch to light theme"}</button>
      </div>
    </nav>
  );
}

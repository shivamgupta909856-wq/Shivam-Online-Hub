"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = window.localStorage.getItem("soh-theme");
    const next: Theme = saved === "dark" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("soh-theme", next);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="portal-header">
      <div className="portal-topbar"><div><span>SHIVAM ONLINE HUB</span><span className="portal-topbar-separator">|</span><span>JAN SUVIDHA KENDRA</span></div><div><a href="tel:+919098569757">Helpline: 9098569757</a><button type="button" onClick={toggleTheme}>{theme === "light" ? "Dark theme" : "Light theme"}</button></div></div>
      <div className="portal-brandbar"><Link href="/" className="portal-brand" onClick={closeMenu}><span className="portal-brand-mark">SOH</span><span><strong>Shivam Online Hub</strong><small>Citizen Service Information Portal</small></span></Link><div className="portal-brand-location">Gram Post Pondi · District Sidhi, Madhya Pradesh</div><button type="button" className="portal-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu">Menu</button></div>
      <nav className={`portal-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation"><div><Link href="/" onClick={closeMenu}>Home</Link><Link href="/services" onClick={closeMenu}>Service Directory</Link><Link href="/about" onClick={closeMenu}>About the Centre</Link><Link href="/contact" onClick={closeMenu}>Contact</Link></div></nav>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link href="/" className="brand-lockup" aria-label="Shivam Online Hub home">
          <span className="brand-logo-frame">
            <img src="/logo2.png" alt="Shivam Online Hub official logo" />
          </span>
          <span className="brand-copy">
            <strong>Shivam Online Hub</strong>
            <small>Digital Service Centre</small>
          </span>
        </Link>

        <div className="desktop-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "nav-link active" : "nav-link"}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="nav-cta">Get in touch <span>↗</span></Link>
        </div>

        <button
          className={menuOpen ? "menu-toggle is-open" : "menu-toggle"}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </nav>

      <div id="mobile-navigation" className={menuOpen ? "mobile-nav is-open" : "mobile-nav"} aria-hidden={!menuOpen}>
        <div className="mobile-nav-inner">
          <p>Explore</p>
          {links.map((link, index) => (
            <Link key={link.href} href={link.href} tabIndex={menuOpen ? 0 : -1}>
              <span>0{index + 1}</span>{link.label}<b>↗</b>
            </Link>
          ))}
          <div className="mobile-nav-note">Local support. Clear guidance. Digital convenience.</div>
        </div>
      </div>
    </header>
  );
}

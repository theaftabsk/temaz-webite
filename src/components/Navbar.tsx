"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import TeamzLogo from "@/components/TeamzLogo";

const navLinks = [
  { name: "Home",         href: "/" },
  { name: "About",        href: "/about" },
  { name: "Services",     href: "/services" },
  { name: "Industries",   href: "/industries" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Audit",        href: "/audit" },
];

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false);
  const [isMobileOpen,  setIsMobileOpen]  = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsMobileOpen(false); }, [pathname]);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <>
      {/* ── HEADER ── */}
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">

          {/* LEFT: Logo */}
          <div className="nav-left">
            <Link href="/" className="flex items-center gap-2 select-none group">
              <TeamzLogo
                lightMode={scrolled}
                size="md"
              />
            </Link>
          </div>

          {/* CENTER: Floating pill nav (desktop only) */}
          <nav className="nav-center">
            <ul className="nav-pill">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`nav-link ${pathname === link.href ? "active" : ""}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT: CTA (desktop) + Hamburger (mobile) */}
          <div className="nav-right">
            <Link href="/contact" className="nav-cta nav-cta-desktop">
              Book Session
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            {/* Mobile hamburger */}
            <button
              className={`nav-hamburger-mobile ${isMobileOpen ? "open" : ""}`}
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE DRAWER ── */}
      <div
        className={`mobile-nav-overlay ${isMobileOpen ? "open" : ""}`}
        onClick={() => setIsMobileOpen(false)}
      >
        <div
          className={`mobile-nav-menu ${isMobileOpen ? "open" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer header */}
          <div className="mobile-nav-header">
            <TeamzLogo lightMode={true} size="md" />
            <button
              className="mobile-nav-close"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav links */}
          <nav className="mobile-nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setIsMobileOpen(false)}
              >
                <span>{link.name}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </nav>

          {/* Footer CTA */}
          <div className="mobile-nav-footer">
            <Link
              href="/contact"
              className="mobile-nav-cta"
              onClick={() => setIsMobileOpen(false)}
            >
              Book Free Session
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <p className="mobile-nav-tagline">India&apos;s #1 Digital Growth Partner</p>
          </div>
        </div>
      </div>
    </>
  );
}

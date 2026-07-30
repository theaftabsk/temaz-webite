"use client";

import React from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import TeamzLogo from "@/components/TeamzLogo";

export default function Footer() {
  const year = new Date().getFullYear();
  const quickLinks = [
    { name: "Home",              href: "/" },
    { name: "About Us",          href: "/about" },
    { name: "Services Hub",      href: "/services" },
    { name: "Industries Served", href: "/industries" },
    { name: "Case Studies",      href: "/case-studies" },
    { name: "Free Growth Audit", href: "/audit" },
    { name: "Contact Team",      href: "/contact" },
  ];
  const services = [
    "Website Development",
    "SEO & Local Search",
    "Google Search Ads",
    "Meta Conversion Campaigns",
    "Brand Positioning & Logos",
    "AI Workflow Automation",
    "CRM Integration Services",
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">

          {/* Brand */}
          <div>
            <Link href="/" style={{ display: "inline-block", marginBottom: "1.25rem" }}>
              <TeamzLogo lightMode={false} size="md" />
            </Link>
            <p style={{ color: "#6B7280", fontSize: "0.88rem", lineHeight: 1.75, maxWidth: 300 }}>
              We Don&apos;t Build Campaigns. We Build Businesses. Engineering sustainable growth through digital transformation, branding &amp; AI-powered marketing.
            </p>
            <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.5rem" }}>
              {["in", "tw", "fb", "ig"].map((s) => (
                <a key={s} href="#" className="footer-social">{s.toUpperCase()}</a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <Link href={l.href}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer-col-title">Services</h4>
            <ul className="footer-links">
              {services.map((s) => (
                <li key={s}>
                  <Link href="/services">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-col-title">Direct Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="mailto:info@teamz.in" style={{
                display: "flex", alignItems: "center", gap: "0.75rem",
                padding: "0.75rem 1rem", borderRadius: 12,
                background: "#1A2035", border: "1px solid #283050",
                color: "#9CA3AF", fontSize: "0.88rem",
                transition: "all 0.25s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; e.currentTarget.style.color = "#FFFFFF"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#283050"; e.currentTarget.style.color = "#9CA3AF"; }}
              >
                <Mail className="w-4 h-4 shrink-0" style={{ color: "#3B82F6" }} />
                info@teamz.in
              </a>

              <a href="https://wa.me/918810418647" target="_blank" rel="noreferrer" style={{
                display: "flex", alignItems: "center", gap: "0.75rem",
                padding: "0.75rem 1rem", borderRadius: 12,
                background: "#1A2035", border: "1px solid #283050",
                color: "#9CA3AF", fontSize: "0.88rem",
                transition: "all 0.25s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; e.currentTarget.style.color = "#FFFFFF"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#283050"; e.currentTarget.style.color = "#9CA3AF"; }}
              >
                <MessageCircle className="w-4 h-4 shrink-0" style={{ color: "#3B82F6" }} />
                +91 88104 18647
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom-bar">
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <p>© {year} TEAMZ Growth Agency. All rights reserved.</p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacy Policy", "Terms of Service", "Security"].map((t) => (
              <a key={t} href="#" style={{ color: "#4B5563", transition: "color 0.2s ease" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={e => (e.currentTarget.style.color = "#4B5563")}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

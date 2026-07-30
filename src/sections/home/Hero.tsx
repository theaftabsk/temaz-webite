"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heroContent, trustContent } from "@/data/homeContent";
import "./hero.css";

// ── Animated Counter (same as GOODLIFE) ──
const Counter: React.FC<{ target: string }> = ({ target }) => {
  const [value, setValue] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animate(); observer.disconnect(); }
      });
    }, { threshold: 0.25 });
    observer.observe(el);

    function animate() {
      const hasPlus = target.includes("+");
      const hasPct  = target.includes("%");
      const targetVal = parseFloat(target.replace(/[^0-9.]/g, ""));
      if (isNaN(targetVal)) { setValue(target); return; }
      const duration = 1800;
      const start = performance.now();
      function tick(now: number) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(ease * targetVal);
        setValue(current + (hasPct ? "%" : "") + (hasPlus ? "+" : ""));
        if (progress < 1) requestAnimationFrame(tick);
        else setValue(target);
      }
      requestAnimationFrame(tick);
    }
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{value}</span>;
};

// Rotating words
const words = [
  "We Build Businesses.",
  "We Drive Growth.",
  "We Engineer Results.",
  "We Scale Brands.",
];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [wordClass, setWordClass] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setWordClass("exit");
      setTimeout(() => {
        setWordIdx((p) => (p + 1) % words.length);
        setWordClass("enter");
        setTimeout(() => setWordClass(""), 50);
      }, 400);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: "200+", label: "Businesses Scaled" },
    { value: "3x",   label: "Avg. Revenue Growth" },
    { value: "98%",  label: "Client Satisfaction" },
    { value: "5+",   label: "Years Experience" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="teamz-hero" id="hero-home">
        {/* Floating orb blobs */}
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-orb hero-orb-4" />

        <div className="hero-inner">
          {/* Announcement Banner */}
          <div className="hero-banner">
            <div className="hero-banner-content">
              <p className="hero-banner-text">
                <span className="hero-banner-bold">India's #1 Digital Growth Partner.</span>{" "}
                Engineering ambitious businesses through strategy, branding &amp; AI-powered marketing.
              </p>
            </div>
            <Link href="/contact" className="hero-banner-arrow" aria-label="Book session">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Headline */}
          <h1 className="hero-title">
            We Don&apos;t Build Campaigns.<br />
            <span id="typewriter-word" className={wordClass}>{words[wordIdx]}</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-description">
            {heroContent.subheading}
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <Link href="/contact" className="hero-cta-btn">
              {heroContent.primaryCTA}
              <span className="hero-cta-arrow">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
            <Link href="#problem" className="hero-play-btn">
              <span className="hero-play-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
              See Client Results
            </Link>
          </div>
        </div>

        {/* Services marquee strip (like GOODLIFE logo strip) */}
        <div className="hero-logo-strip">
          <div className="logo-marquee-wrap">
            <div className="logo-marquee-track">
              {[...trustContent.services, ...trustContent.services].map((s, i) => (
                <span key={i} className="hero-logo-item">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

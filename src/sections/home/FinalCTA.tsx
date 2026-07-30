"use client";

import React from "react";
import Link from "next/link";
import { finalCTAContent } from "@/data/homeContent";
import { ArrowRight, MessageSquare } from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      style={{
        background: "linear-gradient(180deg,#080A12 0%,#0E143C 40%,#1A3BAF 80%,#3B82F6 100%)",
        padding: "8rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot grid overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        animation: "gridDrift 30s linear infinite",
      }} />

      {/* Glow orb */}
      <div style={{
        position: "absolute", top: "20%", left: "50%",
        transform: "translateX(-50%)",
        width: 700, height: 400, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(96,165,250,0.2) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
        animation: "glowPulse 8s ease-in-out infinite",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>

        {/* Badge */}
        <div className="scroll-reveal" style={{ marginBottom: "1.5rem" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "0.4rem 1.1rem", borderRadius: 50,
            background: "rgba(59,130,246,0.2)",
            border: "1px solid rgba(147,197,253,0.35)",
            color: "#93C5FD", fontSize: "0.72rem",
            fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#60A5FA", display: "inline-block", animation: "glowPulse 2s ease-in-out infinite" }} />
            Strategy Session Reservation
          </span>
        </div>

        {/* Headline */}
        <h2
          className="scroll-reveal"
          style={{
            fontSize: "clamp(2.5rem,5vw,4rem)",
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
            marginBottom: "1.5rem",
          }}
        >
          Ready to Scale Your{" "}
          <span style={{ color: "#93C5FD" }}>Business?</span>
        </h2>

        {/* Description */}
        <p
          className="scroll-reveal"
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.72)",
            maxWidth: 640,
            margin: "0 auto 3rem",
            lineHeight: 1.75,
          }}
        >
          {finalCTAContent.description}
        </p>

        {/* Buttons */}
        <div className="scroll-reveal" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
          <Link
            href="/contact"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.8rem",
              height: 62, padding: "0 1.8rem 0 2.2rem",
              background: "#FFFFFF",
              color: "#1E3A8A",
              fontSize: "1.05rem", fontWeight: 700,
              borderRadius: 18, border: "none", cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 28px rgba(0,0,0,0.2)",
              textDecoration: "none",
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
          >
            {finalCTAContent.primaryCTA}
            <span style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(30,58,138,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link
            href="/contact#office"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.7rem",
              height: 62, padding: "0 1.8rem",
              background: "rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.9)",
              fontSize: "0.96rem", fontWeight: 600,
              borderRadius: 18,
              border: "1.5px solid rgba(255,255,255,0.22)",
              backdropFilter: "blur(8px)",
              transition: "all 0.3s ease",
              textDecoration: "none",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.18)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <MessageSquare className="w-4 h-4" />
            {finalCTAContent.secondaryCTA}
          </Link>
        </div>

        {/* Guarantee text */}
        <p className="scroll-reveal" style={{ marginTop: "2rem", fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px" }}>
          100% Free Consultation · No Obligation · 30-Min Custom Blueprint
        </p>
      </div>
    </section>
  );
}

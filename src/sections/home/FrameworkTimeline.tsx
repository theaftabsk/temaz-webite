"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Wrench, Target, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { frameworkContent } from "@/data/homeContent";
import { headerContainer, headerChild, vpOnce } from "@/lib/animations";

const steps = [
  {
    num: "01",
    icon: Search,
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.3)",
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.35)",
  },
  {
    num: "02",
    icon: Wrench,
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.3)",
    bg: "rgba(139,92,246,0.12)",
    border: "rgba(139,92,246,0.35)",
  },
  {
    num: "03",
    icon: Target,
    color: "#06B6D4",
    glow: "rgba(6,182,212,0.3)",
    bg: "rgba(6,182,212,0.12)",
    border: "rgba(6,182,212,0.35)",
  },
  {
    num: "04",
    icon: Rocket,
    color: "#10B981",
    glow: "rgba(16,185,129,0.3)",
    bg: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.35)",
  },
  {
    num: "05",
    icon: TrendingUp,
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.3)",
    bg: "rgba(245,158,11,0.12)",
    border: "rgba(245,158,11,0.35)",
  },
];

export default function FrameworkTimeline() {
  return (
    <section
      id="framework"
      style={{
        background: "linear-gradient(160deg,#060B1A 0%,#0B1428 50%,#0F1E3D 100%)",
        padding: "7rem 0 7.5rem",
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: "100px",
      }}
    >
      {/* Grid dot overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
        maskImage: "radial-gradient(ellipse 85% 85% at 50% 50%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 85% 85% at 50% 50%, black 40%, transparent 100%)",
      }} />

      {/* Large ambient glow center */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: 900, height: 400, borderRadius: "50%",
        background: "radial-gradient(ellipse,rgba(59,130,246,0.07) 0%,transparent 70%)",
        filter: "blur(80px)", pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        {/* ── Header ── */}
        <motion.div
          className="text-center"
          style={{ maxWidth: 680, margin: "0 auto 5rem" }}
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          <motion.span
            variants={headerChild}
            style={{
              display: "inline-block",
              fontSize: "0.72rem", fontWeight: 700,
              letterSpacing: "2px", textTransform: "uppercase",
              color: "#93C5FD",
              background: "rgba(59,130,246,0.15)",
              border: "1px solid rgba(59,130,246,0.3)",
              padding: "0.28rem 1rem", borderRadius: 50,
              marginBottom: "1.2rem",
            }}
            className="font-outfit"
          >
            {frameworkContent.heading}
          </motion.span>

          <motion.h2
            variants={headerChild}
            className="font-outfit"
            style={{
              fontSize: "clamp(2rem,4.5vw,3.25rem)", fontWeight: 800,
              color: "#FFFFFF", letterSpacing: "-0.04em",
              lineHeight: 1.1, marginBottom: "1.2rem",
            }}
          >
            Our Growth{" "}
            <span style={{
              background: "linear-gradient(90deg,#3B82F6,#93C5FD)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Framework
            </span>
          </motion.h2>

          <motion.p
            variants={headerChild}
            className="font-outfit"
            style={{ fontSize: "1rem", color: "rgba(255,255,255,0.58)", lineHeight: 1.75 }}
          >
            A proven 5-stage architecture designed to systematically turn brand potential into market leadership.
          </motion.p>
        </motion.div>

        {/* ── 5 Step Cards with connecting line ── */}
        <div style={{ position: "relative" }}>

          {/* Horizontal connecting line (desktop only) */}
          <div style={{
            position: "absolute",
            top: 52, left: "10%", right: "10%",
            height: 1,
            background: "linear-gradient(90deg,transparent 0%,rgba(59,130,246,0.25) 20%,rgba(139,92,246,0.25) 50%,rgba(16,185,129,0.25) 80%,transparent 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }} className="fw-connector-line" />

          {/* Animated progress fill */}
          <motion.div
            style={{
              position: "absolute",
              top: 52, left: "10%",
              height: 1,
              background: "linear-gradient(90deg,#3B82F6,#8B5CF6,#06B6D4,#10B981,#F59E0B)",
              zIndex: 1, originX: 0,
            }}
            className="fw-connector-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 1.4, delay: 0.3, ease: "easeInOut" }}
          />

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(5,1fr)",
            gap: "1rem",
            position: "relative", zIndex: 2,
          }} className="fw-steps-grid">
            {frameworkContent.steps.map((step, index) => {
              const meta = steps[index];
              const Icon = meta.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    y: -10,
                    transition: { duration: 0.28, ease: "easeOut" as const },
                  }}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: `1px solid rgba(255,255,255,0.08)`,
                    borderRadius: 24,
                    padding: "2rem 1.35rem 1.75rem",
                    display: "flex", flexDirection: "column",
                    alignItems: "center", textAlign: "center",
                    cursor: "default",
                    backdropFilter: "blur(12px)",
                    transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
                    position: "relative", overflow: "hidden",
                  }}
                  className="fw-step-card"
                >
                  {/* Background glow blob */}
                  <div style={{
                    position: "absolute", top: -40, left: -20,
                    width: 140, height: 140, borderRadius: "50%",
                    background: meta.glow,
                    filter: "blur(40px)", opacity: 0.3, pointerEvents: "none",
                  }} />

                  {/* Icon circle */}
                  <div style={{
                    width: 56, height: 56, borderRadius: "50%",
                    background: meta.bg,
                    border: `1.5px solid ${meta.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: "1.5rem",
                    boxShadow: `0 8px 24px ${meta.glow}`,
                    flexShrink: 0,
                    position: "relative", zIndex: 1,
                    transition: "transform 0.3s ease",
                  }}>
                    <Icon className="w-6 h-6" style={{ color: meta.color }} strokeWidth={2} />
                  </div>

                  {/* Title */}
                  <h3
                    className="font-outfit"
                    style={{
                      fontSize: "1.05rem", fontWeight: 800,
                      color: "#FFFFFF", marginBottom: "0.65rem",
                      letterSpacing: "-0.02em",
                      position: "relative", zIndex: 1,
                    }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="font-outfit"
                    style={{
                      fontSize: "0.8rem",
                      color: "rgba(255,255,255,0.52)",
                      lineHeight: 1.65, flex: 1,
                      position: "relative", zIndex: 1,
                    }}
                  >
                    {step.description}
                  </p>

                  {/* Step number pill */}
                  <div style={{
                    marginTop: "1.5rem",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    padding: "0.22rem 0.85rem",
                    borderRadius: 50,
                    background: meta.bg,
                    border: `1px solid ${meta.border}`,
                    position: "relative", zIndex: 1,
                  }}>
                    <span
                      className="font-outfit"
                      style={{
                        fontSize: "0.72rem", fontWeight: 800,
                        letterSpacing: "1px", color: meta.color,
                      }}
                    >
                      {step.number}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vpOnce}
          transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
          style={{ marginTop: "3.5rem" }}
        >
          <Link
            href="/services"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.65rem",
              padding: "0.95rem 2rem",
              background: "rgba(59,130,246,0.15)",
              border: "1.5px solid rgba(59,130,246,0.4)",
              color: "#93C5FD",
              borderRadius: 50, fontWeight: 700, fontSize: "0.9rem",
              textDecoration: "none",
              backdropFilter: "blur(8px)",
              transition: "all 0.3s ease",
            }}
            className="font-outfit fw-cta-btn"
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(59,130,246,0.25)";
              e.currentTarget.style.borderColor = "rgba(59,130,246,0.7)";
              e.currentTarget.style.color = "#BFDBFE";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(59,130,246,0.15)";
              e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)";
              e.currentTarget.style.color = "#93C5FD";
            }}
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .fw-steps-grid { grid-template-columns: repeat(3,1fr) !important; }
          .fw-connector-line { display: none !important; }
        }
        @media (max-width: 640px) {
          .fw-steps-grid { grid-template-columns: 1fr !important; }
        }
        .fw-step-card:hover > div:first-child { opacity: 0.55 !important; }
        .fw-step-card:hover {
          background: rgba(255,255,255,0.07) !important;
          border-color: rgba(255,255,255,0.14) !important;
        }
      `}</style>
    </section>
  );
}

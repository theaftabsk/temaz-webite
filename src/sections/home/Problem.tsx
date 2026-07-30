"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { problemContent } from "@/data/homeContent";
import { EyeOff, ShieldAlert, TrendingDown, Coins, UserX, AlertTriangle, ArrowRight, Lightbulb } from "lucide-react";

const painIcons = [EyeOff, ShieldAlert, TrendingDown, Coins, UserX, AlertTriangle];

export default function Problem() {
  return (
    <section id="problem" className="section-padding" style={{ background: "#FFFFFF", scrollMarginTop: "100px" }}>
      <div className="container">

        <div className="problem-grid">

          {/* Left */}
          <div className="scroll-reveal">
            <span className="section-tag">The Reality</span>
            <h2 className="section-title">
              Every Business{" "}
              <span style={{ color: "#3B82F6" }}>Wants Growth.</span>
            </h2>
            <p style={{ fontSize: "1.05rem", fontWeight: 600, color: "#111827", lineHeight: 1.7, marginBottom: "1rem" }}>
              {problemContent.intro}
            </p>
            <p style={{ color: "#6B7280", lineHeight: 1.75, marginBottom: "2rem" }}>
              {problemContent.description}
            </p>

            {/* Callout box */}
            <div style={{
              padding: "1.2rem 1.4rem",
              borderRadius: 16,
              background: "#EFF6FF",
              border: "1px solid #BFDBFE",
              display: "flex", gap: "0.8rem", alignItems: "flex-start",
            }}>
              <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#3B82F6" }} />
              <div>
                <span style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "#1E40AF", display: "block", marginBottom: "0.3rem" }}>The Growth Rule</span>
                <span style={{ color: "#374151", fontSize: "0.9rem", lineHeight: 1.6 }}>Without a system, most visitors never become customers.</span>
              </div>
            </div>
          </div>

          {/* Right: pain points grid */}
          <div className="problem-pain-grid scroll-reveal">
            {problemContent.painPoints.map((point, i) => {
              const Icon = painIcons[i % painIcons.length];
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  style={{
                    padding: "1.4rem",
                    borderRadius: 16,
                    background: "linear-gradient(160deg,#1B2A6B 0%,#0F1C4D 55%,#0A1138 100%)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    display: "flex", alignItems: "center", gap: "0.875rem",
                    cursor: "default",
                    transition: "box-shadow 0.3s ease",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 16px 40px rgba(10,20,80,0.28)")}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                    background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon className="w-5 h-5" style={{ color: "#93C5FD" }} />
                  </div>
                  <span style={{ fontWeight: 700, color: "#FFFFFF", fontSize: "0.9rem" }}>{point}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Solution banner (navy full-width) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="problem-solution-banner"
        >
          <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(147,197,253,0.12)", filter: "blur(40px)", pointerEvents: "none" }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <span style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", color: "#93C5FD", display: "block", marginBottom: "0.6rem" }}>The TEAMZ Antidote</span>
            <p style={{ fontSize: "1.15rem", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.55, margin: 0 }}>{problemContent.solution}</p>
          </div>
          <Link href="/audit" className="btn btn-navy" style={{ flexShrink: 0, background: "#FFFFFF", color: "#1E3A8A", borderColor: "#FFFFFF" }}>
            Audit Your Bottlenecks
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>

    </section>
  );
}

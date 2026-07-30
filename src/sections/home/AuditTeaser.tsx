"use client";

import React from "react";
import Link from "next/link";
import {
  Monitor, Search, Share2, Globe, Crosshair, BarChart2,
  Filter, TrendingUp, ArrowRight, Sparkles, CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import { freeAuditContent } from "@/data/homeContent";
import {
  slideLeft, slideRight, staggerContainer, staggerItem, vpOnce
} from "@/lib/animations";

export default function AuditTeaser() {
  const analysisIcons: Record<string, any> = {
    Monitor, Search, Share2, Globe, Crosshair, BarChart2, Filter, TrendingUp
  };

  return (
    <section
      id="audit"
      style={{
        background: "#F8FAFC",
        padding: "6rem 0",
        borderBottom: "1px solid #E2E8F0",
        scrollMarginTop: "100px",
      }}
    >
      <div className="container">

        {/* Section header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vpOnce}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3.5rem" }}
        >
          <span className="section-tag font-outfit">Free Growth Audit</span>
          <h2
            className="font-outfit"
            style={{
              fontSize: "clamp(1.9rem,4vw,3rem)", fontWeight: 800,
              color: "#0B1428", letterSpacing: "-0.035em",
              lineHeight: 1.12, marginTop: "0.75rem",
            }}
          >
            Your Biggest Growth Opportunities{" "}
            <span style={{ color: "#3B82F6" }}>Are Hidden</span>
          </h2>
          <p
            className="font-outfit"
            style={{
              fontSize: "1.05rem", color: "#64748B",
              maxWidth: 540, margin: "1rem auto 0", lineHeight: 1.7,
            }}
          >
            Our experts deep-dive into 8 critical areas of your digital presence and hand you a custom growth blueprint.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="audit-layout">

          {/* Left — Dark navy CTA card */}
          <motion.div
            className="audit-left"
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={vpOnce}
          >
            {/* Glow orb */}
            <div style={{
              position: "absolute", top: -60, right: -60,
              width: 220, height: 220, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(96,165,250,0.18) 0%, transparent 70%)",
              filter: "blur(50px)", pointerEvents: "none",
            }} />

            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                marginBottom: "1.5rem",
              }}>
                <Sparkles className="w-4 h-4" style={{ color: "#93C5FD" }} />
                <span className="font-outfit" style={{
                  fontSize: "0.72rem", fontWeight: 700,
                  textTransform: "uppercase", letterSpacing: "1.5px", color: "#93C5FD",
                }}>
                  {freeAuditContent.heading}
                </span>
              </div>

              <h2 className="font-outfit" style={{
                fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 800,
                color: "#FFFFFF", lineHeight: 1.18, letterSpacing: "-0.03em",
                marginBottom: "1.25rem",
              }}>
                {freeAuditContent.title}
              </h2>

              <p className="font-outfit" style={{
                fontSize: "1rem", color: "rgba(255,255,255,0.72)",
                lineHeight: 1.7, fontStyle: "italic", marginBottom: "2.5rem",
              }}>
                &ldquo;{freeAuditContent.subheading}&rdquo;
              </p>

              {/* Checkmarks */}
              {["No obligation", "Delivered in 48 hrs", "100% actionable insights"].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "0.65rem",
                  marginBottom: "0.65rem",
                }}>
                  <CheckCircle2 className="w-4 h-4" style={{ color: "#34D399", flexShrink: 0 }} />
                  <span className="font-outfit" style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.85)" }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div style={{ position: "relative", zIndex: 1, marginTop: "2.5rem" }}>
              <Link
                href="/audit"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.75rem",
                  padding: "1rem 2rem",
                  background: "#FFFFFF", color: "#1E3A8A",
                  borderRadius: 50, fontWeight: 800, fontSize: "0.96rem",
                  textDecoration: "none",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.28)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.2)";
                }}
              >
                <span>{freeAuditContent.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right — Analysis modules grid */}
          <motion.div
            className="audit-right"
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={vpOnce}
          >
            <h3 className="font-outfit" style={{
              fontSize: "1.35rem", fontWeight: 800, color: "#0B1428",
              marginBottom: "0.4rem",
            }}>
              We&apos;ll analyse your
            </h3>
            <p className="font-outfit" style={{
              fontSize: "0.88rem", color: "#64748B", marginBottom: "1.75rem",
            }}>
              8 critical growth areas — covered comprehensively
            </p>

            <motion.div
              className="audit-modules-grid"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={vpOnce}
            >
              {freeAuditContent.analysisModules.map((mod, idx) => {
                const IconComponent = analysisIcons[mod.iconName] || Monitor;
                return (
                  <motion.div
                    key={idx}
                    variants={staggerItem}
                    className="audit-module-item"
                  >
                    <div className="audit-icon-box">
                      <IconComponent className="w-4 h-4" strokeWidth={2} />
                    </div>
                    <span className="font-outfit" style={{
                      fontSize: "0.88rem", fontWeight: 700, color: "#0B1428",
                    }}>
                      {mod.title}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Disclaimer */}
            <div style={{
              marginTop: "1.75rem", paddingTop: "1.25rem",
              borderTop: "1px solid #E2E8F0",
            }}>
              <p className="font-outfit" style={{
                fontSize: "0.82rem", color: "#94A3B8", fontStyle: "italic",
              }}>
                {freeAuditContent.disclaimer}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

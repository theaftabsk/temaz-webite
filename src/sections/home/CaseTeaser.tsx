"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp, Star } from "lucide-react";
import { motion } from "framer-motion";
import { caseTeaserContent } from "@/data/homeContent";
import { caseStudiesContent } from "@/data/caseStudiesContent";
import {
  headerContainer, headerChild, staggerContainer, staggerItem, cardHover, listItem, vpOnce
} from "@/lib/animations";

export default function CaseTeaser() {
  const featuredCases = caseStudiesContent.slice(0, 2);

  return (
    <section
      id="case-studies"
      style={{
        background: "#F8FAFC",
        padding: "6rem 0",
        borderBottom: "1px solid #E2E8F0",
        scrollMarginTop: "100px",
      }}
    >
      <div className="container">

        {/* Header */}
        <motion.div
          className="text-center"
          style={{ maxWidth: 680, margin: "0 auto 4rem" }}
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          <motion.span variants={headerChild} className="section-tag font-outfit">
            {caseTeaserContent.heading}
          </motion.span>
          <motion.h2
            variants={headerChild}
            className="font-outfit"
            style={{
              fontSize: "clamp(1.9rem,4vw,3rem)", fontWeight: 800,
              color: "#0B1428", letterSpacing: "-0.035em",
              lineHeight: 1.12, marginTop: "0.75rem",
            }}
          >
            Every Business Has A Story.{" "}
            <span style={{ color: "#3B82F6" }}>We Help Rewrite It.</span>
          </motion.h2>
        </motion.div>

        {/* Transformation Bullet Rows */}
        <motion.div
          style={{ maxWidth: 680, margin: "0 auto 3rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          {caseTeaserContent.bullets.map((bullet, idx) => (
            <motion.div
              key={idx}
              variants={listItem}
              style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between", gap: "1rem",
                padding: "0.9rem 1.25rem",
                borderRadius: 14, background: "#FFFFFF",
                border: "1.5px solid #E2E8F0",
                boxShadow: "0 2px 8px rgba(0,0,0,0.025)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#CBD5E1", flexShrink: 0, display: "inline-block",
                }} />
                <span className="font-outfit" style={{ fontSize: "0.9rem", color: "#64748B", fontStyle: "italic" }}>
                  {bullet.from}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
                <ArrowRight className="w-4 h-4" style={{ color: "#3B82F6" }} />
                <span className="font-outfit font-bold" style={{ fontSize: "0.9rem", color: "#0B1428" }}>
                  {bullet.to}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={vpOnce}
          transition={{ duration: 0.5 }}
          style={{
            padding: "1.5rem 2rem", borderRadius: 18,
            background: "linear-gradient(90deg, rgba(59,130,246,0.07) 0%, rgba(99,102,241,0.07) 100%)",
            border: "1.5px solid rgba(59,130,246,0.18)",
            textAlign: "center", maxWidth: 680, margin: "0 auto 3.5rem",
          }}
        >
          <p className="font-outfit" style={{
            fontSize: "0.96rem", fontWeight: 600, fontStyle: "italic", color: "#1E40AF",
          }}>
            &ldquo;{caseTeaserContent.footerNote}&rdquo;
          </p>
        </motion.div>

        {/* Case Study Cards */}
        <motion.div
          className="case-grid"
          style={{ maxWidth: 940, margin: "0 auto" }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          {featuredCases.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              whileHover={cardHover}
              className="case-study-card"
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {/* Top row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
                  <span className="font-outfit" style={{
                    fontSize: "0.7rem", fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: "1px",
                    color: "#2563EB", background: "#EFF6FF",
                    border: "1px solid #BFDBFE",
                    padding: "0.2rem 0.8rem", borderRadius: 50,
                  }}>
                    {project.clientName}
                  </span>
                  <div style={{ display: "flex", gap: 2 }}>
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className="w-3 h-3" style={{ color: "#F59E0B", fill: "#F59E0B" }} />
                    ))}
                  </div>
                </div>

                <h3 className="font-outfit" style={{
                  fontSize: "1.15rem", fontWeight: 800, color: "#0B1428",
                  lineHeight: 1.4, letterSpacing: "-0.02em",
                }}>
                  {project.summary}
                </h3>

                <span className="font-outfit" style={{ fontSize: "0.8rem", color: "#94A3B8", fontWeight: 600 }}>
                  {project.category}
                </span>
              </div>

              {/* Bottom row */}
              <div style={{
                marginTop: "1.75rem", paddingTop: "1.25rem",
                borderTop: "1px solid #F1F5F9",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div>
                  <span className="font-outfit" style={{
                    display: "block", fontSize: "0.65rem", fontWeight: 700,
                    textTransform: "uppercase", letterSpacing: "1px", color: "#94A3B8",
                    marginBottom: "0.2rem",
                  }}>
                    Primary Metric
                  </span>
                  <span className="font-outfit" style={{
                    fontSize: "1.15rem", fontWeight: 800, color: "#2563EB",
                  }}>
                    {project.impactMetrics?.[0]?.value} {project.impactMetrics?.[0]?.label}
                  </span>
                </div>
                <Link
                  href="/case-studies"
                  className="font-outfit"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "0.4rem",
                    padding: "0.6rem 1.25rem",
                    background: "#0B1428", color: "#FFFFFF",
                    borderRadius: 50, fontSize: "0.82rem", fontWeight: 700,
                    textDecoration: "none",
                    transition: "background 0.25s ease",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#1A2E58"}
                  onMouseLeave={e => e.currentTarget.style.background = "#0B1428"}
                >
                  <span>View Case</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vpOnce}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ marginTop: "3rem" }}
        >
          <Link
            href="/case-studies"
            className="font-outfit"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              padding: "1rem 2.25rem",
              background: "#0B1428", color: "#FFFFFF",
              borderRadius: 50, fontSize: "0.96rem", fontWeight: 700,
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(11,20,40,0.18)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 14px 32px rgba(11,20,40,0.28)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(11,20,40,0.18)";
            }}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Explore All Success Stories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

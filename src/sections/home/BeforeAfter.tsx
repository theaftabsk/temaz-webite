"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  X,
  Check,
  Zap,
  ArrowRight,
  ArrowUpRight,
  TrendingDown,
  TrendingUp,
  BadgeAlert,
  Sparkles,
  Layers,
  Rocket,
} from "lucide-react";
import { beforeAfterContent } from "@/data/homeContent";
import Link from "next/link";
import "./before-after.css";

export default function BeforeAfter() {
  const [hoveredBefore, setHoveredBefore] = useState<number | null>(null);
  const [hoveredAfter, setHoveredAfter] = useState<number | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  };

  const rowVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 110, damping: 14 } },
  };

  const beforeItems = beforeAfterContent.before.items;
  const afterItems = beforeAfterContent.after.items;

  return (
    <section className="ba-section" id="comparison">

      {/* ── Decorative blobs ── */}
      <div className="ba-blob ba-blob-red" />
      <div className="ba-blob ba-blob-blue" />
      <div className="ba-blob ba-blob-teal" />

      <div className="ba-container">

        {/* ══════════════ SECTION HEADER ══════════════ */}
        <motion.div
          className="ba-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="ba-eyebrow">
            <Zap className="ba-eyebrow-icon" />
            <span>{beforeAfterContent.heading}</span>
          </div>

          <h2 className="ba-headline">
            <span className="ba-headline-dark">{beforeAfterContent.headline1}</span>
            <span className="ba-headline-gradient">{beforeAfterContent.headline2}</span>
          </h2>

          <p className="ba-subheading">{beforeAfterContent.subheading}</p>
        </motion.div>

        {/* ══════════════ COMPARISON GRID ══════════════ */}
        <div className="ba-grid">

          {/* ── BEFORE panel ── */}
          <motion.div
            className="ba-panel ba-panel-before"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            {/* Panel top bar */}
            <div className="ba-panel-topbar">
              <div className="ba-panel-label before-label">
                <div className="ba-panel-icon-ring before-ring">
                  <BadgeAlert className="w-5 h-5" />
                </div>
                <div>
                  <span className="ba-panel-title">{beforeAfterContent.before.title}</span>
                  <span className="ba-panel-status before-status">{beforeAfterContent.before.statusText}</span>
                </div>
              </div>
              <div className="ba-badge before-badge">
                <TrendingDown className="w-3 h-3" />
                <span>{beforeAfterContent.before.badge}</span>
              </div>
            </div>

            {/* List */}
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="ba-list"
            >
              {beforeItems.map((item, idx) => {
                const title = typeof item === "string" ? item : item.title;
                const sub   = typeof item === "object" ? item.subtitle : null;
                const tag   = typeof item === "object" ? item.tag : null;
                const active = hoveredBefore === idx;
                return (
                  <motion.li
                    key={idx}
                    variants={rowVariants}
                    className={`ba-row before-row ${active ? "row-active" : ""}`}
                    onMouseEnter={() => setHoveredBefore(idx)}
                    onMouseLeave={() => setHoveredBefore(null)}
                  >
                    <div className="ba-row-icon before-icon">
                      <X className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <div className="ba-row-body">
                      <div className="ba-row-top">
                        <span className="ba-row-title before-title">{title}</span>
                        {tag && <span className="ba-tag before-tag">{tag}</span>}
                      </div>
                      {sub && <p className="ba-row-sub">{sub}</p>}
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>

          {/* ── SHIFT connector ── */}
          <div className="ba-shift-col">
            <div className="ba-shift-line ba-shift-line-top" />
            <div className="ba-shift-node">
              <div className="ba-shift-pulse" />
              <div className="ba-shift-core">
                <ArrowRight className="w-5 h-5 text-blue-600" />
              </div>
              <span className="ba-shift-label">THE SHIFT</span>
            </div>
            <div className="ba-shift-line ba-shift-line-bottom" />
          </div>

          {/* ── AFTER panel ── */}
          <motion.div
            className="ba-panel ba-panel-after"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            {/* Glow orbs inside panel */}
            <div className="ba-after-orb orb-1" />
            <div className="ba-after-orb orb-2" />

            {/* Panel top bar */}
            <div className="ba-panel-topbar" style={{ position: "relative", zIndex: 2 }}>
              <div className="ba-panel-label after-label">
                <div className="ba-panel-icon-ring after-ring">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="ba-panel-title after-panel-title">{beforeAfterContent.after.title}</span>
                  <span className="ba-panel-status after-status">{beforeAfterContent.after.statusText}</span>
                </div>
              </div>
              <div className="ba-badge after-badge">
                <TrendingUp className="w-3 h-3" />
                <span>{beforeAfterContent.after.badge}</span>
              </div>
            </div>

            {/* List */}
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="ba-list"
              style={{ position: "relative", zIndex: 2 }}
            >
              {afterItems.map((item, idx) => {
                const title = typeof item === "string" ? item : item.title;
                const sub   = typeof item === "object" ? item.subtitle : null;
                const tag   = typeof item === "object" ? item.tag : null;
                const active = hoveredAfter === idx;
                return (
                  <motion.li
                    key={idx}
                    variants={rowVariants}
                    className={`ba-row after-row ${active ? "row-active-after" : ""}`}
                    onMouseEnter={() => setHoveredAfter(idx)}
                    onMouseLeave={() => setHoveredAfter(null)}
                  >
                    <div className="ba-row-icon after-icon">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <div className="ba-row-body">
                      <div className="ba-row-top">
                        <span className="ba-row-title after-title">{title}</span>
                        {tag && <span className="ba-tag after-tag">{tag}</span>}
                      </div>
                      {sub && <p className="ba-row-sub after-sub">{sub}</p>}
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>

        </div>

        {/* ══════════════ IMPACT STATS ROW ══════════════ */}
        <motion.div
          className="ba-stats-row"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {[
            { Icon: Layers,  color: "blue",   title: "Integrated Growth Engine", sub: "Zero agency fragmentation" },
            { Icon: Zap,     color: "indigo",  title: "AI-Driven Automation",     sub: "24/7 lead nurturing pipeline" },
            { Icon: Rocket,  color: "cyan",    title: "Predictable ROI",          sub: "Scalable & measurable results" },
          ].map(({ Icon, color, title, sub }) => (
            <div key={title} className={`ba-stat-card stat-${color}`}>
              <div className={`ba-stat-icon stat-icon-${color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="ba-stat-title">{title}</h4>
                <p className="ba-stat-sub">{sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ══════════════ CTA BANNER ══════════════ */}
        <motion.div
          className="ba-cta-banner"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          {/* Top shimmer line */}
          <div className="ba-cta-shimmer" />

          {/* Glow blobs inside CTA */}
          <div className="ba-cta-glow glow-a" />
          <div className="ba-cta-glow glow-b" />

          <div className="ba-cta-inner">
            <div className="ba-cta-text">
              <h3 className="ba-cta-headline">
                {beforeAfterContent.ctaText || "Ready to shift your business to the next level?"}
              </h3>
              <p className="ba-cta-sub">
                Stop wasting money on fragmented agencies. Build a unified digital growth engine today.
              </p>
            </div>

            <div className="ba-cta-actions">
              <Link href="/contact" className="ba-btn-primary">
                <span>{beforeAfterContent.ctaPrimary || "Book Your Strategy Session"}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <Link href="#audit" className="ba-btn-secondary">
                <span>{beforeAfterContent.ctaSecondary || "Get Growth Audit"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Target, Eye, Compass, Search, Wrench, Repeat, TrendingUp,
  ArrowRight, Sparkles,
} from "lucide-react";
import Link from "next/link";
import { aboutContent } from "@/data/aboutContent";
import { frameworkContent } from "@/data/homeContent";
import "./about.css";

const stepIcons = [Search, Wrench, Target, Repeat, TrendingUp];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
});

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* ══════════════════ 1. DARK HERO ══════════════════ */}
      <section className="about-hero">
        {/* Orbs */}
        <div className="about-hero-orb about-hero-orb-1" />
        <div className="about-hero-orb about-hero-orb-2" />
        <div className="about-hero-orb about-hero-orb-3" />

        <div className="about-hero-inner">
          <motion.div className="about-hero-eyebrow" {...fadeUp(0)}>
            <Compass className="w-3.5 h-3.5" />
            Our DNA &amp; Philosophy
          </motion.div>

          <motion.h1 className="about-hero-h1" {...fadeUp(0.08)}>
            We Don&apos;t Execute Tasks.{" "}
            <span>We Engineer Growth.</span>
          </motion.h1>

          <motion.p className="about-hero-sub" {...fadeUp(0.15)}>
            Discover the philosophy, mission, and operational standards that set
            TEAMZ apart from traditional marketing agencies.
          </motion.p>

          {/* Stat pills */}
          <motion.div className="about-hero-stats" {...fadeUp(0.22)}>
            <div className="about-hero-stat">
              <div className="about-hero-stat-dot" />
              <span>Mission-Led</span>
            </div>
            <div className="about-hero-stat-sep" />
            <div className="about-hero-stat">
              <div className="about-hero-stat-dot" />
              <span>200+ Businesses Transformed</span>
            </div>
            <div className="about-hero-stat-sep" />
            <div className="about-hero-stat">
              <div className="about-hero-stat-dot" />
              <span>5+ Years Experience</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ BODY ══════════════════ */}
      <div className="about-body">

        {/* ── 2. MISSION & VISION ── */}
        <div>
          <div className="about-sec-header" style={{ marginBottom: "1.5rem" }}>
            <span className="about-sec-tag">
              <Sparkles className="w-3 h-3" />
              Who We Are
            </span>
            <h2 className="about-sec-title">
              Mission &amp; <span>Vision</span>
            </h2>
          </div>

          <div className="about-mv-grid">
            {/* Mission */}
            <motion.div
              className="about-mv-card mission"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5 }}
            >
              <div className="about-mv-icon">
                <Target className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="about-mv-title">{aboutContent.mission.title}</h3>
                <p className="about-mv-desc">{aboutContent.mission.description}</p>
              </div>
              <div className="about-mv-footer">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Goal-Driven Execution</span>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="about-mv-card vision"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.09 }}
            >
              <div className="about-mv-icon">
                <Eye className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="about-mv-title">{aboutContent.vision.title}</h3>
                <p className="about-mv-desc">{aboutContent.vision.description}</p>
              </div>
              <div className="about-mv-footer">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Global Transformation Engine</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── 3. IDEOLOGY BANNER ── */}
        <motion.div
          className="about-ideology"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          <div className="about-ideology-orb-a" />
          <div className="about-ideology-orb-b" />
          <div className="about-ideology-inner">
            <span className="about-ideology-tag">Operational Ideology</span>
            <h2 className="about-ideology-title">{aboutContent.whyTeamz.title}</h2>
            <p className="about-ideology-intro">{aboutContent.whyTeamz.intro}</p>
            <blockquote className="about-ideology-quote">
              &ldquo;{aboutContent.whyTeamz.focus}&rdquo;
            </blockquote>
          </div>
        </motion.div>

        {/* ── 4. FRAMEWORK STEPS ── */}
        <div>
          <div className="about-sec-header" style={{ marginBottom: "1.5rem" }}>
            <span className="about-sec-tag">Our Systematic Approach</span>
            <h2 className="about-sec-title">{frameworkContent.subheading}</h2>
          </div>

          <div className="about-steps-grid">
            {frameworkContent.steps.map((step, i) => {
              const Icon = stepIcons[i % stepIcons.length];
              return (
                <motion.div
                  key={i}
                  className="about-step-card"
                  initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <div className="about-step-icon">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h3 className="about-step-title">{step.title}</h3>
                  <p className="about-step-desc">{step.description}</p>
                  <span className="about-step-num">{step.number}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── 5. CORE VALUES ── */}
        <div>
          <div className="about-sec-header" style={{ marginBottom: "1.5rem" }}>
            <span className="about-sec-tag">Core Principles</span>
            <h2 className="about-sec-title">
              Values That Drive Our <span>Execution</span>
            </h2>
          </div>

          <div className="about-values-grid">
            {aboutContent.coreValues.map((val, i) => (
              <motion.div
                key={i}
                className="about-value-card"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <span className="about-value-num">0{i + 1}</span>
                <h3 className="about-value-title">{val.title}</h3>
                <p className="about-value-desc">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── 6. CTA BANNER ── */}
        <motion.div
          className="about-cta"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.55 }}
        >
          <div className="about-cta-orb-a" />
          <div className="about-cta-orb-b" />
          <div className="about-cta-inner">
            <span className="about-cta-tag">Start Your Transformation</span>
            <h3 className="about-cta-title">
              Ready to Engineer Your <span>Business Growth?</span>
            </h3>
            <p className="about-cta-sub">
              Partner with TEAMZ to replace uncoordinated marketing with a
              high-converting digital growth system.
            </p>
            <Link href="/contact" className="about-cta-btn">
              <span>Book Strategy Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="about-cta-note">Free 30-Minute Consultation · No Obligation</p>
          </div>
        </motion.div>

      </div>
    </main>
  );
}

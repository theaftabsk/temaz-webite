"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket, Store, Factory, Stethoscope, GraduationCap,
  Building2, ShoppingBag, Briefcase,
  ChevronRight, XCircle, Check, ArrowRight, Zap, Activity,
} from "lucide-react";
import { industriesContent } from "@/data/industriesContent";
import Link from "next/link";
import "./industries.css";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket, Store, Factory, Stethoscope, GraduationCap,
  Building2, ShoppingBag, Briefcase,
};

export default function IndustriesPage() {
  const [activeTab, setActiveTab] = useState(0);
  const ind = industriesContent[activeTab];
  const ActiveIcon = iconMap[ind.icon] || Briefcase;

  return (
    <main className="ind-page">

      {/* ══════════════════ HERO ══════════════════ */}
      <section className="ind-hero">
        <div className="ind-hero-orb ind-hero-orb-1" />
        <div className="ind-hero-orb ind-hero-orb-2" />

        <div className="ind-hero-inner">
          <motion.div
            className="ind-hero-eyebrow"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          >
            <Activity className="w-3.5 h-3.5" />
            Niche Solutions Directory
          </motion.div>

          <motion.h1
            className="ind-hero-h1"
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}
          >
            Vertical Growth <span>Frameworks</span>
          </motion.h1>

          <motion.p
            className="ind-hero-sub"
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}
          >
            We don&apos;t believe in one-size-fits-all marketing. Our team designs architectures
            aligned with your specific business vertical.
          </motion.p>

          <motion.div
            className="ind-hero-stats"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.22 }}
          >
            <div className="ind-hero-stat"><div className="ind-hero-stat-dot" /><span>8 Verticals</span></div>
            <div className="ind-hero-stat-sep" />
            <div className="ind-hero-stat"><div className="ind-hero-stat-dot" /><span>Industry-Specific Blueprints</span></div>
            <div className="ind-hero-stat-sep" />
            <div className="ind-hero-stat"><div className="ind-hero-stat-dot" /><span>Proven ROI Frameworks</span></div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ BODY ══════════════════ */}
      <div className="ind-body">

        {/* Mobile Pills */}
        <div className="ind-mobile-pills">
          {industriesContent.map((item, idx) => {
            const Ic = iconMap[item.icon] || Briefcase;
            return (
              <button
                key={item.slug}
                className={`ind-mobile-pill ${activeTab === idx ? "active" : ""}`}
                onClick={() => setActiveTab(idx)}
              >
                <Ic className="w-3.5 h-3.5" />
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Dashboard */}
        <div className="ind-dashboard">

          {/* LEFT SIDEBAR */}
          <aside className="ind-sidebar">
            <p className="ind-sidebar-label">Select Vertical</p>

            {industriesContent.map((item, idx) => {
              const Ic = iconMap[item.icon] || Briefcase;
              const active = activeTab === idx;
              return (
                <button
                  key={item.slug}
                  className={`ind-tab-btn ${active ? "active" : ""}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <div className="ind-tab-left">
                    <div className="ind-tab-icon">
                      <Ic className="w-4 h-4" />
                    </div>
                    <span className="ind-tab-name">{item.title}</span>
                  </div>
                  <div className="ind-tab-arrow">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}

            {/* Sidebar CTA */}
            <div className="ind-sidebar-cta">
              <p className="ind-sidebar-cta-text">
                <strong>Need a domain blueprint?</strong>
                Get a custom strategy built for your industry vertical.
              </p>
              <Link href="/contact" className="ind-sidebar-cta-btn">
                <span>Request Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* RIGHT PANEL */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={ind.slug}
                className="ind-panel"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.26 }}
              >
                {/* Dark banner header */}
                <div className="ind-panel-banner">
                  <div className="ind-panel-banner-glow" />
                  <div className="ind-panel-badge">
                    <ActiveIcon className="w-3.5 h-3.5" />
                    Vertical Overview
                  </div>
                  <h2 className="ind-panel-title">{ind.title}</h2>
                  <p className="ind-panel-audience">{ind.targetAudience}</p>
                </div>

                {/* Panel body */}
                <div className="ind-panel-body">

                  {/* Pain Points + Solutions */}
                  <div className="ind-ps-grid">
                    {/* Pains */}
                    <div>
                      <div className="ind-block-label red">
                        <div className="ind-block-label-icon">
                          <XCircle className="w-3 h-3" />
                        </div>
                        Common Bottlenecks
                      </div>
                      <ul className="ind-list">
                        {ind.painPoints.map((pain, i) => (
                          <li key={i} className="ind-list-item pain">
                            <div className="ind-list-icon pain">
                              <XCircle className="w-3 h-3 stroke-[2.5]" />
                            </div>
                            <span>{pain}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Solutions */}
                    <div>
                      <div className="ind-block-label cyan">
                        <div className="ind-block-label-icon">
                          <Check className="w-3 h-3" />
                        </div>
                        TEAMZ Solutions
                      </div>
                      <ul className="ind-list">
                        {ind.teamzSolutions.map((sol, i) => (
                          <li key={i} className="ind-list-item solution">
                            <div className="ind-list-icon solution">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                            <span>{sol}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Metrics bar */}
                  <div className="ind-metrics-bar">
                    <div className="ind-metrics-left">
                      <div className="ind-metrics-icon">
                        <Zap className="w-4 h-4" />
                      </div>
                      <span className="ind-metrics-text">{ind.metricsSummary}</span>
                    </div>
                    <Link href="/contact" className="ind-cta-btn">
                      <span>Request Domain Blueprint</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </main>
  );
}

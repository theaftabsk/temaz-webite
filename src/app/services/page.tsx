"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp, Layers, Laptop, LineChart, Video, Cpu, BarChart3,
  ChevronRight, Check, ShieldCheck, HelpCircle, Zap,
  ArrowRight, Star, Users, Award,
} from "lucide-react";
import { servicesContent } from "@/data/servicesContent";
import Link from "next/link";
import "./services.css";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp, Layers, Laptop, LineChart, Video, Cpu, BarChart3,
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const svc = servicesContent[activeTab];
  const ActiveIcon = iconMap[svc.icon] || Cpu;

  const switchTab = (idx: number) => {
    setActiveTab(idx);
    setOpenFaqIdx(null);
  };

  return (
    <main className="sv-page">

      {/* ══════════════════ HERO BANNER ══════════════════ */}
      <section className="sv-hero">
        {/* Ambient orbs */}
        <div className="sv-hero-orb sv-hero-orb-1" />
        <div className="sv-hero-orb sv-hero-orb-2" />

        <div className="sv-hero-inner">
          {/* Eyebrow */}
          <div className="sv-hero-eyebrow">
            <Zap className="w-3.5 h-3.5" />
            Capabilities Hub
          </div>

          {/* H1 */}
          <h1 className="sv-hero-h1">
            Our Core <span>Competencies</span>
          </h1>

          {/* Subtitle */}
          <p className="sv-hero-sub">
            We don&apos;t sell services. We engineer end-to-end digital growth systems.
            Select a capability to explore the full operational blueprint.
          </p>

          {/* Stat pills */}
          <div className="sv-hero-stats">
            <div className="sv-hero-stat">
              <div className="sv-hero-stat-dot" />
              <span>7 Specialties</span>
            </div>
            <div className="sv-hero-stat-sep" />
            <div className="sv-hero-stat">
              <div className="sv-hero-stat-dot" />
              <span>200+ Businesses Scaled</span>
            </div>
            <div className="sv-hero-stat-sep" />
            <div className="sv-hero-stat">
              <div className="sv-hero-stat-dot" />
              <span>Results-Driven Execution</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ BODY ══════════════════ */}
      <div className="sv-body">

        {/* Mobile Pills */}
        <div className="sv-mobile-pills">
          {servicesContent.map((s, idx) => {
            const Ic = iconMap[s.icon] || Cpu;
            return (
              <button
                key={s.slug}
                className={`sv-mobile-pill ${activeTab === idx ? "active" : ""}`}
                onClick={() => switchTab(idx)}
              >
                <Ic className="w-3.5 h-3.5" />
                {s.title}
              </button>
            );
          })}
        </div>

        {/* Dashboard */}
        <div className="sv-dashboard">

          {/* ── LEFT SIDEBAR ── */}
          <aside className="sv-sidebar">
            <p className="sv-sidebar-label">Service Blocks</p>

            {servicesContent.map((s, idx) => {
              const Ic = iconMap[s.icon] || Cpu;
              const active = activeTab === idx;
              return (
                <button
                  key={s.slug}
                  className={`sv-tab-btn ${active ? "active" : ""}`}
                  onClick={() => switchTab(idx)}
                >
                  <div className="sv-tab-left">
                    <div className="sv-tab-icon">
                      <Ic className="w-4 h-4" />
                    </div>
                    <span className="sv-tab-name">{s.title}</span>
                  </div>
                  <div className="sv-tab-arrow">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}

            {/* Sidebar bottom CTA */}
            <div className="sv-sidebar-cta">
              <p className="sv-sidebar-cta-text">
                <strong>Need a custom plan?</strong>
                Let us audit your business and build a tailored growth system.
              </p>
              <Link href="/contact" className="sv-sidebar-cta-btn">
                <span>Book a Free Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>

          {/* ── RIGHT DETAIL PANEL ── */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={svc.slug}
                className="sv-panel"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.26 }}
              >
                {/* Dark header banner */}
                <div className="sv-panel-banner">
                  <div className="sv-panel-banner-glow" />
                  <div className="sv-panel-badge">
                    <ActiveIcon className="w-3.5 h-3.5" />
                    {svc.title}
                  </div>
                  <h2 className="sv-panel-tagline">{svc.tagline}</h2>
                </div>

                {/* Panel body */}
                <div className="sv-panel-body">

                  {/* Overview */}
                  <div className="sv-block">
                    <div className="sv-block-label cyan">
                      <div className="sv-block-label-icon">
                        <Star className="w-3 h-3" />
                      </div>
                      Overview
                    </div>
                    <p className="sv-overview-text">{svc.overview}</p>
                  </div>

                  {/* Benefits + Features */}
                  <div className="sv-bf-grid">
                    {/* Benefits */}
                    <div>
                      <div className="sv-block-label cyan">
                        <div className="sv-block-label-icon">
                          <Check className="w-3 h-3" />
                        </div>
                        Core Benefits
                      </div>
                      <ul className="sv-list">
                        {svc.benefits.map((ben, i) => (
                          <li key={i} className="sv-list-item">
                            <div className="sv-list-icon benefit">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features */}
                    <div>
                      <div className="sv-block-label blue">
                        <div className="sv-block-label-icon">
                          <ShieldCheck className="w-3 h-3" />
                        </div>
                        Technical Capabilities
                      </div>
                      <ul className="sv-list">
                        {svc.features.map((feat, i) => (
                          <li key={i} className="sv-list-item feature">
                            <div className="sv-list-icon feature">
                              <ShieldCheck className="w-3 h-3 stroke-[2.5]" />
                            </div>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="sv-block">
                    <div className="sv-block-label dark">
                      <div className="sv-block-label-icon">
                        <Award className="w-3 h-3" />
                      </div>
                      Key Deliverables
                    </div>
                    <div className="sv-deliverables-grid">
                      {svc.deliverables.map((d, i) => (
                        <div key={i} className="sv-deliverable-badge">{d}</div>
                      ))}
                    </div>
                  </div>

                  {/* FAQ */}
                  <div className="sv-block">
                    <div className="sv-block-label dark">
                      <div className="sv-block-label-icon">
                        <HelpCircle className="w-3 h-3" />
                      </div>
                      Frequently Asked Questions
                    </div>

                    <div className="sv-faq-list">
                      {svc.faq.map((item, fqIdx) => (
                        <div
                          key={fqIdx}
                          className={`sv-faq-item ${openFaqIdx === fqIdx ? "open" : ""}`}
                        >
                          <button
                            className="sv-faq-btn"
                            onClick={() => setOpenFaqIdx(openFaqIdx === fqIdx ? null : fqIdx)}
                          >
                            <span className="sv-faq-q">{item.question}</span>
                            <ChevronRight className="sv-faq-chevron w-4 h-4" />
                          </button>

                          <AnimatePresence>
                            {openFaqIdx === fqIdx && (
                              <motion.div
                                key="ans"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                style={{ overflow: "hidden" }}
                              >
                                <p className="sv-faq-answer">{item.answer}</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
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

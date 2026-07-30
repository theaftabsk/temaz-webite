"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, TrendingUp, AlertCircle, Sparkles, Check, ArrowUpRight,
} from "lucide-react";
import { caseStudiesContent, CaseStudy } from "@/data/caseStudiesContent";
import Link from "next/link";
import "./case-studies.css";

const filterCategories = [
  "All",
  "Healthcare",
  "Education",
  "Manufacturing",
  "Retail",
  "Real Estate",
  "B2B",
  "D2C",
];

export default function CaseStudiesPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [filteredProjects, setFilteredProjects] = useState<CaseStudy[]>(caseStudiesContent);

  useEffect(() => {
    if (selectedFilter === "All") {
      setFilteredProjects(caseStudiesContent);
    } else {
      setFilteredProjects(
        caseStudiesContent.filter(
          (project) => project.category.toLowerCase() === selectedFilter.toLowerCase()
        )
      );
    }
  }, [selectedFilter]);

  return (
    <main className="cs-page">

      {/* ══════════════════ HERO BANNER ══════════════════ */}
      <section className="cs-hero">
        <div className="cs-hero-orb cs-hero-orb-1" />
        <div className="cs-hero-orb cs-hero-orb-2" />

        <div className="cs-hero-inner">
          <motion.div
            className="cs-hero-eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Activity className="w-3.5 h-3.5" />
            Client Transformations
          </motion.div>

          <motion.h1
            className="cs-hero-h1"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Our Success <span>Stories</span>
          </motion.h1>

          <motion.p
            className="cs-hero-sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Real data. Verified outcomes. Discover how we partner with ambitious organizations to reconstruct marketing and scale revenue.
          </motion.p>

          <motion.div
            className="cs-hero-stats"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
          >
            <div className="cs-hero-stat">
              <div className="cs-hero-stat-dot" />
              <span>100% Verifiable Data</span>
            </div>
            <div className="cs-hero-stat-sep" />
            <div className="cs-hero-stat">
              <div className="cs-hero-stat-dot" />
              <span>Multi-Sector Portfolio</span>
            </div>
            <div className="cs-hero-stat-sep" />
            <div className="cs-hero-stat">
              <div className="cs-hero-stat-dot" />
              <span>Proven ROI Blueprints</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ BODY ══════════════════ */}
      <div className="cs-body">

        {/* Filter Categories Bar */}
        <div className="cs-filter-bar">
          {filterCategories.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`cs-filter-btn ${selectedFilter === filter ? "active" : ""}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Case Cards Grid */}
        <div className="cs-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                id={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="cs-card"
              >
                {/* Header Banner */}
                <div className="cs-card-banner">
                  <div className="cs-card-banner-glow" />
                  <div>
                    <span className="cs-card-category">{project.category}</span>
                    <h3 className="cs-card-client">{project.clientName}</h3>
                  </div>
                  <div className="cs-card-diag">
                    <span className="cs-card-diag-lbl">Diagnostic ID</span>
                    <span className="cs-card-diag-val">{project.id.toUpperCase()}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="cs-card-body">

                  {/* Impact Metrics Grid */}
                  <div className="cs-metrics-grid">
                    {project.impactMetrics.map((metric, mIdx) => (
                      <div key={mIdx}>
                        <div className="cs-metric-num">{metric.value}</div>
                        <span className="cs-metric-lbl">{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* 1. Challenge */}
                  <div className="cs-step-block">
                    <span className="cs-step-label rose">
                      <AlertCircle className="w-3.5 h-3.5" />
                      1. The Challenge
                    </span>
                    <p className="cs-step-desc">{project.problem}</p>
                  </div>

                  {/* 2. Growth Strategy */}
                  <div className="cs-step-block">
                    <span className="cs-step-label blue">
                      <TrendingUp className="w-3.5 h-3.5" />
                      2. Growth Blueprint &amp; Strategy
                    </span>
                    <p className="cs-step-desc" style={{ color: "#0F172A", fontWeight: 700 }}>
                      {project.strategy}
                    </p>
                  </div>

                  {/* 3. System Executions */}
                  <div className="cs-step-block">
                    <span className="cs-step-label dark" style={{ marginBottom: "0.6rem" }}>
                      3. Key System Executions
                    </span>
                    <div className="cs-executions-grid">
                      {project.execution.map((step, sIdx) => (
                        <div key={sIdx} className="cs-execution-item">
                          <div className="cs-execution-icon">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4. Measured Transformation Result */}
                  <div className="cs-result-box">
                    <div className="cs-result-title">
                      <Sparkles className="w-3.5 h-3.5" />
                      4. Measured Transformation Result
                    </div>
                    <p className="cs-result-text">{project.result}</p>
                  </div>

                  {/* Footer Tags & CTA */}
                  <div className="cs-card-footer">
                    <div className="cs-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="cs-tag">{tag}</span>
                      ))}
                    </div>

                    <Link href="/contact" className="cs-cta-link">
                      <span>Request Similar Strategy</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}

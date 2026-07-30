"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, Feather, Monitor, BarChart3, Share2, Cpu, ArrowRight } from "lucide-react";
import { servicesContent } from "@/data/homeContent";
import {
  headerContainer, headerChild, staggerContainer, staggerItem, cardHover, vpOnce
} from "@/lib/animations";

const iconMap: Record<string, React.ElementType> = {
  Compass, Feather, Monitor, BarChart3, Share2, Cpu,
};

const cardAccents = [
  { icon: "#3B82F6", glow: "rgba(59,130,246,0.12)" },
  { icon: "#6366F1", glow: "rgba(99,102,241,0.12)" },
  { icon: "#06B6D4", glow: "rgba(6,182,212,0.12)" },
  { icon: "#8B5CF6", glow: "rgba(139,92,246,0.12)" },
  { icon: "#10B981", glow: "rgba(16,185,129,0.12)" },
  { icon: "#F59E0B", glow: "rgba(245,158,11,0.12)" },
];

export default function ServicesTeaser() {
  return (
    <section
      id="services"
      className="section-padding"
      style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0", scrollMarginTop: "100px" }}
    >
      <div className="container">

        {/* ── Header with staggered entry ── */}
        <motion.div
          className="section-header text-center"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          <motion.span variants={headerChild} className="section-tag font-outfit">
            Our Services
          </motion.span>
          <motion.h2
            variants={headerChild}
            className="font-outfit"
            style={{ fontSize: "clamp(1.9rem,4vw,3rem)", fontWeight: 800, color: "#0B1428", letterSpacing: "-0.035em", lineHeight: 1.12, marginBottom: "1.2rem" }}
          >
            What We <span style={{ color: "#3B82F6" }}>Do</span>
          </motion.h2>
          <motion.p variants={headerChild} className="section-subtitle font-outfit">
            End-to-end digital growth services — from strategy to automation — engineered for measurable results.
          </motion.p>
        </motion.div>

        {/* ── Service Cards — staggered grid ── */}
        <motion.div
          className="services-clean-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          {servicesContent.modules.map((mod, i) => {
            const Icon = iconMap[mod.iconName] || Compass;
            const accent = cardAccents[i % cardAccents.length];
            return (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={cardHover}
                className="service-clean-card group"
              >
                {/* Icon */}
                <div
                  className="service-icon-box"
                  style={{ background: accent.glow, color: accent.icon }}
                >
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>

                {/* Body */}
                <h3 className="service-card-title font-outfit">{mod.title}</h3>
                <p className="service-card-desc font-outfit">{mod.items}</p>

                {/* Link */}
                <Link href="/services" className="service-card-link font-outfit">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                {/* Bottom accent line */}
                <div className="service-accent-bar" style={{ background: accent.icon }} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vpOnce}
          transition={{ duration: 0.55, delay: 0.2 }}
          style={{ marginTop: "3rem" }}
        >
          <Link href="/services" className="btn btn-primary font-outfit">
            Explore All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

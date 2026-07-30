"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Zap, Briefcase, Settings, Activity, BookOpen, Building2, ShoppingBag, Users, ArrowRight, Sparkles,
} from "lucide-react";
import Link from "next/link";
import { headerContainer, headerChild, staggerContainer, staggerItem, vpOnce } from "@/lib/animations";
import "./industries-teaser.css";

const categoryList = [
  { name: "Startups", icon: Zap, color: "#06B6D4", bg: "rgba(6, 182, 212, 0.12)", border: "rgba(6, 182, 212, 0.25)" },
  { name: "MSMEs", icon: Briefcase, color: "#3B82F6", bg: "rgba(59, 130, 246, 0.12)", border: "rgba(59, 130, 246, 0.25)" },
  { name: "Manufacturers", icon: Settings, color: "#8B5CF6", bg: "rgba(139, 92, 246, 0.12)", border: "rgba(139, 92, 246, 0.25)" },
  { name: "Healthcare Brands", icon: Activity, color: "#10B981", bg: "rgba(16, 185, 129, 0.12)", border: "rgba(16, 185, 129, 0.25)" },
  { name: "Educational Institutions", icon: BookOpen, color: "#F59E0B", bg: "rgba(245, 158, 11, 0.12)", border: "rgba(245, 158, 11, 0.25)" },
  { name: "Real Estate Companies", icon: Building2, color: "#6366F1", bg: "rgba(99, 102, 241, 0.12)", border: "rgba(99, 102, 241, 0.25)" },
  { name: "Retail Businesses", icon: ShoppingBag, color: "#EC4899", bg: "rgba(236, 72, 153, 0.12)", border: "rgba(236, 72, 153, 0.25)" },
  { name: "B2B Companies", icon: Users, color: "#1D4ED8", bg: "rgba(29, 78, 216, 0.12)", border: "rgba(29, 78, 216, 0.25)" },
];

export default function IndustriesTeaser() {
  return (
    <section id="industries" className="ind-teaser-sec">
      {/* Background ambient liquid glow */}
      <div className="ind-teaser-orb" />

      <div className="container ind-teaser-container">

        {/* ── Header ── */}
        <motion.div
          className="ind-teaser-header"
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          <motion.div variants={headerChild} className="ind-teaser-eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            WHO WE SERVE
          </motion.div>

          <motion.h2 variants={headerChild} className="ind-teaser-h2 font-outfit">
            We Partner With Businesses{" "}
            <span>Hungry For Growth</span>
          </motion.h2>

          <motion.p variants={headerChild} className="ind-teaser-sub font-outfit">
            Across sectors, we engineer growth systems that compound over time — turning brands into category leaders.
          </motion.p>
        </motion.div>

        {/* ── 8 Apple iOS Liquid Glass Cards Grid ── */}
        <motion.div
          className="ind-teaser-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          {categoryList.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={index}
                variants={staggerItem}
                className="ind-teaser-card group"
              >
                <div
                  className="ind-teaser-icon-box"
                  style={{ background: cat.bg, color: cat.color, border: `1px solid ${cat.border}` }}
                >
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <h3 className="ind-teaser-card-title font-outfit">{cat.name}</h3>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Footnote CTA Button ── */}
        <motion.div
          className="ind-teaser-cta-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vpOnce}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <Link href="/industries" className="ind-teaser-cta-pill font-outfit">
            <span>...TEAMZ becomes your Digital Growth Partner.</span>
            <div className="ind-teaser-cta-arrow">
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

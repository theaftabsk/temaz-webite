"use client";

import React from "react";
import Link from "next/link";
import {
  Monitor,
  Search,
  Share2,
  Globe,
  Crosshair,
  BarChart2,
  Filter,
  TrendingUp,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import { freeAuditContent } from "@/data/homeContent";

export default function AuditTeaser() {
  const analysisIcons: Record<string, any> = {
    Monitor,
    Search,
    Share2,
    Globe,
    Crosshair,
    BarChart2,
    Filter,
    TrendingUp
  };

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background-custom border-b border-black/5">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-secondary/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Left Column: Dark Navy Block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-6 sm:p-10 md:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-secondary/15 filter blur-[60px] pointer-events-none" />

            <div className="space-y-5 sm:space-y-6 relative z-10">
              <span className="text-xs uppercase tracking-widest text-secondary font-extrabold font-space flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-secondary" />
                {freeAuditContent.heading}
              </span>

              <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight">
                {freeAuditContent.title}
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-white/80 font-inter leading-relaxed italic">
                "{freeAuditContent.subheading}"
              </p>
            </div>

            {/* Solid Gold Button */}
            <div className="pt-8 sm:pt-10 relative z-10">
              <Link
                href="/audit"
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-base font-bold text-slate-950 bg-secondary rounded-full hover:bg-secondary/90 flex items-center justify-center gap-2 group transition-all duration-200 btn-glow shadow-xl"
              >
                <span>{freeAuditContent.cta}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: White Block with 8 Analysis Module Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 p-6 sm:p-10 md:p-12 rounded-3xl bg-surface-card border border-black/5 shadow-xl flex flex-col justify-between"
          >
            <div>
              <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom mb-6">
                We'll analyse your
              </h3>

              {/* 8 Analysis Cards Grid (2x4) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {freeAuditContent.analysisModules.map((mod, idx) => {
                  const IconComponent = analysisIcons[mod.iconName] || Monitor;
                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-black/[0.02] border border-black/5 flex items-center gap-3 hover:bg-black/[0.04] transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <IconComponent className="w-4 h-4 stroke-[2]" />
                      </div>
                      <span className="font-space text-sm sm:text-[15px] font-bold text-heading-custom">
                        {mod.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footnote */}
            <div className="pt-8 border-t border-black/5 mt-8">
              <p className="font-inter text-xs sm:text-sm text-body-custom/80 italic font-medium">
                {freeAuditContent.disclaimer}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

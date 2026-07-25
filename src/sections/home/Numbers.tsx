"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  X,
  Check,
  TrendingUp,
  DollarSign,
  Target,
  Rocket,
  Users
} from "lucide-react";
import { numbersContent } from "@/data/homeContent";

export default function Numbers() {
  const metricIcons = [DollarSign, Target, Rocket, Users];

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background-custom border-b border-black/5">
      {/* Background radial spotlights */}
      <div className="absolute top-1/3 right-1/3 w-[450px] h-[450px] rounded-full bg-secondary/5 filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <span className="text-xs sm:text-[13px] uppercase tracking-widest text-secondary font-extrabold font-space block">
            {numbersContent.heading}
          </span>
          <h2 className="font-space text-3xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
            We Measure What Actually <br className="hidden sm:inline" />
            <span className="text-primary font-extrabold">Grows Your Business</span>
          </h2>
        </div>

        {/* Top Vanity Ribbon (Muted / Crossed Out surface metrics) */}
        <div className="max-w-4xl mx-auto mb-10 p-5 sm:p-6 rounded-2xl bg-black/[0.02] border border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="font-space text-xs font-bold uppercase tracking-wider text-muted-custom">
              {numbersContent.leftCard.badge} Surface Metrics
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {numbersContent.leftCard.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 font-inter text-xs sm:text-sm font-semibold flex items-center gap-1.5"
              >
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="line-through">{metric}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 4 Real Growth Metric Cards (4-Column Grid) */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <span className="font-space text-xs font-extrabold uppercase tracking-widest text-secondary bg-secondary/10 border border-secondary/25 px-4 py-1.5 rounded-full inline-block">
              {numbersContent.rightCard.badge} Real Business Growth KPIs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {numbersContent.rightCard.metrics.map((metric, idx) => {
              const IconComponent = metricIcons[idx % metricIcons.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-surface-card border border-secondary/30 hover:border-secondary shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Gold Icon Badge */}
                    <div className="w-12 h-12 rounded-2xl bg-secondary text-slate-950 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <IconComponent className="w-6 h-6 stroke-[2.5]" />
                    </div>

                    <h3 className="font-space text-xl font-extrabold text-heading-custom mb-2">
                      {metric}
                    </h3>
                  </div>

                  <div className="pt-6 border-t border-black/5 flex items-center gap-2 text-xs font-bold font-space text-secondary">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Measured & Engineered</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

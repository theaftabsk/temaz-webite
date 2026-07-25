"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  EyeOff,
  ShieldAlert,
  TrendingDown,
  Coins,
  UserX,
  AlertTriangle,
  ArrowRight,
  Lightbulb,
  Sparkles
} from "lucide-react";
import { problemContent } from "@/data/homeContent";

export default function Problem() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  // Distinct SVG icon and theme color for each specific bottleneck
  const painPointDetails = [
    { icon: EyeOff, color: "text-amber-600 bg-amber-500/10 border-amber-500/20" },        // Low Visibility
    { icon: ShieldAlert, color: "text-rose-600 bg-rose-500/10 border-rose-500/20" },       // Poor Brand Trust
    { icon: TrendingDown, color: "text-indigo-600 bg-indigo-500/10 border-indigo-500/20" }, // Low Website Conversion
    { icon: Coins, color: "text-cyan-600 bg-cyan-500/10 border-cyan-500/20" },             // Expensive Advertising
    { icon: UserX, color: "text-blue-600 bg-blue-500/10 border-blue-500/20" },               // Inconsistent Leads
    { icon: AlertTriangle, color: "text-orange-600 bg-orange-500/10 border-orange-500/20" } // Slow Business Growth
  ];

  return (
    <section id="problem" className="py-14 sm:py-24 relative overflow-hidden bg-background-custom">
      {/* Background neon blob */}
      <div className="absolute top-1/3 right-0 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <span className="text-xs sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space block">
              The Reality
            </span>
            <h2 className="font-space text-2xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
              Every Business <span className="text-primary font-extrabold">Wants Growth.</span>
            </h2>
            <p className="text-base sm:text-lg text-heading-custom font-semibold leading-relaxed font-inter">
              {problemContent.intro}
            </p>
            <p className="text-body-custom/85 leading-relaxed text-sm sm:text-[16px] font-inter">
              {problemContent.description}
            </p>
            
            <div className="pt-2 sm:pt-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-secondary/10 border border-secondary/25 shadow-xs text-xs sm:text-sm text-heading-custom flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 leading-relaxed">
                <div className="flex items-center gap-2 shrink-0">
                  <Lightbulb className="w-4 h-4 text-secondary shrink-0" />
                  <span className="text-secondary font-bold font-space uppercase tracking-wider text-[11px] sm:text-xs">The Growth Rule:</span>
                </div>
                <span>Without a system, most visitors never become customers.</span>
              </div>
            </div>
          </div>

          {/* Right Pain Points Grid with Unique Colored SVG Icons */}
          <div className="lg:col-span-7">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            >
              {problemContent.painPoints.map((point, index) => {
                const detail = painPointDetails[index % painPointDetails.length];
                const IconComponent = detail.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="p-4 sm:p-6 rounded-2xl bg-surface-card border border-black/5 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md group hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200 ${detail.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-space text-sm sm:text-[15px] md:text-[16px] font-bold text-heading-custom tracking-wide">
                        {point}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Bottom Shift Solutions Highlight (Full Mobile Responsive Card) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 sm:mt-20 p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary/8 via-surface-card to-secondary/8 border border-primary/20 relative overflow-hidden shadow-md sm:shadow-xl"
        >
          {/* Neon Glow Circle */}
          <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-secondary/15 filter blur-[60px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
            <div className="space-y-2 sm:space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] sm:text-[12px] uppercase tracking-widest font-extrabold font-space">
                  The TEAMZ Antidote
                </span>
              </div>
              <p className="font-space text-base sm:text-xl md:text-2xl font-bold text-heading-custom leading-snug sm:leading-relaxed">
                {problemContent.solution}
              </p>
            </div>
            
            <a
              href="/audit"
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-slate-900 text-white font-semibold text-sm sm:text-[15px] flex items-center justify-center gap-2 shrink-0 transition-all duration-200 hover:bg-slate-800 active:scale-95 btn-glow shadow-md group"
            >
              <span>Audit Your Bottlenecks</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

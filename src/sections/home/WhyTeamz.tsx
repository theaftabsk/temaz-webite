"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, HelpCircle, ArrowRightLeft, Target } from "lucide-react";
import { whyTeamzContent } from "@/data/homeContent";

export default function WhyTeamz() {
  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background-custom border-b border-black/5">
      {/* Background spotlights */}
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] rounded-full bg-primary/5 filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space block">
            {whyTeamzContent.heading}
          </span>
          <h2 className="font-space text-3xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
            We Don't Execute Tasks. <br className="hidden sm:inline" />
            <span className="text-primary font-extrabold">We Engineer Growth.</span>
          </h2>
        </div>

        {/* Mindset Shift Layout with Center VS Badge */}
        <div className="relative max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left: Standard Agency Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 p-7 sm:p-9 rounded-3xl bg-surface-card border border-black/10 shadow-xs hover:border-black/20 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-body-custom/80 text-xs font-bold font-space uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5 text-rose-500" />
                <span>{whyTeamzContent.leftCard.badge}</span>
              </div>

              <blockquote className="font-space text-xl sm:text-2xl font-bold text-heading-custom leading-snug pt-2">
                {whyTeamzContent.leftCard.quote}
              </blockquote>
            </div>

            <div className="pt-8 text-[11px] text-muted-custom font-space uppercase tracking-widest font-extrabold">
              Standard Marketing Task Agency
            </div>
          </motion.div>

          {/* Center VS Shift Divider Badge */}
          <div className="lg:col-span-2 flex items-center justify-center my-2 lg:my-0 relative z-20">
            <div className="w-12 h-12 rounded-full bg-slate-900 text-secondary border border-secondary/40 shadow-lg flex items-center justify-center font-space font-extrabold text-xs tracking-wider">
              VS
            </div>
          </div>

          {/* Right: TEAMZ Mindset Card (Deep Navy Slate with Gold Accents) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 p-7 sm:p-9 rounded-3xl bg-slate-900 text-white border-2 border-secondary/40 shadow-2xl flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Soft Ambient Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-secondary/15 filter blur-[40px] pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold font-space uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{whyTeamzContent.rightCard.badge}</span>
              </div>

              <blockquote className="font-space text-xl sm:text-2xl font-extrabold text-white leading-snug pt-2">
                {whyTeamzContent.rightCard.quote}
              </blockquote>
            </div>

            <div className="pt-8 flex items-center justify-between gap-4 relative z-10">
              <span className="text-[11px] text-secondary font-space uppercase tracking-widest font-extrabold">
                Digital Growth Partner
              </span>
              <Target className="w-5 h-5 text-secondary shrink-0" />
            </div>
          </motion.div>

        </div>

        {/* Bottom Statement */}
        <div className="mt-12 text-center">
          <p className="font-space text-lg sm:text-xl font-bold text-heading-custom">
            {whyTeamzContent.footer}
          </p>
        </div>

      </div>
    </section>
  );
}

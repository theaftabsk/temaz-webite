"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Store, Factory, Stethoscope, GraduationCap, Building2, ShoppingBag, Briefcase, ChevronRight, XCircle, CheckCircle, ArrowRight, Activity, Zap, Check } from "lucide-react";
import { industriesContent, IndustryDetail } from "@/data/industriesContent";
import Link from "next/link";

const iconMap: Record<string, React.ComponentType<any>> = {
  Rocket: Rocket,
  Store: Store,
  Factory: Factory,
  Stethoscope: Stethoscope,
  GraduationCap: GraduationCap,
  Building2: Building2,
  ShoppingBag: ShoppingBag,
  Briefcase: Briefcase,
};

export default function IndustriesPage() {
  const [activeTab, setActiveTab] = useState(0);
  const activeIndustry = industriesContent[activeTab];
  const ActiveIcon = iconMap[activeIndustry.icon] || Briefcase;

  return (
    <main className="relative bg-background-custom text-body-custom pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden min-h-screen">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-primary/5 filter blur-[120px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full bg-secondary/5 filter blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-secondary font-extrabold font-space flex items-center justify-center gap-1.5">
            <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" />
            NICHE SOLUTIONS DIRECTORY
          </span>
          <h1 className="font-space text-2xl sm:text-5xl md:text-6xl font-extrabold text-heading-custom leading-tight">
            Vertical Growth <span className="text-primary">Frameworks</span>
          </h1>
          <p className="text-xs sm:text-lg text-body-custom/80 leading-relaxed font-inter font-medium px-2 sm:px-0">
            We don't believe in one-size-fits-all marketing. Our team designs architectures aligned with your specific business parameters.
          </p>
        </div>

        {/* Sidebar menu grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          
          {/* Left vertical listing (Horizontal Scroll Pills on Mobile, Vertical List on Desktop) */}
          <div className="lg:col-span-4 space-y-2 sm:space-y-3">
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-custom font-extrabold font-space px-1 sm:px-4 mb-2 sm:mb-4">
              Select Vertical Domain
            </p>
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none max-w-full">
              {industriesContent.map((ind, idx) => {
                const Icon = iconMap[ind.icon] || Briefcase;
                const isSelected = activeTab === idx;

                return (
                  <button
                    key={ind.slug}
                    onClick={() => setActiveTab(idx)}
                    className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl text-left font-space flex items-center justify-between shrink-0 lg:shrink whitespace-nowrap lg:whitespace-normal transition-all duration-300 w-auto lg:w-full focus:outline-none ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-lg border border-slate-800"
                        : "bg-surface-card border border-black/5 text-heading-custom hover:bg-black/[0.03]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-4">
                      <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? "bg-white/10 text-secondary" : "bg-black/5 text-heading-custom"
                      }`}>
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="font-space font-bold text-xs sm:text-[15px]">
                        {ind.title}
                      </span>
                    </div>
                    <ChevronRight className={`hidden lg:block w-4 h-4 shrink-0 transition-transform ${isSelected ? "translate-x-1 text-secondary" : "text-muted-custom"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right vertical detailed content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="p-5 sm:p-10 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 shadow-xl space-y-6 sm:space-y-8"
              >
                {/* Header info */}
                <div className="border-b border-black/5 pb-5 sm:pb-8 space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary shrink-0">
                      <ActiveIcon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                    </div>
                    <span className="font-space text-[11px] sm:text-xs font-bold text-secondary uppercase tracking-widest">
                      Vertical Overview
                    </span>
                  </div>
                  <h2 className="font-space text-xl sm:text-3xl font-extrabold text-heading-custom tracking-tight leading-snug">
                    {activeIndustry.title}
                  </h2>
                  <p className="text-xs sm:text-base text-body-custom leading-relaxed font-inter font-medium">
                    {activeIndustry.targetAudience}
                  </p>
                </div>

                {/* Vertical problems vs TEAMZ solutions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-4">
                  {/* Pain Points */}
                  <div className="space-y-3 sm:space-y-4">
                    <h4 className="font-space text-xs sm:text-[14px] uppercase tracking-wider text-rose-600 font-extrabold">
                      Common Industry Bottlenecks
                    </h4>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {activeIndustry.painPoints.map((pain, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm">
                          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600 shrink-0 mt-0.5">
                            <XCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                          </div>
                          <span className="font-inter text-body-custom/90 leading-relaxed font-medium">
                            {pain}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div className="space-y-3 sm:space-y-4">
                    <h4 className="font-space text-xs sm:text-[14px] uppercase tracking-wider text-secondary font-extrabold">
                      TEAMZ Engineered Solutions
                    </h4>
                    <ul className="space-y-2.5 sm:space-y-3">
                      {activeIndustry.teamzSolutions.map((sol, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm">
                          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span className="font-inter text-heading-custom leading-relaxed font-semibold">
                            {sol}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footnote Metrics */}
                <div className="pt-4 sm:pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/[0.02] border border-black/5 flex items-center gap-3 w-full sm:w-auto">
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-secondary shrink-0" />
                    <span className="font-space text-xs font-bold text-heading-custom">
                      {activeIndustry.metricsSummary}
                    </span>
                  </div>

                  <Link
                    href="/contact"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-slate-900 text-white font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors btn-glow shadow-md"
                  >
                    <span>Request Domain Blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </main>
  );
}

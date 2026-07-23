"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Activity, ShieldCheck, TrendingUp, Filter, AlertCircle, ArrowUpRight, CheckSquare, Sparkles, Check } from "lucide-react";
import { caseStudiesContent, CaseStudy } from "@/data/caseStudiesContent";
import Link from "next/link";

const filterCategories = [
  "All",
  "Healthcare",
  "Education",
  "Manufacturing",
  "Retail",
  "Real Estate",
  "B2B",
  "D2C"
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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 14 }
    }
  };

  return (
    <main className="relative bg-background-custom text-body-custom pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden min-h-screen">
      {/* Background radial spotlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-primary/5 filter blur-[120px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full bg-secondary/5 filter blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-3 sm:space-y-4"
        >
          <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space flex items-center justify-center gap-1.5">
            <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" />
            CLIENT TRANSFORMATIONS
          </span>
          <h1 className="font-space text-2xl sm:text-5xl md:text-6xl font-extrabold text-heading-custom leading-tight">
            Our Success <span className="text-primary">Stories</span>
          </h1>
          <p className="text-xs sm:text-lg text-body-custom/80 leading-relaxed font-inter font-medium px-2 sm:px-0">
            Real data. Clear outcomes. Discover how we partner with ambitious organizations to reconstruct their marketing and scale revenue.
          </p>
        </motion.div>

        {/* Dynamic Filter Bar (Horizontal Scroll Pills on Mobile) */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 sm:pb-0 mb-8 sm:mb-12 max-w-4xl mx-auto scrollbar-none px-1">
          <div className="p-1 sm:p-1.5 rounded-full bg-surface-card border border-black/10 flex gap-1 items-center shrink-0 shadow-xs">
            {filterCategories.map((filter) => (
              <motion.button
                key={filter}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-space text-xs md:text-sm font-bold whitespace-nowrap transition-all duration-200 focus:outline-none ${
                  selectedFilter === filter
                    ? "bg-slate-900 text-white shadow-md"
                    : "text-body-custom/80 hover:text-heading-custom hover:bg-black/[0.04]"
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Case Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 sm:space-y-12 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                id={project.id}
                layout
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-5 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/10 shadow-xl relative overflow-hidden group hover:border-primary/30 duration-300"
              >
                {/* Visual Glow Line */}
                <div className="absolute top-0 inset-x-0 h-1 sm:h-1.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-t-3xl" />
                
                {/* Card Meta Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-black/5 pb-5 sm:pb-6 mb-6 sm:mb-8">
                  <div>
                    <span className="text-[11px] sm:text-xs uppercase tracking-widest font-extrabold text-secondary font-space px-2.5 sm:px-3 py-1 rounded-full bg-secondary/10 border border-secondary/25 inline-block">
                      {project.category}
                    </span>
                    <h3 className="font-space text-xl sm:text-3xl font-extrabold text-heading-custom mt-2 sm:mt-3 leading-snug">
                      {project.clientName}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="block text-[10px] uppercase font-extrabold text-muted-custom font-space">
                      Diagnostic ID
                    </span>
                    <span className="text-xs font-bold text-heading-custom font-space">
                      {project.id.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Impact Metrics Block */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-secondary/10 border border-secondary/25 mb-6 sm:mb-8">
                  {project.impactMetrics.map((metric, mIdx) => (
                    <div key={mIdx} className="text-center sm:text-left">
                      <span className="block font-space text-2xl sm:text-5xl font-extrabold text-heading-custom leading-none">
                        {metric.value}
                      </span>
                      <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider font-extrabold text-secondary font-space mt-1.5 sm:mt-2">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Problem -> Strategy -> Execution -> Result Workflow Flow */}
                <div className="space-y-5 sm:space-y-6">
                  {/* Problem */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <h4 className="font-space text-[11px] sm:text-xs font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>1. The Challenge</span>
                    </h4>
                    <p className="text-xs sm:text-base text-body-custom/90 leading-relaxed font-inter font-medium">
                      {project.problem}
                    </p>
                  </div>

                  {/* Strategy */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <h4 className="font-space text-[11px] sm:text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-primary" />
                      <span>2. Growth Blueprint & Strategy</span>
                    </h4>
                    <p className="text-xs sm:text-base text-heading-custom leading-relaxed font-inter font-semibold">
                      {project.strategy}
                    </p>
                  </div>

                  {/* Execution List */}
                  <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
                    <h4 className="font-space text-[11px] sm:text-xs font-bold text-heading-custom uppercase tracking-wider">
                      3. Key System Executions
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {project.execution.map((step, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 sm:gap-2.5 p-2.5 sm:p-3 rounded-xl bg-black/[0.02] border border-black/5">
                          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary shrink-0 mt-0.5 stroke-[3]" />
                          <span className="font-inter text-xs sm:text-sm font-medium text-body-custom">
                            {step}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Result */}
                  <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-900 text-white space-y-1.5 sm:space-y-2 mt-4 sm:mt-6">
                    <h4 className="font-space text-[11px] sm:text-xs font-extrabold text-secondary uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-secondary" />
                      <span>4. Measured Transformation Result</span>
                    </h4>
                    <p className="text-xs sm:text-base text-white/90 leading-relaxed font-inter font-medium">
                      {project.result}
                    </p>
                  </div>
                </div>

                {/* Footer Tag Chips */}
                <div className="pt-5 sm:pt-6 border-t border-black/5 mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] sm:text-[11px] font-space font-extrabold uppercase tracking-wider text-heading-custom bg-black/5 border border-black/10 px-2.5 sm:px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-xs font-bold font-space uppercase text-primary hover:text-primary/80 transition-colors"
                  >
                    <span>Request Similar Case Strategy</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </main>
  );
}

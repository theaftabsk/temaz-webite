"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { caseTeaserContent } from "@/data/homeContent";
import { caseStudiesContent } from "@/data/caseStudiesContent";

export default function CaseTeaser() {
  const featuredCases = caseStudiesContent.slice(0, 2);

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background-custom border-b border-black/5">
      {/* Background glow spot */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-secondary/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 space-y-4">
          <span className="text-xs sm:text-[13px] uppercase tracking-widest text-secondary font-extrabold font-space block">
            {caseTeaserContent.heading}
          </span>
          <h2 className="font-space text-3xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
            Every Business Has A Story. <br className="hidden sm:inline" />
            <span className="text-primary font-extrabold">We Help Rewrite It.</span>
          </h2>
        </div>

        {/* 3 Transformation Arrow Bullets */}
        <div className="max-w-3xl mx-auto mb-14 space-y-4">
          {caseTeaserContent.bullets.map((bullet, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-4 sm:p-5 rounded-2xl bg-surface-card border border-black/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs hover:border-secondary/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary shrink-0" />
                <span className="font-inter text-sm sm:text-base italic text-body-custom/80">
                  {bullet.from}
                </span>
              </div>

              <div className="flex items-center gap-2 sm:self-auto text-secondary font-space font-extrabold text-sm sm:text-base">
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span className="text-heading-custom">{bullet.to}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner Showcase Notice */}
        <div className="p-6 sm:p-8 rounded-2xl bg-secondary/10 border border-secondary/25 text-center max-w-4xl mx-auto mb-12">
          <p className="font-inter text-sm sm:text-base italic font-semibold text-heading-custom">
            "{caseTeaserContent.footerNote}"
          </p>
        </div>

        {/* Case Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {featuredCases.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-7 sm:p-8 rounded-3xl bg-surface-card border border-black/5 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold font-space uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {project.clientName}
                  </span>
                  <span className="text-xs text-muted-custom font-inter font-semibold">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom group-hover:text-primary transition-colors leading-snug">
                  {project.summary}
                </h3>
              </div>

              <div className="mt-8 pt-6 border-t border-black/5 flex items-center justify-between">
                <div>
                  <span className="block text-[11px] font-space uppercase tracking-widest text-muted-custom">
                    Primary Metric
                  </span>
                  <span className="font-space text-lg font-extrabold text-secondary">
                    {project.impactMetrics?.[0]?.value} {project.impactMetrics?.[0]?.label}
                  </span>
                </div>

                <Link
                  href="/case-studies"
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-slate-800 transition-colors btn-glow"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all duration-200 btn-glow shadow-md"
          >
            <span>Explore All Success Stories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}

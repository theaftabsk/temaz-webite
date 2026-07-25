"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Target,
  Eye,
  Compass,
  Search,
  Wrench,
  Repeat,
  TrendingUp,
  ArrowRight,
  Zap,
  Users,
  Award
} from "lucide-react";
import Link from "next/link";
import { aboutContent } from "@/data/aboutContent";
import { frameworkContent } from "@/data/homeContent";

export default function AboutPage() {
  const stepIcons = [Search, Wrench, Target, Repeat, TrendingUp];

  return (
    <main className="relative bg-background-custom text-body-custom pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden min-h-screen">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-primary/5 filter blur-[120px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-secondary/5 filter blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Page Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-20 space-y-3 sm:space-y-4"
        >
          <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space flex items-center justify-center gap-1.5">
            <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" />
            OUR DNA & PHILOSOPHY
          </span>
          <h1 className="font-space text-2xl sm:text-5xl md:text-6xl font-extrabold text-heading-custom leading-tight">
            We Don't Execute Tasks. <br className="hidden sm:inline" />
            <span className="text-primary font-extrabold">We Engineer Growth.</span>
          </h1>
          <p className="text-sm sm:text-lg text-body-custom/80 leading-relaxed font-inter font-medium px-2 sm:px-0">
            Discover the philosophy, mission, and operational standards that set TEAMZ apart from traditional marketing agencies.
          </p>
        </motion.div>

        {/* Mission & Vision Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 mb-12 sm:mb-20 items-stretch">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 shadow-xs hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-5 sm:mb-6 shadow-xs">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
              </div>
              <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom mb-3 sm:mb-4">
                {aboutContent.mission.title}
              </h3>
              <p className="text-xs sm:text-base text-body-custom/85 leading-relaxed font-inter font-medium">
                {aboutContent.mission.description}
              </p>
            </div>
            
            <div className="pt-6 sm:pt-8 flex items-center gap-2 text-[11px] sm:text-xs font-bold font-space text-primary uppercase tracking-wider">
              <span>Goal-Driven Execution</span>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 shadow-xs hover:shadow-lg hover:border-secondary/40 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary mb-5 sm:mb-6 shadow-xs">
                <Eye className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
              </div>
              <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom mb-3 sm:mb-4">
                {aboutContent.vision.title}
              </h3>
              <p className="text-xs sm:text-base text-body-custom/85 leading-relaxed font-inter font-medium">
                {aboutContent.vision.description}
              </p>
            </div>

            <div className="pt-6 sm:pt-8 flex items-center gap-2 text-[11px] sm:text-xs font-bold font-space text-secondary uppercase tracking-wider">
              <span>Global Transformation Engine</span>
            </div>
          </motion.div>
        </div>

        {/* Why TEAMZ Storytelling Banner (Dark Navy Block) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl bg-slate-900 text-white border border-slate-800 mb-12 sm:mb-20 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-secondary/15 filter blur-[50px] sm:blur-[60px] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 relative z-10">
            <span className="text-[11px] sm:text-xs uppercase tracking-widest text-secondary font-extrabold font-space block">
              OPERATIONAL IDEOLOGY
            </span>
            <h2 className="font-space text-xl sm:text-3xl md:text-4xl font-extrabold text-white">
              {aboutContent.whyTeamz.title}
            </h2>
            <p className="text-xs sm:text-base text-white/80 leading-relaxed font-inter">
              {aboutContent.whyTeamz.intro}
            </p>
            <blockquote className="text-sm sm:text-xl text-white font-space font-extrabold leading-relaxed border-l-2 sm:border-l-4 border-secondary pl-3 sm:pl-6 italic">
              "{aboutContent.whyTeamz.focus}"
            </blockquote>
          </div>
        </motion.div>

        {/* Our 5-Step Growth Framework Preview */}
        <div className="mb-12 sm:mb-20 space-y-8 sm:space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3">
            <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space block">
              OUR SYSTEMATIC APPROACH
            </span>
            <h2 className="font-space text-2xl sm:text-4xl font-extrabold text-heading-custom">
              {frameworkContent.subheading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {frameworkContent.steps.map((step, index) => {
              const IconComponent = stepIcons[index % stepIcons.length];
              return (
                <div
                  key={index}
                  className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-black/5 hover:border-primary/30 transition-all text-center flex flex-col justify-between group shadow-xs"
                >
                  <div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-900 text-white flex items-center justify-center mb-3 sm:mb-4 mx-auto shadow-sm group-hover:scale-105 transition-transform">
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                    </div>
                    <h3 className="font-space text-base sm:text-lg font-bold text-heading-custom mb-1.5 sm:mb-2">
                      {step.title}
                    </h3>
                    <p className="font-inter text-xs text-body-custom/80 leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-4 sm:mt-6 font-space text-xs font-extrabold text-secondary tracking-widest">
                    {step.number}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mb-12 sm:mb-20 space-y-8 sm:space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2 sm:space-y-3">
            <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-secondary font-extrabold font-space block">
              CORE PRINCIPLES
            </span>
            <h2 className="font-space text-2xl sm:text-4xl font-extrabold text-heading-custom">
              Values That Drive Our <span className="text-primary font-extrabold">Execution</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {aboutContent.coreValues.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 hover:border-secondary/35 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="font-space text-xs font-extrabold text-secondary mb-2 sm:mb-3 block tracking-widest">
                    0{idx + 1}
                  </span>
                  <h3 className="font-space text-base sm:text-lg font-bold text-heading-custom mb-2">
                    {val.title}
                  </h3>
                  <p className="font-inter text-xs sm:text-sm text-body-custom/80 leading-relaxed font-medium">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Simple & Professional CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-12 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/10 text-center max-w-4xl mx-auto shadow-sm space-y-6"
        >
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-primary font-bold font-sans block">
              START YOUR TRANSFORMATION
            </span>

            <h3 className="font-sans text-2xl sm:text-4xl font-bold text-heading-custom leading-tight">
              Ready to Engineer Your <span className="text-primary font-extrabold">Business Growth?</span>
            </h3>

            <p className="font-sans text-sm sm:text-base text-body-custom/85 max-w-2xl mx-auto font-medium leading-relaxed">
              Partner with TEAMZ to replace uncoordinated marketing with a high-converting digital growth system.
            </p>
          </div>

          <div className="pt-2 flex flex-col items-center gap-3">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all duration-200 shadow-md group active:scale-95"
            >
              <span>Book Strategy Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <span className="text-xs text-muted-custom font-medium">
              Free 30-Minute Consultation • No Obligation
            </span>
          </div>
        </motion.div>

      </div>
    </main>
  );
}

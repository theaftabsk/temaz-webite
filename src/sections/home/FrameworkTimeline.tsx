"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, Wrench, Target, Repeat, TrendingUp } from "lucide-react";
import { frameworkContent } from "@/data/homeContent";

export default function FrameworkTimeline() {
  const stepIcons = [Search, Wrench, Target, Repeat, TrendingUp];

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background-custom border-b border-black/5">
      {/* Spotlight glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space block">
            {frameworkContent.heading}
          </span>
          <h2 className="font-space text-3xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
            Our Growth <span className="text-primary">Framework</span>
          </h2>
        </div>

        {/* 5 Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 items-stretch">
          {frameworkContent.steps.map((step, index) => {
            const IconComponent = stepIcons[index % stepIcons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-6 sm:p-7 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Circular Dark Navy Icon Badge */}
                  <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center mb-6 mx-auto group-hover:scale-105 transition-transform duration-300 shadow-md">
                    <IconComponent className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <h3 className="font-space text-xl font-bold text-heading-custom text-center mb-3">
                    {step.title}
                  </h3>

                  <p className="font-inter text-xs sm:text-sm text-body-custom/80 text-center leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                {/* Step Number at bottom */}
                <div className="mt-8 text-center">
                  <span className="font-space text-sm font-extrabold text-secondary tracking-widest">
                    {step.number}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

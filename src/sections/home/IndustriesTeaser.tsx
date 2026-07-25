"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Briefcase,
  Settings,
  Activity,
  BookOpen,
  Building2,
  ShoppingBag,
  Users
} from "lucide-react";
import { industriesContent } from "@/data/homeContent";

export default function IndustriesTeaser() {
  const categoryIcons: Record<string, any> = {
    Zap,
    Briefcase,
    Settings,
    Activity,
    BookOpen,
    Building2,
    ShoppingBag,
    Users
  };

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background-custom border-b border-black/5">
      {/* Background spotlights */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary/5 filter blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs sm:text-[13px] uppercase tracking-widest text-secondary font-extrabold font-space block">
            {industriesContent.heading}
          </span>
          <h2 className="font-space text-3xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
            We Partner With Businesses <span className="text-primary font-extrabold">That Are Hungry For Growth</span>
          </h2>
        </div>

        {/* 8 Industry Categories Grid (4x2 on Desktop, 2x4 on Mobile) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {industriesContent.categories.map((cat, index) => {
            const IconComponent = categoryIcons[cat.iconName] || Zap;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 hover:border-secondary/35 shadow-xs hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center justify-center group"
              >
                {/* Gold Circle Icon Ring */}
                <div className="w-14 h-14 rounded-full bg-secondary/10 border border-secondary/30 text-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xs">
                  <IconComponent className="w-6 h-6 stroke-[2]" />
                </div>

                <h3 className="font-space text-base sm:text-lg font-bold text-heading-custom">
                  {cat.name}
                </h3>
              </motion.div>
            );
          })}
        </div>

        {/* Footnote statement */}
        <div className="mt-12 text-center">
          <p className="font-inter text-sm sm:text-base text-body-custom/80 font-medium italic">
            {industriesContent.footnote}
          </p>
        </div>

      </div>
    </section>
  );
}

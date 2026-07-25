"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Feather,
  Monitor,
  BarChart3,
  Share2,
  Cpu,
  ArrowRight
} from "lucide-react";
import { servicesContent } from "@/data/homeContent";
import Link from "next/link";

export default function ServicesTeaser() {
  const serviceIcons: Record<string, any> = {
    Compass,
    Feather,
    Monitor,
    BarChart3,
    Share2,
    Cpu
  };

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-background-custom border-b border-black/5">
      {/* Background spotlight */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] rounded-full bg-primary/5 filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space block">
            {servicesContent.heading}
          </span>
          <h2 className="font-space text-3xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
            What We <span className="text-primary">Do</span>
          </h2>
        </div>

        {/* 6 Service Modules Grid (3x2 on Desktop, 1x6 on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {servicesContent.modules.map((mod, index) => {
            const IconComponent = serviceIcons[mod.iconName] || Compass;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-7 sm:p-8 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Dark Navy Circular Icon Badge */}
                  <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-md">
                    <IconComponent className="w-5 h-5 stroke-[2]" />
                  </div>

                  <h3 className="font-space text-xl font-bold text-heading-custom mb-3">
                    {mod.title}
                  </h3>

                  <p className="font-inter text-xs sm:text-sm text-body-custom/80 leading-relaxed font-medium">
                    {mod.items}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between text-xs font-bold font-space uppercase tracking-wider text-primary group-hover:text-primary/80 transition-colors">
                  <span>Explore Capabilities</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Explore All CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/95 transition-all duration-200 btn-glow shadow-md"
          >
            <span>Explore All Growth Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ChevronRight, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { heroContent } from "@/data/homeContent";
import "./hero.css";

export default function Hero() {
  return (
    <section className="teamz-hero-container">
      {/* Dynamic scrolling content grid background */}
      <div className="teamz-hero-grid" />
      
      {/* Background glow blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/20 filter blur-[150px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/15 filter blur-[120px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-badge-container"
        >
          <Sparkles className="w-4 h-4 text-secondary animate-bounce" />
          <span className="text-[13px] md:text-[14px] font-semibold text-white tracking-wide uppercase font-inter">
            {heroContent.badge}
          </span>
        </motion.div>

        {/* Headlines */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-4 max-w-5xl mx-auto"
        >
          <h1 className="font-space text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
            We Don't Build Campaigns. <br />
            <span className="hero-headline-gradient">We Build Businesses.</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-subtext"
        >
          {heroContent.subheading}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/contact" className="hero-btn-primary btn-glow">
            <span>{heroContent.primaryCTA}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link href="#problem" className="hero-btn-secondary">
            <span>{heroContent.secondaryCTA}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Micro positioning claim banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.95 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="mt-12 sm:mt-16 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/90 border border-slate-700/60 shadow-xl"
        >
          <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-100 font-sans">
            A digital growth engine — <span className="text-amber-400">not a to-do list of marketing tasks</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}

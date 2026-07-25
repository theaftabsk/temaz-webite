"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { X, Check, Sparkles, TrendingUp, AlertTriangle } from "lucide-react";
import { beforeAfterContent } from "@/data/homeContent";
import "./before-after.css";

export default function BeforeAfter() {
  const [activeTab, setActiveTab] = useState<"side-by-side" | "before" | "after">("side-by-side");

  const listContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const listItemVariants: Variants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 120, damping: 14 }
    }
  };

  return (
    <section className="before-after-section">
      {/* Background radial spotlights */}
      <div className="absolute top-1/4 left-1/4 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] rounded-full bg-danger/5 filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] rounded-full bg-primary/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4"
        >
          <span className="text-xs sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space block">
            {beforeAfterContent.heading}
          </span>
          <h2 className="font-space text-2xl sm:text-4xl md:text-5xl font-extrabold text-heading-custom leading-tight">
            We Don't Sell Marketing. <br className="hidden sm:inline" />
            <span className="text-primary font-extrabold">We Create Business Transformation.</span>
          </h2>
        </motion.div>

        {/* Tab Controls for Responsive Views */}
        <div className="before-after-tab-wrapper">
          <div className="before-after-tab-container">
            {[
              { id: "side-by-side", label: "Comparison" },
              { id: "before", label: "Before TEAMZ" },
              { id: "after", label: "After TEAMZ" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`before-after-tab-btn ${activeTab === tab.id ? "active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* Before TEAMZ Panel */}
          <AnimatePresence mode="wait">
            {(activeTab === "side-by-side" || activeTab === "before") && (
              <motion.div
                key="before-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.35 }}
                className={`before-card-panel ${
                  activeTab === "before" ? "col-span-1 lg:col-span-2 max-w-3xl mx-auto w-full" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
                  <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom flex items-center gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0" />
                    <span>{beforeAfterContent.before.title}</span>
                  </h3>
                  <span className="text-[10px] sm:text-xs font-bold font-space uppercase tracking-wider text-rose-600 bg-rose-500/10 border border-rose-500/20 px-2.5 sm:px-3 py-1 rounded-full shrink-0">
                    Legacy Pain
                  </span>
                </div>
                
                <motion.ul
                  variants={listContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-2 sm:space-y-3"
                >
                  {beforeAfterContent.before.items.map((item, idx) => (
                    <motion.li
                      key={idx}
                      variants={listItemVariants}
                      whileHover={{ x: 6, transition: { duration: 0.2 } }}
                      className="shift-item-row cursor-default"
                    >
                      <div className="w-6 h-6 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600 shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                        <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                      </div>
                      <span className="font-inter text-body-custom/90 text-sm sm:text-[16px] leading-relaxed font-medium">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* After TEAMZ Panel */}
          <AnimatePresence mode="wait">
            {(activeTab === "side-by-side" || activeTab === "after") && (
              <motion.div
                key="after-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`after-card-panel ${
                  activeTab === "after" ? "col-span-1 lg:col-span-2 max-w-3xl mx-auto w-full" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
                  <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom flex items-center gap-2.5">
                    <TrendingUp className="w-5 h-5 text-secondary shrink-0" />
                    <span>{beforeAfterContent.after.title}</span>
                  </h3>
                  <span className="text-[10px] sm:text-xs font-extrabold font-space uppercase tracking-wider text-secondary bg-secondary/10 border border-secondary/25 px-2.5 sm:px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>Transformed</span>
                  </span>
                </div>

                <motion.ul
                  variants={listContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-2 sm:space-y-3"
                >
                  {beforeAfterContent.after.items.map((item, idx) => (
                    <motion.li
                      key={idx}
                      variants={listItemVariants}
                      whileHover={{ x: 6, transition: { duration: 0.2 } }}
                      className="shift-item-row cursor-default"
                    >
                      <div className="w-6 h-6 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
                      </div>
                      <span className="font-inter text-heading-custom font-bold text-sm sm:text-[16px] leading-relaxed">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Layers, Laptop, LineChart, Video, Cpu, BarChart3, ChevronRight, Check, HelpCircle, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { servicesContent, ServiceDetail } from "@/data/servicesContent";

const iconMap: Record<string, React.ComponentType<any>> = {
  TrendingUp: TrendingUp,
  Layers: Layers,
  Laptop: Laptop,
  LineChart: LineChart,
  Video: Video,
  Cpu: Cpu,
  BarChart3: BarChart3,
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState(0);
  const activeService = servicesContent[activeTab];
  const ActiveIcon = iconMap[activeService.icon] || Cpu;

  // Track accordion state for the service FAQs
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  return (
    <main className="relative bg-background-custom text-body-custom pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden min-h-screen">
      {/* Background radial spotlight */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-primary/5 filter blur-[120px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full bg-secondary/5 filter blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space flex items-center justify-center gap-1.5">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" />
            CAPABILITIES HUB
          </span>
          <h1 className="font-space text-2xl sm:text-5xl md:text-6xl font-extrabold text-heading-custom leading-tight">
            Our Core <span className="text-primary">Competencies</span>
          </h1>
          <p className="text-xs sm:text-lg text-body-custom/80 leading-relaxed font-inter font-medium px-2 sm:px-0">
            Instead of offering disconnected inputs, we engineer end-to-end business growth systems. Select a capability below to view its complete operational blueprint.
          </p>
        </div>

        {/* Desktop Side-by-Side Dashboard / Mobile Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          
          {/* Left Service Menu Sidebar (Horizontal Scroll Pills on Mobile, Vertical List on Desktop) */}
          <div className="lg:col-span-4 space-y-2 sm:space-y-3">
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-muted-custom font-extrabold font-space px-1 sm:px-4 mb-2 sm:mb-4">
              Select Service Block
            </p>
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none max-w-full">
              {servicesContent.map((service, idx) => {
                const IconComp = iconMap[service.icon] || Cpu;
                const isSelected = activeTab === idx;
                return (
                  <button
                    key={service.slug}
                    onClick={() => {
                      setActiveTab(idx);
                      setOpenFaqIdx(null);
                    }}
                    className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl text-left font-space flex items-center justify-between shrink-0 lg:shrink whitespace-nowrap lg:whitespace-normal transition-all duration-200 ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-lg border border-slate-800"
                        : "bg-surface-card border border-black/5 text-heading-custom hover:bg-black/[0.03]"
                    }`}
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? "bg-white/10 text-secondary" : "bg-black/5 text-heading-custom"
                      }`}>
                        <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="font-bold text-xs sm:text-sm">{service.title}</span>
                    </div>
                    <ChevronRight className={`hidden lg:block w-4 h-4 transition-transform ${isSelected ? "translate-x-1 text-secondary" : "text-muted-custom"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Service Detailed Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="p-5 sm:p-10 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/5 shadow-xl space-y-5 sm:space-y-8"
              >
                {/* Header Block */}
                <div className="border-b border-black/5 pb-5 sm:pb-8 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                        <ActiveIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="font-space text-[11px] sm:text-xs font-bold text-primary uppercase tracking-widest">
                        {activeService.title}
                      </span>
                    </div>
                    <h2 className="font-space text-lg sm:text-3xl font-bold text-heading-custom tracking-tight leading-snug">
                      {activeService.tagline}
                    </h2>
                  </div>
                </div>

                {/* Overview Paragraph */}
                <div className="space-y-2 sm:space-y-3">
                  <h4 className="font-space text-[11px] sm:text-[14px] uppercase tracking-wider text-secondary font-bold">
                    Overview
                  </h4>
                  <p className="text-xs sm:text-base text-body-custom leading-relaxed font-inter font-medium">
                    {activeService.overview}
                  </p>
                </div>

                {/* Benefits vs Features Column grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-4 border-t border-black/5">
                  {/* Benefits */}
                  <div className="space-y-2.5 sm:space-y-4">
                    <h4 className="font-space text-[11px] sm:text-[14px] uppercase tracking-wider text-secondary font-bold">
                      Core Benefits
                    </h4>
                    <ul className="space-y-2 sm:space-y-3">
                      {activeService.benefits.map((ben, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm">
                          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0 mt-0.5">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className="font-inter text-heading-custom leading-relaxed font-medium">
                            {ben}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Features */}
                  <div className="space-y-2.5 sm:space-y-4">
                    <h4 className="font-space text-[11px] sm:text-[14px] uppercase tracking-wider text-primary font-bold">
                      Technical Capabilities
                    </h4>
                    <ul className="space-y-2 sm:space-y-3">
                      {activeService.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm">
                          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                            <ShieldCheck className="w-3 h-3 stroke-[2.5]" />
                          </div>
                          <span className="font-inter text-heading-custom leading-relaxed font-medium">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Deliverables */}
                <div className="pt-4 sm:pt-6 border-t border-black/5 space-y-3 sm:space-y-4">
                  <h4 className="font-space text-[11px] sm:text-[14px] uppercase tracking-wider text-heading-custom font-bold">
                    Key Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    {activeService.deliverables.map((deliv, dIdx) => (
                      <div key={dIdx} className="p-2.5 sm:p-3.5 rounded-xl bg-black/[0.02] border border-black/5 font-inter text-xs sm:text-sm font-semibold text-heading-custom">
                        {deliv}
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs Accordion */}
                <div className="pt-4 sm:pt-6 border-t border-black/5 space-y-3 sm:space-y-4">
                  <h4 className="font-space text-[11px] sm:text-[14px] uppercase tracking-wider text-heading-custom font-bold flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>Frequently Asked Questions</span>
                  </h4>
                  <div className="space-y-2 sm:space-y-3">
                    {activeService.faq.map((item, fqIdx) => (
                      <div key={fqIdx} className="rounded-xl sm:rounded-2xl border border-black/5 bg-black/[0.01] overflow-hidden">
                        <button
                          onClick={() => setOpenFaqIdx(openFaqIdx === fqIdx ? null : fqIdx)}
                          className="w-full p-3 sm:p-4 text-left font-space text-xs sm:text-sm font-bold text-heading-custom flex items-center justify-between gap-2"
                        >
                          <span>{item.question}</span>
                          <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${openFaqIdx === fqIdx ? "rotate-90 text-primary" : "text-muted-custom"}`} />
                        </button>
                        {openFaqIdx === fqIdx && (
                          <div className="px-3 sm:px-4 pb-3 sm:pb-4 font-inter text-xs sm:text-sm text-body-custom/85 leading-relaxed font-medium">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </main>
  );
}

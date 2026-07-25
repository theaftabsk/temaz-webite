"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Flame, Zap } from "lucide-react";
import { finalCTAContent } from "@/data/homeContent";

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-background-custom border-t border-black/5">
      {/* Background glow structures */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        
        {/* Status card */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold uppercase tracking-wider text-secondary font-space mb-8">
          <Flame className="w-3.5 h-3.5 text-secondary animate-pulse" />
          <span>Strategy Session Reservation</span>
        </div>

        <h2 className="font-space text-4xl sm:text-5xl md:text-6xl font-extrabold text-heading-custom leading-tight mb-6">
          Ready to Scale Your <span className="text-primary">Business?</span>
        </h2>
        
        <p className="text-base sm:text-lg md:text-xl text-slate-950 font-bold leading-relaxed max-w-3xl mx-auto mb-10 font-inter">
          {finalCTAContent.description}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 text-[16px] font-semibold text-white bg-primary rounded-full hover:bg-primary/95 flex items-center justify-center gap-2 group transition-all duration-200 btn-glow"
          >
            <span>{finalCTAContent.primaryCTA}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact#office"
            className="w-full sm:w-auto px-8 py-4 text-[16px] font-semibold text-heading-custom border border-black/10 rounded-full hover:bg-black/5 hover:border-black/20 flex items-center justify-center gap-1.5 transition-all duration-200"
          >
            <MessageSquare className="w-5 h-5 text-accent" />
            <span>{finalCTAContent.secondaryCTA}</span>
          </Link>
        </div>

        {/* Guarantee text */}
        <div className="mt-8 text-xs text-muted-custom font-inter uppercase tracking-widest flex items-center justify-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-accent shrink-0" />
          <span>100% Free Consultation. No Obligation. 30 Minutes of Custom Blueprinting.</span>
        </div>

      </div>
    </section>
  );
}

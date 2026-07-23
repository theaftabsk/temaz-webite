"use client";

import React from "react";
import { trustContent } from "@/data/homeContent";

export default function TrustedBy() {
  return (
    <section className="py-12 bg-transparent relative overflow-hidden">
      {/* Blurred glowing spots */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-48 rounded-full bg-primary/5 filter blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-48 rounded-full bg-accent/5 filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-8 text-center relative z-10">
        <p className="text-[13px] uppercase tracking-widest text-primary font-bold font-space">
          {trustContent.heading}
        </p>
        <h3 className="mt-2 text-md text-body-custom/75 font-inter max-w-xl mx-auto">
          {trustContent.subheading}
        </h3>
      </div>

      {/* Marquee Row Container */}
      <div className="flex overflow-hidden select-none gap-10 relative w-full py-2">
        {/* Shadow overlays to fade ends */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Ticker Row */}
        <div className="flex shrink-0 items-center justify-around gap-12 min-w-full animate-marquee">
          {trustContent.services.map((service, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-slate-400 hover:text-heading-custom text-sm md:text-base font-extrabold tracking-widest whitespace-nowrap uppercase font-space transition-colors duration-250 cursor-default"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              {service}
            </div>
          ))}
        </div>
        
        {/* Duplicate Row for Seamless Loop */}
        <div className="flex shrink-0 items-center justify-around gap-12 min-w-full animate-marquee" aria-hidden="true">
          {trustContent.services.map((service, idx) => (
            <div
              key={`dup-${idx}`}
              className="flex items-center gap-3 text-slate-400 hover:text-heading-custom text-sm md:text-base font-extrabold tracking-widest whitespace-nowrap uppercase font-space transition-colors duration-250 cursor-default"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              {service}
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </section>
  );
}

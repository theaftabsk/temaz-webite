"use client";

import React from "react";
import Hero from "@/sections/home/Hero";
import TrustedBy from "@/sections/home/TrustedBy";
import Problem from "@/sections/home/Problem";
import BeforeAfter from "@/sections/home/BeforeAfter";
import FrameworkTimeline from "@/sections/home/FrameworkTimeline";
import ServicesTeaser from "@/sections/home/ServicesTeaser";
import IndustriesTeaser from "@/sections/home/IndustriesTeaser";
import WhyTeamz from "@/sections/home/WhyTeamz";
import Numbers from "@/sections/home/Numbers";
import CaseTeaser from "@/sections/home/CaseTeaser";
import AuditTeaser from "@/sections/home/AuditTeaser";
import FinalCTA from "@/sections/home/FinalCTA";

export default function HomePage() {
  return (
    <main className="relative bg-background-custom text-white overflow-hidden">
      {/* Dynamic scrolling content grid background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none z-0" />
      
      {/* Page Sections */}
      <Hero />
      <TrustedBy />
      <Problem />
      <BeforeAfter />
      <FrameworkTimeline />
      <ServicesTeaser />
      <IndustriesTeaser />
      <WhyTeamz />
      <Numbers />
      <CaseTeaser />
      <AuditTeaser />
      <FinalCTA />
    </main>
  );
}

"use client";

import React, { useEffect } from "react";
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
  // Global cursor glow (Stripe/GOODLIFE style)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll-reveal IntersectionObserver — all 4 variants
  useEffect(() => {
    const els = document.querySelectorAll(
      ".scroll-reveal, .scroll-reveal-scale, .scroll-reveal-left, .scroll-reveal-right"
    );
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -50px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Stripe-style cursor glow */}
      <div className="cursor-glow-element" />

      <main>
        <Hero />
        <Problem />        {/* 2nd — The Reality */}
        <Numbers />        {/* 3rd — Stats + Feature Cards */}
        <TrustedBy />
        <BeforeAfter />
        <FrameworkTimeline />
        <ServicesTeaser />
        <IndustriesTeaser />
        <WhyTeamz />
        <CaseTeaser />
        <AuditTeaser />
        <FinalCTA />
      </main>
    </>
  );
}

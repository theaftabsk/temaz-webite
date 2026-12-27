import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FinalCTASectionProps {
  headline?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function FinalCTASection({
  headline = "Have an Idea? Let's Build It.",
  description = "Tell us what you want to create. Let's explore the right digital solution for your business.",
  ctaLabel = "Discuss Your Project",
  ctaHref = "/contact",
}: FinalCTASectionProps) {
  return (
    <section className="py-20 bg-[#10233E] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30 mb-5">
          Start Your Project
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
          {headline}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#368BD0] hover:bg-[#2B77B6] text-white font-semibold text-base transition-colors shadow-lg shadow-[#368BD0]/25"
          >
            {ctaLabel}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium text-base border border-white/15 transition-colors"
          >
            Explore Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}

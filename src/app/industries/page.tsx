import type { Metadata } from "next";
import {
  Rocket,
  Factory,
  ShoppingBag,
  HeartPulse,
  GraduationCap,
  Truck,
  Briefcase,
  Building2,
  Users,
} from "lucide-react";
import FinalCTASection from "@/components/FinalCTASection";
import { industriesList, targetAudiences } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Industries — Digital Solutions for Different Business Needs",
  description:
    "Explore how TEAMZ builds custom software, UI/UX design, and mobile apps for startups, SMBs, enterprises, manufacturing, retail, healthcare, EdTech, logistics, and professional services.",
};

const industryIcons = [
  Rocket,
  Factory,
  ShoppingBag,
  HeartPulse,
  GraduationCap,
  Truck,
  Briefcase,
  Building2,
];

export default function IndustriesPage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30">
            Industries &amp; Customers
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Digital Solutions for Different Business Needs.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Whether you are launching a new digital product or modernising internal operations, we tailor software and interfaces around your sector&apos;s workflows.
          </p>
        </div>
      </section>

      {/* Target Customer Groups */}
      <section className="py-20 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Who We Work With
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Built for Teams at Every Stage
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {targetAudiences.map((aud) => (
              <div
                key={aud.title}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#10233E]">{aud.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{aud.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Industries */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Industry Categories
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Sectors We Design &amp; Develop For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industriesList.map((ind, idx) => {
              const Icon = industryIcons[idx];
              return (
                <div
                  key={ind.title}
                  className="p-6 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-3 surface-card-hover"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#368BD0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#10233E]">{ind.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{ind.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Layers, Code2, Users } from "lucide-react";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata: Metadata = {
  title: "About TEAMZ — Digital Product Development Philosophy",
  description:
    "We believe technology should solve real problems. Learn how TEAMZ approaches custom software development, UI/UX design, and app development.",
};

const pillars = [
  {
    icon: Compass,
    title: "Understanding business requirements",
    desc: "We begin by listening carefully to how your business operates, where friction exists, and what outcome matters most.",
  },
  {
    icon: Layers,
    title: "Designing meaningful experiences",
    desc: "Before writing code, we map user journeys and design clear interfaces that feel intuitive for everyday users.",
  },
  {
    icon: Code2,
    title: "Developing practical technology",
    desc: "We build customised software, web applications, and mobile apps tailored around your actual operational requirements.",
  },
  {
    icon: Users,
    title: "Working collaboratively",
    desc: "We keep communication direct and transparent—sharing progress, prototypes, and milestones throughout the project.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30">
            About TEAMZ
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            We Believe Technology Should Solve Real Problems.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            TEAMZ is a digital product development company focused on converting business ideas, challenges, and operational requirements into custom software, thoughtful UI/UX design, and mobile applications.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Our Philosophy
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Business-First, Product-Led.
            </h2>
          </div>
          <div className="md:col-span-7 space-y-4 text-base text-slate-600 leading-relaxed">
            <p>
              Too often, businesses are forced to bend their workflows around generic software—or juggle disconnected tools that slow teams down.
            </p>
            <p>
              Our approach is simple: <strong className="text-[#10233E]">Understand the Business → Design the Experience → Develop the Product.</strong> When technology is built around clear requirements and real user needs, it becomes a practical asset rather than a daily hurdle.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Approach Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              How We Approach Projects
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              We Understand. We Design. We Develop.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#368BD0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#10233E]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#10233E] hover:bg-[#1A3358] text-white text-sm font-semibold transition-colors"
            >
              Explore Our Three Core Services
              <ArrowRight className="w-4 h-4 text-[#368BD0]" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </main>
  );
}

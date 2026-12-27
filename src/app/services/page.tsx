import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, Layers, Smartphone } from "lucide-react";
import FinalCTASection from "@/components/FinalCTASection";
import { coreServices, developmentProcess } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Services — Custom Software, UI/UX Design & App Development",
  description:
    "Explore TEAMZ's three core digital product development services: Custom Software Development, UI/UX Design, and App Development.",
};

const icons = [Code2, Layers, Smartphone];

export default function ServicesPage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30 mb-5">
            Our Services
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight max-w-3xl mx-auto">
            Three Core Disciplines. One Focused Goal.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            TEAMZ focuses exclusively on Custom Software Development, UI/UX Design, and App Development—helping businesses turn operational requirements into dependable digital products.
          </p>
        </div>
      </section>

      {/* Three Services */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {coreServices.map((service, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={service.title}
                className="bg-white rounded-2xl border border-slate-200 p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs"
              >
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center">
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#368BD0]">
                      0{idx + 1} Core Service
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#10233E]">
                    {service.title}
                  </h2>
                  <p className="text-base font-semibold text-[#368BD0]">
                    {service.tagline}
                  </p>
                  <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {service.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F7FA] border border-slate-200 text-xs font-semibold text-[#10233E]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#368BD0]" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end">
                  <Link
                    href={service.href}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#10233E] hover:bg-[#1A3358] text-white font-semibold text-sm transition-colors"
                  >
                    {service.cta}
                    <ArrowRight className="w-4 h-4 text-[#368BD0]" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Delivery Process
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              How Every Project Moves Forward
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {developmentProcess.map((stage) => (
              <div
                key={stage.step}
                className="p-6 rounded-xl bg-[#F5F7FA] border border-slate-200 flex items-start gap-4"
              >
                <span className="w-9 h-9 rounded-lg bg-[#10233E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {stage.step}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#10233E]">{stage.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </main>
  );
}

import type { Metadata } from "next";
import OurWorkFilter from "@/components/OurWorkFilter";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata: Metadata = {
  title: "Our Work — Digital Product Concepts & Demonstrations",
  description:
    "Explore TEAMZ product demonstrations across Custom Software, UI/UX Design, Mobile Apps, and Web Applications.",
};

export default function OurWorkPage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30">
            Our Work
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ideas Turned Into Digital Products.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Filter our product concepts across software, UI/UX design, mobile apps, and web applications. All items below are clearly labelled concept demonstrations showing how we structure and solve business requirements.
          </p>
        </div>
      </section>

      {/* Filterable Showcase */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <OurWorkFilter />
        </div>
      </section>

      <FinalCTASection />
    </main>
  );
}

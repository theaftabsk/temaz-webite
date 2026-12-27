import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Layout,
  MousePointerClick,
  Monitor,
  Smartphone,
  RefreshCw,
  Compass,
  CheckCircle2,
} from "lucide-react";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata: Metadata = {
  title: "UI/UX Design Services — Website, Dashboard & Mobile App Design",
  description:
    "TEAMZ designs digital experiences that are clear, intuitive, and built around user needs—covering user journeys, wireframes, prototypes, dashboards, websites, and mobile apps.",
  keywords: [
    "UI UX Design Company",
    "UI UX Design Services",
    "Website UI UX Design",
    "Mobile App UI UX Design",
  ],
};

const uiuxCapabilities = [
  {
    icon: Compass,
    title: "User Experience (UX) Design",
    desc: "Structuring navigation, information hierarchy, and workflows so users complete tasks effortlessly.",
  },
  {
    icon: Layers,
    title: "User Interface (UI) Design",
    desc: "Clean, modern visual systems with consistent typography, spacing, and accessible colour contrast.",
  },
  {
    icon: Layout,
    title: "Wireframes & User Journeys",
    desc: "Mapping every screen and interaction path before visual styling or engineering begins.",
  },
  {
    icon: MousePointerClick,
    title: "Interactive Prototypes",
    desc: "Clickable prototypes that let stakeholders test flows and validate decisions early.",
  },
  {
    icon: Monitor,
    title: "Dashboard & Website Design",
    desc: "Product-led websites and data-rich business dashboards designed for clarity and usability.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Design & Redesign",
    desc: "New mobile interfaces as well as product redesigns for existing applications that need better usability.",
  },
];

const designProcess = [
  { step: "01", title: "Understand Users & Goals", desc: "Identify who uses the product and what they need to accomplish." },
  { step: "02", title: "Map User Journeys", desc: "Define clear paths and remove unnecessary friction or steps." },
  { step: "03", title: "Wireframe Structure", desc: "Establish layout, hierarchy, and content priorities." },
  { step: "04", title: "Build Interactive Prototype", desc: "Validate flows with clickable screens before full UI polish." },
  { step: "05", title: "Design Final Interface", desc: "Craft the complete visual system ready for development." },
];

const uiuxFaqs: FAQItem[] = [
  {
    question: "Can we hire TEAMZ solely for UI/UX design?",
    answer:
      "Yes. We provide standalone UI/UX design services—delivering user journeys, wireframes, interactive prototypes, and developer-ready interface designs.",
  },
  {
    question: "Do you redesign existing software or websites?",
    answer:
      "Yes. If you have an existing web application, dashboard, or mobile app that feels dated or difficult to use, we can audit the experience and redesign the interface.",
  },
  {
    question: "What deliverables are included in UI/UX design?",
    answer:
      "Depending on scope, deliverables include user flow diagrams, wireframes, interactive prototypes, high-fidelity UI screens, and a consistent component style guide.",
  },
];

export default function UiUxDesignPage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30">
              UI/UX Design
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Great Products Begin With Great Experiences.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              We design digital experiences that are clear, intuitive and built around user needs.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#368BD0] hover:bg-[#2B77B6] text-white font-semibold text-base transition-colors"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/our-work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium text-base border border-white/15 transition-colors"
              >
                Explore UI/UX Concepts
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EAF4FC]">
                  Concept Demonstration
                </span>
                <span className="text-xs text-slate-300">Design Progression</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-center">
                {["Wireframes", "Prototypes", "Final UI"].map((stage, i) => (
                  <div
                    key={stage}
                    className="p-3 rounded-lg bg-[#0A172A]/80 border border-white/10"
                  >
                    <div className="text-[11px] text-[#368BD0] font-bold">0{i + 1}</div>
                    <div className="text-xs font-semibold text-white mt-1">{stage}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every interface is validated step-by-step—from early user journeys to polished screens ready for development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Design Services
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              What Our UI/UX Design Covers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {uiuxCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white p-6 rounded-xl border border-slate-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#10233E]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design Process & Product Redesign */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Product Redesign
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Improving Existing Digital Products
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              When software grows over time, interfaces often become crowded. We help product owners simplify navigation, unify visual systems, and make everyday workflows faster.
            </p>
            <div className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10233E]">
                <RefreshCw className="w-4 h-4 text-[#368BD0]" />
                <span>Redesign Focus Areas</span>
              </div>
              {[
                "Cleaner information hierarchy",
                "Simplified multi-step forms & onboarding",
                "Consistent UI components across screens",
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#368BD0]" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-bold text-[#10233E] mb-4">Our Design Process</h3>
            {designProcess.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200 flex items-start gap-4"
              >
                <span className="w-9 h-9 rounded-lg bg-[#10233E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {step.step}
                </span>
                <div>
                  <h4 className="text-base font-bold text-[#10233E]">{step.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-[#F5F7FA] border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#10233E] text-center mb-10">
            UI/UX Design FAQs
          </h2>
          <FAQAccordion items={uiuxFaqs} />
        </div>
      </section>

      <FinalCTASection
        headline="Need a Clearer, More Intuitive Digital Experience?"
        description="Tell us about your product or idea. We will help design an experience your users enjoy."
      />
    </main>
  );
}

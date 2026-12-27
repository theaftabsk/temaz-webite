import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Workflow,
  BarChart3,
  Users,
  Globe,
  Plug,
  AlertCircle,
} from "lucide-react";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";
import { developmentProcess } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Custom Software Development Services",
  description:
    "TEAMZ develops customised software around your business requirements, processes, and operational challenges—including management systems, portals, dashboards, and workflow applications.",
  keywords: [
    "Custom Software Development Company",
    "Custom Software Development Services",
    "Business Software Development",
    "Web Application Development",
  ],
};

const capabilities = [
  {
    icon: Database,
    title: "Management Systems",
    desc: "Tailored internal platforms for operations, inventory, orders, and resource coordination.",
  },
  {
    icon: Globe,
    title: "Business Portals",
    desc: "Dedicated web portals for clients, partners, or vendors to submit requests and track progress.",
  },
  {
    icon: Workflow,
    title: "Workflow Applications",
    desc: "Structured multi-step approvals, task routing, and automated notifications replacing manual follow-ups.",
  },
  {
    icon: BarChart3,
    title: "Dashboards & Reporting Systems",
    desc: "Clear operational views and structured reporting built around the metrics your team actually uses.",
  },
  {
    icon: Users,
    title: "Customer & Employee Platforms",
    desc: "Self-service workspaces that simplify onboarding, communication, and daily task execution.",
  },
  {
    icon: Plug,
    title: "System Integrations",
    desc: "Connecting your custom software with existing tools and data sources where supported by your systems.",
  },
];

const softwareFaqs: FAQItem[] = [
  {
    question: "What kind of custom software does TEAMZ build?",
    answer:
      "We build web-based business management systems, customer and vendor portals, workflow applications, reporting dashboards, and internal employee platforms tailored to your requirements.",
  },
  {
    question: "Do we need a full technical specification before contacting you?",
    answer:
      "No. You can start with your business goals and operational challenges. During our discovery phase, we help translate those needs into a structured scope and feature list.",
  },
  {
    question: "Can custom software connect to our existing tools?",
    answer:
      "Where supported by your existing tools or APIs, we evaluate integration requirements during discovery and plan connections accordingly.",
  },
  {
    question: "How do you ensure the software fits our team's workflow?",
    answer:
      "We map your user journeys and design interface wireframes before development begins, allowing your team to review screens and flows early.",
  },
];

export default function CustomSoftwarePage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30">
              Custom Software Development
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Software That Works the Way Your Business Works.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              We develop customised software around your business requirements, processes and operational challenges.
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
                View Product Concepts
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EAF4FC]">
                  Concept Demonstration
                </span>
                <span className="text-xs text-slate-300">Operations Platform</span>
              </div>
              <div className="space-y-2.5">
                {[
                  "Centralised Request & Approval Queue",
                  "Role-Based Team Permissions",
                  "Real-Time Operational Reporting",
                  "Structured Customer & Vendor Portals",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-3 rounded-lg bg-[#0A172A]/70 border border-white/10 text-sm text-white"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#368BD0] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Challenges */}
      <section className="py-20 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Why Custom Software
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Common Operational Challenges We Solve
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              "Manual spreadsheet workarounds that slow down daily operations",
              "Disconnected tools where data has to be entered multiple times",
              "Generic off-the-shelf software that forces teams to change proven processes",
              "Limited visibility into pending tasks, approvals, and team status",
            ].map((challenge) => (
              <div
                key={challenge}
                className="bg-white rounded-xl border border-slate-200 p-5 space-y-3"
              >
                <AlertCircle className="w-5 h-5 text-[#368BD0]" />
                <p className="text-sm font-medium text-[#10233E] leading-relaxed">
                  {challenge}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Capabilities
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Custom Software Capabilities
            </h2>
            <p className="text-base text-slate-600">
              Every system is scoped, designed, and built around your specific business requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="p-6 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#368BD0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#10233E]">{cap.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits & Process */}
      <section className="py-20 bg-[#F5F7FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Key Benefits
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Built Around How Your Team Actually Works
            </h2>
            <ul className="space-y-3 pt-2">
              {[
                "Reduced manual data entry and fewer operational errors",
                "Clearer visibility across departments and approval stages",
                "Interfaces tailored to your users—not cluttered with unused features",
                "A structured foundation that can grow with your business requirements",
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#10233E]">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#368BD0] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {developmentProcess.map((stage) => (
              <div
                key={stage.step}
                className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-3.5"
              >
                <span className="w-8 h-8 rounded-lg bg-[#EAF4FC] text-[#368BD0] text-xs font-bold flex items-center justify-center shrink-0">
                  {stage.step}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#10233E]">{stage.title}</h3>
                  <p className="text-xs text-slate-600 mt-1">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#10233E] text-center mb-10">
            Custom Software Development FAQs
          </h2>
          <FAQAccordion items={softwareFaqs} />
        </div>
      </section>

      <FinalCTASection
        headline="Ready to Build Software Around Your Business?"
        description="Share your requirements and workflow challenges. Let's explore the right custom software solution together."
      />
    </main>
  );
}

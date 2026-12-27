import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Smartphone,
  Users,
  Briefcase,
  Layers,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";
import { developmentProcess } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "App Development Services — Android, iOS & Business Mobile Apps",
  description:
    "TEAMZ helps businesses turn application ideas into functional mobile products—building Android applications, iOS applications, customer-facing apps, and business apps.",
  keywords: [
    "Mobile App Development Company",
    "Android App Development",
    "iOS App Development",
    "Custom Mobile App Development",
  ],
};

const appCapabilities = [
  {
    icon: Smartphone,
    title: "Android Applications",
    desc: "Functional Android mobile applications tailored to your audience and operational requirements.",
  },
  {
    icon: Smartphone,
    title: "iOS Applications",
    desc: "Clean, responsive iOS applications designed around Apple interface conventions and usability.",
  },
  {
    icon: Users,
    title: "Customer-Facing Apps",
    desc: "Mobile apps for bookings, orders, account access, and direct customer engagement.",
  },
  {
    icon: Briefcase,
    title: "Business Applications",
    desc: "Internal mobile tools for field teams, approvals, checklists, and on-the-go operations.",
  },
  {
    icon: Layers,
    title: "Product & Platform Apps",
    desc: "Dedicated mobile companion apps for SaaS products and digital service platforms.",
  },
  {
    icon: RefreshCw,
    title: "Existing App Improvements",
    desc: "Usability upgrades, interface modernisation, and feature enhancements for existing apps.",
  },
];

const appFaqs: FAQItem[] = [
  {
    question: "Can you build apps for both Android and iOS?",
    answer:
      "Yes. We develop mobile applications for Android and iOS based on your target audience, product requirements, and agreed technical approach.",
  },
  {
    question: "Do you help refine the app idea before development?",
    answer:
      "Yes. Every mobile app project begins with discovery and UI/UX design—defining key user journeys, core screens, and priorities before building.",
  },
  {
    question: "Can you improve an existing mobile application?",
    answer:
      "Yes. We can review your current mobile app, identify usability or structural bottlenecks, and plan interface or feature improvements.",
  },
];

export default function AppDevelopmentPage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30">
              App Development
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Your Business. In Your Customers&apos; Hands.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              We help businesses turn application ideas into functional mobile products that connect businesses with customers, employees and users.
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
                View Mobile Concepts
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EAF4FC]">
                  Concept Demonstration
                </span>
                <span className="text-xs text-slate-300">Mobile Experience</span>
              </div>
              <div className="space-y-2.5">
                {[
                  "Clear Mobile Navigation & User Flows",
                  "Customer & Field-Team Companion Screens",
                  "Real-Time Status & Notification Views",
                  "Designed for Everyday Usability",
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

      {/* App Capabilities */}
      <section className="py-20 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Mobile Capabilities
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Mobile Applications Built Around User Needs
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {appCapabilities.map((item) => {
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

      {/* Benefits & Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Why Mobile Apps
            </span>
            <h2 className="text-3xl font-bold text-[#10233E]">
              Practical Benefits for Your Business &amp; Users
            </h2>
            <ul className="space-y-3 pt-2">
              {[
                "Direct, convenient access for customers on their own devices",
                "Faster field updates and task tracking for mobile teams",
                "Focused mobile interfaces designed for speed and clarity",
                "Structured discovery and prototype review before building",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-[#10233E]">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#368BD0] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {developmentProcess.map((stage) => (
              <div
                key={stage.step}
                className="bg-[#F5F7FA] rounded-xl border border-slate-200 p-5 flex items-start gap-3.5"
              >
                <span className="w-8 h-8 rounded-lg bg-[#10233E] text-white text-xs font-bold flex items-center justify-center shrink-0">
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
      <section className="py-20 bg-[#F5F7FA] border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#10233E] text-center mb-10">
            App Development FAQs
          </h2>
          <FAQAccordion items={appFaqs} />
        </div>
      </section>

      <FinalCTASection
        headline="Have a Mobile Application in Mind?"
        description="Tell us about your users and what the app needs to achieve. Let's plan the right mobile product."
      />
    </main>
  );
}

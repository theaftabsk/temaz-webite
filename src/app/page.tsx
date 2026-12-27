import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Code2,
  Layers,
  Smartphone,
  Building2,
  Factory,
  ShoppingBag,
  HeartPulse,
  GraduationCap,
  Truck,
  Briefcase,
  Rocket,
  ShieldCheck,
  Compass,
  Users,
  Target,
  Sparkles,
} from "lucide-react";
import HeroProductSuite from "@/components/mockups/HeroProductSuite";
import ProductExperienceShowcase from "@/components/mockups/ProductExperienceShowcase";
import WhatWeBuildGrid from "@/components/WhatWeBuildGrid";
import MotionReveal from "@/components/MotionReveal";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";
import {
  businessChallenges,
  solutionStages,
  coreServices,
  developmentProcess,
  whyTeamzItems,
  industriesList,
  ourWorkConcepts,
  homepageFaqs,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "TEAMZ | Digital Product Development — Custom Software, UI/UX Design & App Development",
  description:
    "Ideas to Digital Reality. TEAMZ turns business requirements into custom software, intuitive UI/UX experiences, and mobile applications. We Understand. We Design. We Develop.",
  keywords: [
    "Custom Software Development Company",
    "UI UX Design Company",
    "Mobile App Development Company",
    "Digital Product Development",
    "TEAMZ",
  ],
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

const serviceIcons = [Code2, Layers, Smartphone];

const whyIcons = [Compass, Layers, Target, Users, Sparkles];

export default function HomePage() {
  return (
    <main className="bg-white text-[#10233E] overflow-hidden">
      {/* SECTION 1: HERO — Signature Dark Navy -> Blue -> White Gradient */}
      <section className="teamz-hero-bg pt-32 pb-16 lg:pt-36 lg:pb-24">
        {/* Soft glowing orbs */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#368BD0]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-[#368BD0]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionReveal className="space-y-6 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-[#EAF4FC] text-xs font-bold tracking-widest uppercase">
              DIGITAL PRODUCT DEVELOPMENT
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-white leading-[1.08] tracking-tight">
              Ideas Deserve Great Technology.
              <span className="block text-[#EAF4FC] mt-2">
                We Design. We Develop. We Deliver.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
              We turn business requirements into useful software, intuitive digital experiences and mobile applications. From the first idea to the final product, TEAMZ helps bring your vision to life.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#368BD0] hover:bg-[#2B77B6] text-white font-semibold text-base transition-all shadow-lg shadow-[#10233E]/30"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/12 hover:bg-white/20 text-white font-semibold text-base border border-white/25 backdrop-blur-md transition-colors"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-200/90">
              <span>Custom Software Development</span>
              <span className="text-[#EAF4FC]">•</span>
              <span>UI/UX Design</span>
              <span className="text-[#EAF4FC]">•</span>
              <span>App Development</span>
            </div>
          </MotionReveal>

          {/* Centered Hero Product Suite Showcase */}
          <MotionReveal delay={0.12} className="mt-12 lg:mt-14 max-w-4xl mx-auto text-left">
            <div className="rounded-3xl bg-white/95 backdrop-blur-xl border border-white/80 p-4 sm:p-6 mockup-shadow">
              <HeroProductSuite />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SECTION 2: THE BUSINESS PROBLEM */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              The Business Challenge
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              Your Business Is Unique. Why Use Technology That Isn&apos;t?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Businesses often depend on disconnected systems, manual processes and software that does not fully meet their requirements. This creates unnecessary complexity and limits efficiency.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {businessChallenges.map((item, idx) => (
              <MotionReveal key={item.title} delay={idx * 0.06}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 space-y-3 surface-card-hover">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#10233E]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal delay={0.15} className="mt-12 max-w-3xl mx-auto text-center">
            <p className="inline-block px-7 py-4 rounded-2xl bg-white border border-[#368BD0]/30 text-base sm:text-lg font-semibold text-[#10233E] shadow-sm">
              Your business should not have to adjust to technology.{" "}
              <span className="text-[#368BD0]">
                Technology should work around your business.
              </span>
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* SECTION 3: OUR SOLUTION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF4FC] text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Our Approach
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              We Understand Before We Build.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Every successful digital product begins with understanding the problem. We understand your requirements, define the right solution, design the experience and develop technology around your business needs.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 relative">
            <div
              className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-200 z-0"
              aria-hidden="true"
            />
            {solutionStages.map((stage, idx) => (
              <MotionReveal key={stage.number} delay={idx * 0.08} className="relative z-10">
                <div className="h-full rounded-2xl bg-[#F5F7FA] border border-slate-200 p-7 space-y-4 surface-card-hover">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#10233E] text-white text-sm font-bold shadow-sm">
                      {stage.number}
                    </span>
                    {idx < solutionStages.length - 1 && (
                      <ArrowRight className="hidden md:block w-5 h-5 text-[#368BD0]" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-[#10233E]">
                    {stage.number} - {stage.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THREE CORE SERVICES */}
      <section className="py-20 lg:py-24 bg-[#10233E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-3 mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#368BD0]/20 border border-[#368BD0]/30 text-xs font-bold uppercase tracking-widest text-[#EAF4FC]">
              Core Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              What Can We Build for You?
            </h2>
            <p className="text-base text-slate-300">
              Focused exclusively on three core disciplines to turn your requirements into dependable digital products.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {coreServices.map((service, idx) => {
              const Icon = serviceIcons[idx];
              return (
                <MotionReveal key={service.title} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl bg-[#1A3358]/75 border border-white/15 border-t-2 border-t-[#368BD0] p-7 flex flex-col justify-between space-y-6 hover:border-[#368BD0] transition-all">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-[#368BD0]/20 border border-[#368BD0]/40 text-[#368BD0] flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{service.title}</h3>
                        <p className="text-sm font-semibold text-[#EAF4FC] mt-1">
                          {service.tagline}
                        </p>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-2 pt-3 border-t border-white/10">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs text-slate-200">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#368BD0] shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#368BD0] hover:text-white transition-colors pt-2"
                    >
                      {service.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHAT WE BUILD */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Product Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              From Business Requirements to Digital Products.
            </h2>
            <p className="text-base text-slate-600">
              Practical software systems and interfaces designed around real operational needs. All interface previews below are concept demonstrations.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <WhatWeBuildGrid />
          </MotionReveal>
        </div>
      </section>

      {/* SECTION 6: PRODUCT EXPERIENCE */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF4FC] text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Interactive Product Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              See What Better Technology Can Look Like.
            </h2>
            <p className="text-base text-slate-600">
              Explore our concept demonstrations across business software, UI/UX design progression, and mobile application experiences.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <ProductExperienceShowcase />
          </MotionReveal>
        </div>
      </section>

      {/* SECTION 7: DEVELOPMENT PROCESS */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              From First Conversation to Final Product.
            </h2>
            <p className="text-base text-slate-600">
              A clear, structured six-stage delivery process so you always know what is happening and what comes next.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {developmentProcess.map((stage, idx) => (
              <MotionReveal key={stage.step} delay={idx * 0.05}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 surface-card-hover">
                  <span className="w-10 h-10 rounded-xl bg-[#EAF4FC] text-[#368BD0] font-bold text-sm flex items-center justify-center shrink-0">
                    {stage.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#10233E]">{stage.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: WHY TEAMZ */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <MotionReveal className="lg:col-span-5 space-y-4 text-center lg:text-left">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF4FC] text-xs font-bold uppercase tracking-widest text-[#368BD0]">
                Why TEAMZ
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
                Technology Should Work for Your Business.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                We focus on clarity, practical engineering, and thoughtful design—building digital products that your team and customers genuinely find easy to use.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#368BD0] hover:text-[#10233E] transition-colors"
                >
                  Learn About Our Philosophy
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </MotionReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyTeamzItems.map((item, idx) => {
                const Icon = whyIcons[idx];
                return (
                  <MotionReveal key={item.title} delay={idx * 0.05}>
                    <div className="h-full p-5 rounded-2xl bg-[#F5F7FA] border border-slate-200 space-y-2.5 surface-card-hover">
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-[#368BD0] flex items-center justify-center">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h3 className="text-base font-bold text-[#10233E]">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: INDUSTRIES */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Industries
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              Digital Solutions for Different Business Needs.
            </h2>
            <p className="text-base text-slate-600">
              Custom software, UI/UX design, and mobile applications tailored to how your sector operates.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industriesList.map((ind, idx) => {
              const Icon = industryIcons[idx];
              return (
                <MotionReveal key={ind.title} delay={idx * 0.04}>
                  <div className="h-full bg-white rounded-2xl border border-slate-200 p-5 space-y-3 surface-card-hover">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#10233E]">{ind.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 text-sm font-semibold text-[#10233E] hover:border-[#368BD0]/50 hover:text-[#368BD0] transition-colors shadow-xs"
            >
              Explore All Industries
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10: OUR WORK */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF4FC] text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Our Work &amp; Product Concepts
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              Ideas Turned Into Digital Products.
            </h2>
            <p className="text-base text-slate-600">
              Explore how we approach business requirements, structure solutions, and design interfaces. Concept demonstrations are clearly labelled.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ourWorkConcepts.slice(0, 2).map((work, idx) => (
              <MotionReveal key={work.id} delay={idx * 0.08}>
                <div className="h-full rounded-2xl bg-[#F5F7FA] border border-slate-200 p-7 space-y-5 surface-card-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10233E] text-white">
                      {work.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#EAF4FC] text-[#368BD0] border border-[#368BD0]/25">
                      Concept Demonstration
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#10233E]">{work.title}</h3>

                  <div className="space-y-3 text-sm bg-white p-4 rounded-xl border border-slate-200/80">
                    <div>
                      <span className="font-semibold text-[#10233E]">Business Requirement: </span>
                      <span className="text-slate-600">{work.requirement}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#10233E]">Challenge: </span>
                      <span className="text-slate-600">{work.challenge}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#10233E]">Solution: </span>
                      <span className="text-slate-600">{work.solution}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {work.features.map((feat) => (
                      <span
                        key={feat}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10233E] hover:bg-[#1A3358] text-white text-sm font-semibold transition-colors"
            >
              View All Product Concepts
              <ArrowRight className="w-4 h-4 text-[#368BD0]" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 11: CUSTOMER TRUST (Process & Commitments) */}
      <section className="py-16 lg:py-20 bg-[#EAF4FC]/60 border-y border-[#368BD0]/15">
        <MotionReveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-[#368BD0]/25 text-[#368BD0] shadow-xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10233E]">
            Good Technology Begins With a Clear Understanding.
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We believe trust is earned through transparent scoping, thoughtful product design, and reliable delivery—never inflated claims. Every engagement is structured around clear milestones and direct collaboration.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-left">
            {[
              {
                title: "Transparent Scope",
                desc: "Clear documentation of features, priorities, and deliverables before development starts.",
              },
              {
                title: "Design-First Validation",
                desc: "Review wireframes and interactive screens early so there are no surprises.",
              },
              {
                title: "Dedicated Support",
                desc: "Structured testing before launch and agreed support options after release.",
              },
            ].map((commitment) => (
              <div
                key={commitment.title}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1.5 shadow-xs"
              >
                <div className="text-sm font-bold text-[#10233E]">{commitment.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{commitment.desc}</p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </section>

      {/* SECTION 12: FAQs */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="text-center space-y-3 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              FAQs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              Common Questions About Working With TEAMZ
            </h2>
            <p className="text-base text-slate-600">
              Clear answers about our services, process, timelines, and support.
            </p>
          </MotionReveal>

          <FAQAccordion items={homepageFaqs} />
        </div>
      </section>

      {/* SECTION 13: FINAL CTA */}
      <FinalCTASection />
    </main>
  );
}

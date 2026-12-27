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
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";
import {
  businessChallenges,
  solutionStages,
  coreServices,
  whatWeBuildItems,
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
    <main className="bg-white text-[#10233E]">
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-white pt-14 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF4FC] text-[#368BD0] text-xs font-bold tracking-widest uppercase border border-[#368BD0]/20">
                DIGITAL PRODUCT DEVELOPMENT
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#10233E] leading-[1.1] tracking-tight">
                Ideas Deserve Great Technology.
                <span className="block text-[#368BD0] mt-2">
                  We Design. We Develop. We Deliver.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                We turn business requirements into useful software, intuitive digital experiences and mobile applications. From the first idea to the final product, TEAMZ helps bring your vision to life.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#10233E] hover:bg-[#1A3358] text-white font-semibold text-base transition-colors shadow-sm"
                >
                  Discuss Your Project
                  <ArrowRight className="w-4 h-4 text-[#368BD0]" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F5F7FA] hover:bg-[#EAF4FC] text-[#10233E] font-semibold text-base border border-slate-200 transition-colors"
                >
                  Explore Our Services
                </Link>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span>Custom Software Development</span>
                <span className="text-slate-300">•</span>
                <span>UI/UX Design</span>
                <span className="text-slate-300">•</span>
                <span>App Development</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroProductSuite />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE BUSINESS PROBLEM */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              The Business Challenge
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              Your Business Is Unique. Why Use Technology That Isn&apos;t?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Businesses often depend on disconnected systems, manual processes and software that does not fully meet their requirements. This creates unnecessary complexity and limits efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {businessChallenges.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3 shadow-xs"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#10233E]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 max-w-3xl mx-auto text-center">
            <p className="inline-block px-6 py-3.5 rounded-xl bg-white border border-[#368BD0]/30 text-base sm:text-lg font-semibold text-[#10233E] shadow-xs">
              Your business should not have to adjust to technology.{" "}
              <span className="text-[#368BD0]">
                Technology should work around your business.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SOLUTION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Our Approach
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              We Understand Before We Build.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Every successful digital product begins with understanding the problem. We understand your requirements, define the right solution, design the experience and develop technology around your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 relative">
            {solutionStages.map((stage, idx) => (
              <div
                key={stage.number}
                className="relative rounded-2xl bg-[#F5F7FA] border border-slate-200 p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#10233E] text-white text-sm font-bold">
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
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: THREE CORE SERVICES */}
      <section className="py-20 lg:py-24 bg-[#10233E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Core Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              What Can We Build for You?
            </h2>
            <p className="text-base text-slate-300">
              Focused exclusively on three core disciplines to turn your requirements into dependable digital products.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {coreServices.map((service, idx) => {
              const Icon = serviceIcons[idx];
              return (
                <div
                  key={service.title}
                  className="rounded-2xl bg-[#1A3358]/70 border border-white/15 p-7 flex flex-col justify-between space-y-6 hover:border-[#368BD0]/60 transition-colors"
                >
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
                    <ul className="space-y-2 pt-2 border-t border-white/10">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHAT WE BUILD */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Product Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              From Business Requirements to Digital Products.
            </h2>
            <p className="text-base text-slate-600">
              Practical software systems and interfaces designed around real operational needs. All interface previews below are concept demonstrations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whatWeBuildItems.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between surface-card-hover"
              >
                <div>
                  {/* Mini Interface Mockup */}
                  <div className="rounded-lg bg-[#F5F7FA] border border-slate-200/80 p-3 mb-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-[#368BD0] bg-[#EAF4FC] px-2 py-0.5 rounded">
                        {item.tag}
                      </span>
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                      </div>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="h-2.5 w-3/4 rounded bg-[#10233E]/15" />
                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="h-6 rounded bg-white border border-slate-200" />
                        <div className="h-6 rounded bg-white border border-slate-200" />
                        <div className="h-6 rounded bg-[#368BD0]/20 border border-[#368BD0]/30" />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#10233E]">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: PRODUCT EXPERIENCE */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              Interactive Product Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              See What Better Technology Can Look Like.
            </h2>
            <p className="text-base text-slate-600">
              Explore our concept demonstrations across business software, UI/UX design progression, and mobile application experiences.
            </p>
          </div>

          <ProductExperienceShowcase />
        </div>
      </section>

      {/* SECTION 7: DEVELOPMENT PROCESS */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              From First Conversation to Final Product.
            </h2>
            <p className="text-base text-slate-600">
              A clear, structured six-stage delivery process so you always know what is happening and what comes next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {developmentProcess.map((stage) => (
              <div
                key={stage.step}
                className="bg-white rounded-xl border border-slate-200 p-6 flex items-start gap-4 shadow-xs"
              >
                <span className="w-10 h-10 rounded-lg bg-[#EAF4FC] text-[#368BD0] font-bold text-sm flex items-center justify-center shrink-0">
                  {stage.step}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#10233E]">{stage.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: WHY TEAMZ */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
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
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyTeamzItems.map((item, idx) => {
                const Icon = whyIcons[idx];
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-[#F5F7FA] border border-slate-200 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-[#368BD0] flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-base font-bold text-[#10233E]">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: INDUSTRIES */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
                Industries
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
                Digital Solutions for Different Business Needs.
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#368BD0] hover:text-[#10233E] transition-colors shrink-0"
            >
              Explore All Industries
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industriesList.map((ind, idx) => {
              const Icon = industryIcons[idx];
              return (
                <div
                  key={ind.title}
                  className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 surface-card-hover"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#10233E]">{ind.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {ind.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: OUR WORK */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
                Our Work &amp; Product Concepts
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
                Ideas Turned Into Digital Products.
              </h2>
              <p className="text-base text-slate-600">
                Explore how we approach business requirements, structure solutions, and design interfaces. Concept demonstrations are clearly labelled.
              </p>
            </div>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#368BD0] hover:text-[#10233E] transition-colors shrink-0"
            >
              View All Work
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ourWorkConcepts.slice(0, 2).map((work) => (
              <div
                key={work.id}
                className="rounded-2xl bg-[#F5F7FA] border border-slate-200 p-7 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10233E] text-white">
                    {work.category}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#EAF4FC] text-[#368BD0] border border-[#368BD0]/25">
                    Concept Demonstration
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#10233E]">{work.title}</h3>

                <div className="space-y-3 text-sm">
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

                <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-2">
                  {work.features.map((feat) => (
                    <span
                      key={feat}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-700"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: CUSTOMER TRUST (Process & Commitments) */}
      <section className="py-16 lg:py-20 bg-[#EAF4FC]/60 border-y border-[#368BD0]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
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
                className="bg-white rounded-xl border border-slate-200 p-5 space-y-1.5"
              >
                <div className="text-sm font-bold text-[#10233E]">{commitment.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{commitment.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: FAQs */}
      <section className="py-20 lg:py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#368BD0]">
              FAQs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10233E]">
              Common Questions About Working With TEAMZ
            </h2>
            <p className="text-base text-slate-600">
              Clear answers about our services, process, timelines, and support.
            </p>
          </div>

          <FAQAccordion items={homepageFaqs} />
        </div>
      </section>

      {/* SECTION 13: FINAL CTA */}
      <FinalCTASection />
    </main>
  );
}

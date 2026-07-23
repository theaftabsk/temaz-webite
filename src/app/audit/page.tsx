"use client";

import React, { useState } from "react";
import { z } from "zod";
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Terminal, Clock, CheckCircle2, ChevronLeft } from "lucide-react";
import { toast, Toaster } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

// Zod schemas for each step validation
const step1Schema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  websiteUrl: z.string().url("Please enter a valid website URL (e.g. https://example.com)"),
  industry: z.string().min(1, "Please select an industry"),
});

const step2Schema = z.object({
  bottleneck: z.string().min(1, "Please select your primary bottleneck"),
  currentStaff: z.string().min(1, "Please select company staff size"),
});

const step3Schema = z.object({
  adSpend: z.string().min(1, "Please select your monthly ad spend"),
  email: z.string().email("Please enter a valid business email address"),
  phone: z.string().min(8, "Please enter a valid contact/WhatsApp number"),
});

export default function AuditPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: "",
    websiteUrl: "",
    industry: "",
    bottleneck: "",
    currentStaff: "",
    adSpend: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Field change handler
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Step advancement with validation
  const nextStep = () => {
    let schema: z.ZodSchema<any>;
    if (step === 1) schema = step1Schema;
    else if (step === 2) schema = step2Schema;
    else schema = step3Schema;

    const result = schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0] as string] = issue.message;
        }
      });
      setErrors(fieldErrors);
      toast.error("Please complete required fields correctly");
      return;
    }

    setErrors({});
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      handleFinalSubmission();
    }
  };

  const prevStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const handleFinalSubmission = async () => {
    setIsSubmitting(true);
    try {
      await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      console.error("Audit submission error:", err);
    } finally {
      setIsSubmitting(false);
      setStep(4);
      toast.success("Audit Request Processed!", {
        description: "Check your inbox for system diagnostics and booking confirmation.",
      });
    }
  };

  // Progress percentage calculate
  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : step === 3 ? 90 : 100;

  return (
    <main className="relative bg-background-custom text-body-custom pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden min-h-screen">
      <Toaster position="top-right" theme="light" />
      {/* Background radial spotlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-primary/5 filter blur-[120px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full bg-secondary/5 filter blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Progress header */}
        {step < 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 sm:mb-12 space-y-3 sm:space-y-4 text-center"
          >
            <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space flex items-center justify-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary animate-pulse" />
              INTERACTIVE DIAGNOSTIC PANEL
            </span>
            <h1 className="font-space text-2xl sm:text-4xl font-extrabold text-heading-custom">
              Free Digital Growth Audit
            </h1>
            <p className="text-xs sm:text-sm text-body-custom/80 font-inter font-medium max-w-lg mx-auto px-2 sm:px-0">
              Analyze your current bottlenecks and estimate your pipeline recovery potential.
            </p>
            
            {/* Progress track */}
            <div className="pt-3 sm:pt-4 max-w-md mx-auto">
              <div className="h-1.5 bg-black/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-muted-custom font-space uppercase mt-2 font-bold">
                <span>1. Profile</span>
                <span>2. Analysis</span>
                <span>3. Contact</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Form panel card */}
        <div className="p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/10 shadow-xl relative">
          
          {step < 4 && (
            <div className="absolute top-0 right-0 p-4 sm:p-6">
              <span className="font-space text-[10px] sm:text-xs font-bold text-muted-custom uppercase">
                Step {step} of 3
              </span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-5 sm:space-y-6"
              >
                <h3 className="font-space text-lg sm:text-xl font-bold text-heading-custom mb-2">
                  Let's start with your company profile
                </h3>
                
                {/* Company name input */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                    Company / Organization Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter company name"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                  />
                  {errors.companyName && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.companyName}</p>
                  )}
                </div>

                {/* Website URL */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                    Website URL *
                  </label>
                  <input
                    type="text"
                    placeholder="https://example.com"
                    value={formData.websiteUrl}
                    onChange={(e) => handleInputChange("websiteUrl", e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                  />
                  {errors.websiteUrl && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.websiteUrl}</p>
                  )}
                </div>

                {/* Industry list selection */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                    Target Domain / Industry *
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => handleInputChange("industry", e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 bg-surface-card font-medium"
                  >
                    <option value="" disabled className="text-muted-custom">Select Industry</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Retail">Retail</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="B2B">B2B Company</option>
                    <option value="D2C">D2C Brand</option>
                    <option value="MSME">MSME</option>
                    <option value="Startups">Startups</option>
                  </select>
                  {errors.industry && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.industry}</p>
                  )}
                </div>

                <div className="pt-3 sm:pt-4 flex items-center justify-end">
                  <button
                    onClick={nextStep}
                    className="w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-slate-900 rounded-full hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-all duration-200 btn-glow shadow-md"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-5 sm:space-y-6"
              >
                <h3 className="font-space text-lg sm:text-xl font-bold text-heading-custom mb-2">
                  Evaluate primary growth friction
                </h3>

                {/* Bottleneck radio cards */}
                <div className="space-y-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space mb-2">
                    What is your single biggest bottleneck right now? *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    {[
                      "Low Visibility & Search Ranking",
                      "High Ad Spend & Poor ROI",
                      "Low Website Conversion Rates",
                      "Unpredictable Sales Leads Pipeline"
                    ].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleInputChange("bottleneck", item)}
                        className={`p-3.5 sm:p-4 rounded-xl border text-left font-inter text-xs transition-all ${
                          formData.bottleneck === item
                            ? "bg-slate-900 border-slate-800 text-white font-bold shadow-md"
                            : "bg-black/[0.01] border-black/10 text-body-custom hover:border-black/20 font-medium"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  {errors.bottleneck && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.bottleneck}</p>
                  )}
                </div>

                {/* Staff size */}
                <div className="space-y-1.5 sm:space-y-2 pt-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                    Current Company Staff Size *
                  </label>
                  <select
                    value={formData.currentStaff}
                    onChange={(e) => handleInputChange("currentStaff", e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 bg-surface-card font-medium"
                  >
                    <option value="" disabled className="text-muted-custom">Select Scale</option>
                    <option value="1-10">1 - 10 employees</option>
                    <option value="11-50">11 - 50 employees</option>
                    <option value="51-200">51 - 200 employees</option>
                    <option value="200+">200+ Enterprise employees</option>
                  </select>
                  {errors.currentStaff && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.currentStaff}</p>
                  )}
                </div>

                <div className="pt-3 sm:pt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-4 py-2.5 text-xs font-semibold text-body-custom hover:text-heading-custom flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    onClick={nextStep}
                    className="w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-slate-900 rounded-full hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-all duration-200 btn-glow shadow-md"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-5 sm:space-y-6"
              >
                <h3 className="font-space text-lg sm:text-xl font-bold text-heading-custom mb-2">
                  Coordinates & Dispatch Instructions
                </h3>

                {/* Monthly Ad spend */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                    Monthly Advertising & Marketing Spend *
                  </label>
                  <select
                    value={formData.adSpend}
                    onChange={(e) => handleInputChange("adSpend", e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 bg-surface-card font-medium"
                  >
                    <option value="" disabled className="text-muted-custom">Select Range</option>
                    <option value="Under $1,000">Under $1,000 / mo</option>
                    <option value="$1,000 - $5,000">$1,000 - $5,000 / mo</option>
                    <option value="$5,000 - $20,000">$5,000 - $20,000 / mo</option>
                    <option value="$20,000+">$20,000+ / mo</option>
                  </select>
                  {errors.adSpend && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.adSpend}</p>
                  )}
                </div>

                {/* Business Email */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                    Business Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.email}</p>
                  )}
                </div>

                {/* Phone / WhatsApp */}
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. +1 555-0199"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                  />
                  {errors.phone && (
                    <p className="text-xs text-rose-600 font-medium font-inter">{errors.phone}</p>
                  )}
                </div>

                <div className="pt-3 sm:pt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-4 py-2.5 text-xs font-semibold text-body-custom hover:text-heading-custom flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    onClick={nextStep}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-slate-950 bg-secondary rounded-full hover:bg-secondary/90 flex items-center justify-center gap-2 transition-all duration-200 btn-glow shadow-md disabled:opacity-50 font-bold"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                        <span>Generating Report...</span>
                      </>
                    ) : (
                      <>
                        <span>Get My Free Growth Audit</span>
                        <Sparkles className="w-4 h-4 text-slate-950" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-6 sm:py-10 space-y-5 sm:space-y-6"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-secondary/15 border border-secondary/30 text-secondary flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom">
                    Diagnostic Queue Confirmed!
                  </h3>
                  <p className="text-xs sm:text-sm text-body-custom/80 leading-relaxed font-inter max-w-md mx-auto font-medium">
                    Thank you, <strong>{formData.companyName}</strong>. Our diagnostic system is scanning <strong>{formData.websiteUrl}</strong>. A senior strategist will review the report and send the PDF to <strong>{formData.email}</strong> within 1-2 hours.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black/[0.02] border border-black/5 text-xs text-body-custom/85 font-inter leading-relaxed max-w-md mx-auto text-left flex items-start gap-2.5 font-medium">
                  <Terminal className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <strong>Next Steps</strong>: Please check your email for instant calendar invites to discuss recovery roadmap milestones.
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </main>
  );
}

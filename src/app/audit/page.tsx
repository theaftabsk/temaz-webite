"use client";

import React, { useState } from "react";
import { z } from "zod";
import {
  Sparkles, ArrowRight, Cpu, CheckCircle2, ChevronLeft, Terminal,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import "./audit.css";

// Zod schemas for step validation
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

  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : step === 3 ? 90 : 100;

  return (
    <main className="ad-page">
      <Toaster position="top-right" theme="light" />

      {/* ══════════════════ HERO BANNER ══════════════════ */}
      <section className="ad-hero">
        <div className="ad-hero-orb ad-hero-orb-1" />
        <div className="ad-hero-orb ad-hero-orb-2" />

        <div className="ad-hero-inner">
          <motion.div
            className="ad-hero-eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Cpu className="w-3.5 h-3.5" />
            Interactive Diagnostic Panel
          </motion.div>

          <motion.h1
            className="ad-hero-h1"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Free Digital <span>Growth Audit</span>
          </motion.h1>

          <motion.p
            className="ad-hero-sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Analyze your current bottlenecks and estimate your pipeline recovery potential. Takes only 2 minutes.
          </motion.p>

          <motion.div
            className="ad-hero-stats"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
          >
            <div className="ad-hero-stat"><div className="ad-hero-stat-dot" /><span>3-Step Quick Audit</span></div>
            <div className="ad-hero-stat-sep" />
            <div className="ad-hero-stat"><div className="ad-hero-stat-dot" /><span>Instant Bottleneck Analysis</span></div>
            <div className="ad-hero-stat-sep" />
            <div className="ad-hero-stat"><div className="ad-hero-stat-dot" /><span>PDF Report Dispatched</span></div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ BODY ══════════════════ */}
      <div className="ad-body">

        {/* Progress Bar */}
        {step < 4 && (
          <div className="ad-progress-box">
            <div className="ad-progress-bar">
              <div className="ad-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="ad-progress-steps">
              <span className={step >= 1 ? "active" : ""}>1. Profile</span>
              <span className={step >= 2 ? "active" : ""}>2. Analysis</span>
              <span className={step >= 3 ? "active" : ""}>3. Contact</span>
            </div>
          </div>
        )}

        {/* Form Card */}
        <div className="ad-card">

          {step < 4 && (
            <div className="ad-card-step-badge">Step {step} of 3</div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="ad-card-h3">Let&apos;s start with your company profile</h3>

                {/* Company Name */}
                <div className="ad-form-group">
                  <label className="ad-label">Company / Organization Name *</label>
                  <input
                    type="text"
                    placeholder="Enter company name"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    className="ad-input"
                  />
                  {errors.companyName && <p className="ad-error-text">{errors.companyName}</p>}
                </div>

                {/* Website URL */}
                <div className="ad-form-group">
                  <label className="ad-label">Website URL *</label>
                  <input
                    type="text"
                    placeholder="https://example.com"
                    value={formData.websiteUrl}
                    onChange={(e) => handleInputChange("websiteUrl", e.target.value)}
                    className="ad-input"
                  />
                  {errors.websiteUrl && <p className="ad-error-text">{errors.websiteUrl}</p>}
                </div>

                {/* Industry */}
                <div className="ad-form-group">
                  <label className="ad-label">Target Domain / Industry *</label>
                  <select
                    value={formData.industry}
                    onChange={(e) => handleInputChange("industry", e.target.value)}
                    className="ad-select"
                  >
                    <option value="" disabled>Select Industry</option>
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
                  {errors.industry && <p className="ad-error-text">{errors.industry}</p>}
                </div>

                <div className="ad-actions">
                  <button onClick={nextStep} className="ad-btn-next">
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
              >
                <h3 className="ad-card-h3">Evaluate primary growth friction</h3>

                {/* Bottleneck Radio Cards */}
                <div className="ad-form-group">
                  <label className="ad-label" style={{ marginBottom: "0.5rem" }}>
                    What is your single biggest bottleneck right now? *
                  </label>
                  <div className="ad-bottleneck-grid">
                    {[
                      "Low Visibility & Search Ranking",
                      "High Ad Spend & Poor ROI",
                      "Low Website Conversion Rates",
                      "Unpredictable Sales Leads Pipeline",
                    ].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleInputChange("bottleneck", item)}
                        className={`ad-bottleneck-btn ${formData.bottleneck === item ? "selected" : ""}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  {errors.bottleneck && <p className="ad-error-text">{errors.bottleneck}</p>}
                </div>

                {/* Staff Size */}
                <div className="ad-form-group" style={{ marginTop: "1.25rem" }}>
                  <label className="ad-label">Current Company Staff Size *</label>
                  <select
                    value={formData.currentStaff}
                    onChange={(e) => handleInputChange("currentStaff", e.target.value)}
                    className="ad-select"
                  >
                    <option value="" disabled>Select Scale</option>
                    <option value="1-10">1 - 10 employees</option>
                    <option value="11-50">11 - 50 employees</option>
                    <option value="51-200">51 - 200 employees</option>
                    <option value="200+">200+ Enterprise employees</option>
                  </select>
                  {errors.currentStaff && <p className="ad-error-text">{errors.currentStaff}</p>}
                </div>

                <div className="ad-actions">
                  <button type="button" onClick={prevStep} className="ad-btn-back">
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button onClick={nextStep} className="ad-btn-next">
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
              >
                <h3 className="ad-card-h3">Coordinates &amp; Dispatch Instructions</h3>

                {/* Monthly Ad Spend */}
                <div className="ad-form-group">
                  <label className="ad-label">Monthly Advertising &amp; Marketing Spend *</label>
                  <select
                    value={formData.adSpend}
                    onChange={(e) => handleInputChange("adSpend", e.target.value)}
                    className="ad-select"
                  >
                    <option value="" disabled>Select Range</option>
                    <option value="Under $1,000">Under $1,000 / mo</option>
                    <option value="$1,000 - $5,000">$1,000 - $5,000 / mo</option>
                    <option value="$5,000 - $20,000">$5,000 - $20,000 / mo</option>
                    <option value="$20,000+">$20,000+ / mo</option>
                  </select>
                  {errors.adSpend && <p className="ad-error-text">{errors.adSpend}</p>}
                </div>

                {/* Business Email */}
                <div className="ad-form-group">
                  <label className="ad-label">Business Email Address *</label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="ad-input"
                  />
                  {errors.email && <p className="ad-error-text">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div className="ad-form-group">
                  <label className="ad-label">WhatsApp / Phone Number *</label>
                  <input
                    type="text"
                    placeholder="e.g. +1 555-0199"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="ad-input"
                  />
                  {errors.phone && <p className="ad-error-text">{errors.phone}</p>}
                </div>

                <div className="ad-actions">
                  <button type="button" onClick={prevStep} className="ad-btn-back">
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button onClick={nextStep} disabled={isSubmitting} className="ad-btn-next">
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>Generating Report...</span>
                      </>
                    ) : (
                      <>
                        <span>Get My Free Growth Audit</span>
                        <Sparkles className="w-4 h-4" />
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
                className="ad-success"
              >
                <div className="ad-success-icon">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                </div>

                <div>
                  <h3 className="ad-success-h3">Diagnostic Queue Confirmed!</h3>
                  <p className="ad-success-p" style={{ marginTop: "0.5rem" }}>
                    Thank you, <strong>{formData.companyName}</strong>. Our diagnostic system is scanning <strong>{formData.websiteUrl}</strong>. A senior strategist will review the report and send the PDF to <strong>{formData.email}</strong> within 1-2 hours.
                  </p>
                </div>

                <div className="ad-success-note">
                  <Terminal className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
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

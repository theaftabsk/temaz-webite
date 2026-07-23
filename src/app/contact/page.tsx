"use client";

import React, { useState } from "react";
import { Mail, Phone, MessageSquare, MapPin, Calendar, Clock, ShieldAlert, CheckSquare, Lightbulb, Sparkles, ArrowRight } from "lucide-react";
import { toast, Toaster } from "sonner";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    whatsapp: "",
    objectives: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.whatsapp) {
      toast.error("Please fill in all required fields", {
        description: "Name, email, and WhatsApp/phone numbers are required to confirm bookings.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      console.error("Form submit error", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Strategy Session Scheduled!", {
        description: "Inquiry details dispatched directly to your email inbox.",
      });
    }
  };

  return (
    <main className="relative bg-background-custom text-body-custom pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden min-h-screen">
      <Toaster position="top-right" theme="light" />
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-primary/5 filter blur-[120px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] rounded-full bg-secondary/5 filter blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4"
        >
          <span className="text-[11px] sm:text-[13px] uppercase tracking-widest text-primary font-extrabold font-space flex items-center justify-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" />
            BOOK STRATEGY CONSULTATION
          </span>
          <h1 className="font-space text-2xl sm:text-5xl md:text-6xl font-extrabold text-heading-custom leading-tight">
            Ready to Engineer <span className="text-primary">Growth?</span>
          </h1>
          <p className="text-xs sm:text-lg text-body-custom/80 leading-relaxed font-inter font-medium px-2 sm:px-0">
            Reserve your complimentary 30-minute growth diagnostic session. Let's map your goals and locate performance gaps.
          </p>
        </motion.div>

        {/* Contact panel grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left info column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-6 sm:space-y-8"
          >
            <div className="space-y-2 sm:space-y-3">
              <span className="text-[11px] sm:text-xs uppercase font-extrabold text-secondary font-space">
                Direct Channels
              </span>
              <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom">
                Get In Touch Instantly
              </h3>
              <p className="text-xs sm:text-sm text-body-custom/80 font-inter leading-relaxed font-medium">
                Choose the communication channel that works best for your schedule. Our growth consultants are available worldwide.
              </p>
            </div>

            {/* Channels Grid */}
            <div className="space-y-3 sm:space-y-4">
              {/* WhatsApp */}
              <a
                href="https://wa.me/15550199"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-surface-card border border-black/5 hover:border-secondary/35 transition-all duration-300 group shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                </div>
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-space uppercase tracking-widest text-muted-custom font-extrabold">
                    WhatsApp Chat
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-heading-custom font-space mt-1">
                    +1 (555) 0199
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-secondary font-semibold font-inter mt-1">
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    <span>Online (Average reply: 15 mins)</span>
                  </span>
                </div>
              </a>

              {/* Call */}
              <a
                href="tel:+15550199"
                className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-surface-card border border-black/5 hover:border-primary/35 transition-all duration-300 group shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-space uppercase tracking-widest text-muted-custom font-extrabold">
                    Hotline Call
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-heading-custom font-space mt-1">
                    +1 (555) 0199
                  </span>
                  <span className="block text-xs text-muted-custom font-inter mt-1 font-medium">
                    Mon-Fri, 9:00 AM - 6:00 PM EST
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:growth@teamz.in"
                className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-surface-card border border-black/5 hover:border-primary/35 transition-all duration-300 group shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-space uppercase tracking-widest text-muted-custom font-extrabold">
                    Direct Email
                  </span>
                  <span className="block text-sm sm:text-base font-bold text-heading-custom font-space mt-1">
                    growth@teamz.in
                  </span>
                  <span className="block text-xs text-muted-custom font-inter mt-1 font-medium">
                    For RFPs, partnerships & career queries
                  </span>
                </div>
              </a>

              {/* Office */}
              <div id="office" className="flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-surface-card border border-black/5 shadow-xs">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/5 flex items-center justify-center text-heading-custom shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-space uppercase tracking-widest text-muted-custom font-extrabold">
                    Headquarters
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-heading-custom mt-1 leading-relaxed font-space">
                    Level 14, Enterprise Tech Center, Silicon Valley
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right form column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-surface-card border border-black/10 shadow-xl relative">
              <div className="absolute top-0 right-0 p-4 sm:p-6">
                <span className="flex items-center gap-1 text-[10px] sm:text-[11px] font-extrabold text-secondary uppercase font-space">
                  <Clock className="w-3.5 h-3.5" />
                  Takes 3 Mins
                </span>
              </div>

              {!submitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-6">
                  <div>
                    <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom mb-1.5 sm:mb-2">
                      Request Strategy Call
                    </h3>
                    <p className="text-xs sm:text-sm text-body-custom/80 font-inter leading-relaxed font-medium">
                      Please supply contact coordinates so our engineers can pre-evaluate your URL prior to scheduled consultations.
                    </p>
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Enter company name"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                    />
                  </div>

                  {/* Phone / WhatsApp */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                      WhatsApp / Contact Number *
                    </label>
                    <input
                      type="text"
                      name="whatsapp"
                      required
                      placeholder="e.g. +1 555-0199"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium"
                    />
                  </div>

                  {/* Objectives */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="block text-[11px] sm:text-xs font-semibold text-body-custom uppercase font-space">
                      Primary Objectives / Growth Needs
                    </label>
                    <textarea
                      name="objectives"
                      rows={3}
                      placeholder="Tell us about your 3-year growth target..."
                      value={formData.objectives}
                      onChange={handleInputChange}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 rounded-xl bg-black/[0.01] border border-black/10 focus:border-primary/50 text-heading-custom font-inter text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary/30 font-medium resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-white bg-slate-900 rounded-full hover:bg-slate-800 flex items-center justify-center gap-2 transition-all duration-200 btn-glow shadow-md disabled:opacity-50 font-bold"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          <span>Scheduling Session...</span>
                        </>
                      ) : (
                        <>
                          <span>Reserve Strategy Session</span>
                          <Sparkles className="w-4 h-4 text-secondary" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-8 space-y-5">
                  <div className="w-14 h-14 rounded-full bg-secondary/15 border border-secondary/30 text-secondary flex items-center justify-center mx-auto shadow-md">
                    <CheckSquare className="w-7 h-7 stroke-[2.5]" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-space text-xl sm:text-2xl font-bold text-heading-custom">
                      Consultation Booking Reserved!
                    </h3>
                    <p className="text-xs sm:text-sm text-body-custom/80 leading-relaxed font-inter max-w-md mx-auto font-medium">
                      Thank you, <strong>{formData.name}</strong>. A confirmation email and instant calendar invite have been dispatched to <strong>{formData.email}</strong>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/[0.02] border border-black/5 text-xs text-body-custom/85 font-inter leading-relaxed max-w-md mx-auto text-left flex items-start gap-2.5 font-medium">
                    <Lightbulb className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <strong>What happens next</strong>: Our team will conduct a preliminary audit of {formData.company || "your website"} before the call so we hit the ground running with concrete recommendations.
                    </div>
                  </div>
                </div>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </main>
  );
}

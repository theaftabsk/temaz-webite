"use client";

import React, { useState } from "react";
import {
  Mail, Phone, MessageSquare, Calendar, Clock,
  CheckSquare, Lightbulb, Sparkles,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { motion } from "framer-motion";
import "./contact.css";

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

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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
    <main className="ct-page">
      <Toaster position="top-right" theme="light" />

      {/* ══════════════════ HERO BANNER ══════════════════ */}
      <section className="ct-hero">
        <div className="ct-hero-orb ct-hero-orb-1" />
        <div className="ct-hero-orb ct-hero-orb-2" />

        <div className="ct-hero-inner">
          <motion.div
            className="ct-hero-eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Strategy Consultation
          </motion.div>

          <motion.h1
            className="ct-hero-h1"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Ready to Engineer <span>Growth?</span>
          </motion.h1>

          <motion.p
            className="ct-hero-sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Reserve your complimentary 30-minute growth diagnostic session. Let&apos;s map your goals and locate performance gaps.
          </motion.p>

          <motion.div
            className="ct-hero-stats"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
          >
            <div className="ct-hero-stat"><div className="ct-hero-stat-dot" /><span>Free 30-Min Call</span></div>
            <div className="ct-hero-stat-sep" />
            <div className="ct-hero-stat"><div className="ct-hero-stat-dot" /><span>No Obligation</span></div>
            <div className="ct-hero-stat-sep" />
            <div className="ct-hero-stat"><div className="ct-hero-stat-dot" /><span>Pre-Call Web Audit</span></div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════ BODY GRID ══════════════════ */}
      <div className="ct-body">
        <div className="ct-grid">

          {/* LEFT CHANNELS SIDEBAR */}
          <motion.div
            className="ct-channels"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div>
              <span className="ct-sec-label">Direct Channels</span>
              <h3 className="ct-sec-h3">Get In Touch Instantly</h3>
              <p className="ct-sec-p">
                Choose the communication channel that works best for your schedule. Our growth consultants are available worldwide.
              </p>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918810418647"
              target="_blank"
              rel="noreferrer"
              className="ct-channel-card"
            >
              <div className="ct-channel-icon green">
                <MessageSquare className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="ct-channel-tag">WhatsApp Chat</span>
                <span className="ct-channel-val">+91 88104 18647</span>
                <span className="ct-channel-sub">
                  <span className="ct-pulse-dot" />
                  Online (Average reply: 15 mins)
                </span>
              </div>
            </a>

            {/* Call */}
            <a href="tel:+918810418647" className="ct-channel-card">
              <div className="ct-channel-icon blue">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="ct-channel-tag">Hotline Call</span>
                <span className="ct-channel-val">+91 88104 18647</span>
                <span className="ct-channel-sub">Mon-Fri, 9:00 AM - 6:00 PM IST</span>
              </div>
            </a>

            {/* Email */}
            <a href="mailto:info@teamz.in" className="ct-channel-card">
              <div className="ct-channel-icon purple">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="ct-channel-tag">Direct Email</span>
                <span className="ct-channel-val">info@teamz.in</span>
                <span className="ct-channel-sub">For RFPs, partnerships &amp; career queries</span>
              </div>
            </a>
          </motion.div>

          {/* RIGHT FORM PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="ct-form-panel">
              <div className="ct-form-badge">
                <Clock className="w-3.5 h-3.5" />
                Takes 3 Mins
              </div>

              {!submitted ? (
                <div>
                  <h3 className="ct-form-title">Request Strategy Call</h3>
                  <p className="ct-form-desc">
                    Please supply contact coordinates so our engineers can pre-evaluate your URL prior to scheduled consultations.
                  </p>

                  <form onSubmit={handleFormSubmit} className="ct-form">

                    {/* Name */}
                    <div className="ct-field-group">
                      <label className="ct-label">Your Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Enter name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="ct-input"
                      />
                    </div>

                    {/* Company */}
                    <div className="ct-field-group">
                      <label className="ct-label">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        placeholder="Enter company name"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="ct-input"
                      />
                    </div>

                    {/* Email */}
                    <div className="ct-field-group">
                      <label className="ct-label">Business Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="ct-input"
                      />
                    </div>

                    {/* WhatsApp */}
                    <div className="ct-field-group">
                      <label className="ct-label">WhatsApp / Contact Number *</label>
                      <input
                        type="text"
                        name="whatsapp"
                        required
                        placeholder="e.g. +1 555-0199"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        className="ct-input"
                      />
                    </div>

                    {/* Objectives */}
                    <div className="ct-field-group">
                      <label className="ct-label">Primary Objectives / Growth Needs</label>
                      <textarea
                        name="objectives"
                        rows={3}
                        placeholder="Tell us about your 3-year growth target..."
                        value={formData.objectives}
                        onChange={handleInputChange}
                        className="ct-textarea"
                      />
                    </div>

                    <div style={{ paddingTop: "0.5rem" }}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="ct-submit-btn"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                            <span>Scheduling Session...</span>
                          </>
                        ) : (
                          <>
                            <span>Reserve Strategy Session</span>
                            <Sparkles className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </div>
              ) : (
                <div className="ct-success-box">
                  <div className="ct-success-icon">
                    <CheckSquare className="w-7 h-7 stroke-[2.5]" />
                  </div>

                  <div>
                    <h3 className="ct-success-h3">Consultation Booking Reserved!</h3>
                    <p className="ct-success-p" style={{ marginTop: "0.5rem" }}>
                      Thank you, <strong>{formData.name}</strong>. A confirmation email and instant calendar invite have been dispatched to <strong>{formData.email}</strong>.
                    </p>
                  </div>

                  <div className="ct-success-note">
                    <Lightbulb className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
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

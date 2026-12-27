"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Custom Software Development",
    description: "",
    budget: "",
    timeline: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.description.trim()) {
      toast.error("Please fill in your name, email, phone, and project description.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit enquiry");
      }

      setSubmitted(true);
      toast.success("Your project enquiry has been received.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center space-y-4 shadow-xs">
        <div className="w-14 h-14 rounded-full bg-[#EAF4FC] text-[#368BD0] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-[#10233E]">
          Thank You, {form.name}. Your Project Enquiry Is Received.
        </h3>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
          We have received your details for <strong>{form.service}</strong>. Our team will review your requirements and reach out to you at <strong>{form.email}</strong> or <strong>{form.phone}</strong>.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: "",
                company: "",
                email: "",
                phone: "",
                service: "Custom Software Development",
                description: "",
                budget: "",
                timeline: "",
              });
            }}
            className="text-sm font-semibold text-[#368BD0] hover:text-[#10233E] transition-colors"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold text-[#10233E] mb-1.5">
            Name <span className="text-[#368BD0]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-xs font-semibold text-[#10233E] mb-1.5">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Company or organisation"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-[#10233E] mb-1.5">
            Email <span className="text-[#368BD0]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-[#10233E] mb-1.5">
            Phone <span className="text-[#368BD0]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-xs font-semibold text-[#10233E] mb-1.5">
          Service Required <span className="text-[#368BD0]">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
        >
          <option value="Custom Software Development">Custom Software Development</option>
          <option value="UI/UX Design">UI/UX Design</option>
          <option value="App Development">App Development</option>
          <option value="Not sure yet — let's discuss">Not sure yet — let&apos;s discuss</option>
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-xs font-semibold text-[#10233E] mb-1.5">
          Project Description <span className="text-[#368BD0]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          value={form.description}
          onChange={handleChange}
          placeholder="Tell us about your idea, business requirements, or the problem you want to solve..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="budget" className="block text-xs font-semibold text-[#10233E] mb-1.5">
            Budget Range <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            value={form.budget}
            onChange={handleChange}
            placeholder="e.g. Flexible / To be discussed"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
          />
        </div>

        <div>
          <label htmlFor="timeline" className="block text-xs font-semibold text-[#10233E] mb-1.5">
            Expected Timeline <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <input
            id="timeline"
            name="timeline"
            type="text"
            value={form.timeline}
            onChange={handleChange}
            placeholder="e.g. 1–3 months"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#368BD0] text-sm text-[#10233E]"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#10233E] hover:bg-[#1A3358] disabled:opacity-60 text-white font-semibold text-base transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          <>
            Discuss Your Project
            <ArrowRight className="w-4 h-4 text-[#368BD0]" />
          </>
        )}
      </button>
    </form>
  );
}

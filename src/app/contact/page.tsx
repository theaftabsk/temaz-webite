import type { Metadata } from "next";
import { Mail, MessageCircle, CheckCircle2 } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact TEAMZ — Discuss Your Project",
  description:
    "Tell us what you want to create. Discuss your custom software, UI/UX design, or mobile app development project with TEAMZ.",
};

export default function ContactPage() {
  return (
    <main className="bg-white text-[#10233E]">
      {/* Hero */}
      <section className="bg-[#10233E] text-white pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#368BD0]/20 text-[#EAF4FC] border border-[#368BD0]/30">
            Contact Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Discuss Your Project
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tell us what you want to create. Let&apos;s explore the right digital solution for your business.
          </p>
        </div>
      </section>

      {/* Form & Direct Contact */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
              <h2 className="text-xl font-bold text-[#10233E]">
                What Happens Next?
              </h2>
              <div className="space-y-3.5">
                {[
                  "We review your project requirements and business goals.",
                  "We schedule a discovery conversation to clarify scope and priorities.",
                  "We outline the recommended approach across design and development.",
                ].map((step) => (
                  <div key={step} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#368BD0] shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#10233E] text-white rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-white">Direct Contact</h3>
              <p className="text-sm text-slate-300">
                Prefer to reach out directly? Connect with us via email or WhatsApp.
              </p>
              <div className="space-y-3 pt-1">
                <a
                  href="mailto:info@teamz.in"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 border border-white/10 hover:border-[#368BD0]/60 text-sm text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#368BD0] shrink-0" />
                  <span>info@teamz.in</span>
                </a>
                <a
                  href="https://wa.me/918810418647"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 border border-white/10 hover:border-[#368BD0]/60 text-sm text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#368BD0] shrink-0" />
                  <span>+91 88104 18647</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}

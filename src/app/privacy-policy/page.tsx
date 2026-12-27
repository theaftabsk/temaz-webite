import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for TEAMZ (www.teamz.in).",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white text-[#10233E] py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10233E]">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500">
          Website: www.teamz.in | Contact: info@teamz.in
        </p>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            TEAMZ respects your privacy and is committed to protecting the personal and business information you share when visiting our website or submitting a project enquiry.
          </p>
          <h2 className="text-lg font-bold text-[#10233E] pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you submit an enquiry through our Contact page, we collect the details you provide, such as your name, company name, email address, phone number, selected service, project description, and optional budget or timeline preferences.
          </p>
          <h2 className="text-lg font-bold text-[#10233E] pt-2">
            2. How We Use Information
          </h2>
          <p>
            We use this information solely to respond to your project enquiry, understand your business requirements, and communicate with you regarding potential digital product development services. We do not sell or rent your contact information to third parties.
          </p>
          <h2 className="text-lg font-bold text-[#10233E] pt-2">
            3. Contact Us
          </h2>
          <p>
            If you have questions about this Privacy Policy or wish to request updates or deletion of your enquiry details, please contact us at info@teamz.in.
          </p>
        </div>
      </div>
    </main>
  );
}

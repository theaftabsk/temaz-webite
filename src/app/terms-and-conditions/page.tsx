import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and Conditions for using the TEAMZ website (www.teamz.in).",
};

export default function TermsPage() {
  return (
    <main className="bg-white text-[#10233E] py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10233E]">
          Terms and Conditions
        </h1>
        <p className="text-sm text-slate-500">
          Website: www.teamz.in | Contact: info@teamz.in
        </p>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            By accessing and using www.teamz.in, you agree to comply with these Terms and Conditions.
          </p>
          <h2 className="text-lg font-bold text-[#10233E] pt-2">
            1. Website Content &amp; Concept Demonstrations
          </h2>
          <p>
            All copy, brand marks, interface mockups, and concept demonstrations displayed on this website are provided for informational purposes to illustrate TEAMZ&apos;s capabilities in custom software development, UI/UX design, and app development. Concept demonstrations represent illustrative product designs and are clearly labelled as such.
          </p>
          <h2 className="text-lg font-bold text-[#10233E] pt-2">
            2. Project Engagements
          </h2>
          <p>
            Submitting a project enquiry through our website does not constitute a binding agreement. All software development, UI/UX design, and app development engagements are governed by a separate written scope, timeline, and service agreement between TEAMZ and the client.
          </p>
          <h2 className="text-lg font-bold text-[#10233E] pt-2">
            3. Contact
          </h2>
          <p>
            For any questions regarding these Terms and Conditions, please contact info@teamz.in.
          </p>
        </div>
      </div>
    </main>
  );
}

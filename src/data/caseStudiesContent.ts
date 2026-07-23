export interface CaseStudy {
  id: string;
  clientName: string;
  category: string; // Healthcare, Education, Manufacturing, Retail, Real Estate, B2B, D2C
  summary: string;
  impactMetrics: { value: string; label: string }[];
  problem: string;
  strategy: string;
  execution: string[];
  result: string;
  tags: string[];
}

export const caseStudiesContent: CaseStudy[] = [
  {
    id: "medplus-growth",
    clientName: "Apex Healthcare Clinic Network",
    category: "Healthcare",
    summary: "Refactored client acquisition pathways and integrated WhatsApp automation, scaling qualified consults by 240%.",
    impactMetrics: [
      { value: "+240%", label: "Inbound Bookings" },
      { value: "-45%", label: "Cost Per Patient" }
    ],
    problem: "Apex Clinic Network had inconsistent online search visibility, leading to high dependence on expensive offline aggregator fees. Their front-office desk was overwhelmed by manual calls, leading to a high rate of missed patient bookings.",
    strategy: "Create an authoritative local SEO framework combined with targeted search ads targeting high-intent medical queries, coupled with a customized, automated patient routing funnel on WhatsApp.",
    execution: [
      "Designed and launched mobile-first landing pages matching HIPAA compliance guidelines.",
      "Optimized Google Business Profiles for 12 local clinic areas, improving map rankings.",
      "Deployed automated patient triage and booking chatbots via the WhatsApp Business API.",
      "Activated localized Google Search Ads targeting critical medical procedures."
    ],
    result: "Apex Clinic Network saw patient consulting appointments scale by 240% within 4 months, alongside a 45% reduction in digital acquisition costs. Front-office phone load decreased by 35% through automatic bookings.",
    tags: ["SEO", "Google Ads", "WhatsApp Automation"]
  },
  {
    id: "educore-platform",
    clientName: "EduCore Institute of Higher Education",
    category: "Education",
    summary: "Built a structured digital acquisition funnel that increased direct student enrollment applications by 180%.",
    impactMetrics: [
      { value: "+180%", label: "Direct Applications" },
      { value: "4.2x", label: "Marketing ROI" }
    ],
    problem: "EduCore relied on third-party educational consultants and random social postings, resulting in inconsistent admission rates, high cost-per-lead, and poor brand differentiation from rival academies.",
    strategy: "Reposition the institute as an elite center of vocational excellence through targeted LinkedIn & Meta branding campaigns, backed by a custom, CRM-integrated application scoring system.",
    execution: [
      "Re-engineered corporate admission site targeting speed, mobile responsiveness, and clean UI/UX.",
      "Created structured video campaigns showing student success stories and campus highlights.",
      "Configured HubSpot CRM workflows to automatically follow up with candidates via email and SMS.",
      "Ran LinkedIn ads targeting parents and prospective students in key regions."
    ],
    result: "Direct applications increased by 180% year-over-year. The marketing efficiency index scaled to 4.2x ROI, and lead-to-enrollment ratios improved by 22%.",
    tags: ["Websites", "LinkedIn Ads", "CRM Automation"]
  },
  {
    id: "steelkraft-b2b",
    clientName: "SteelKraft Heavy Industrial Equipment",
    category: "Manufacturing",
    summary: "Developed a global GTM strategy and corporate portal, delivering over $1.2M in qualified international B2B sales pipeline.",
    impactMetrics: [
      { value: "$1.2M+", label: "New Pipeline" },
      { value: "12+", label: "Global Distributors Won" }
    ],
    problem: "SteelKraft, an established manufacturer of processing machinery, wanted to expand globally but lacked digital visibility, relying on outdated catalogs and manual trade shows to capture foreign distribution partners.",
    strategy: "Launch a comprehensive global search SEO campaign and an interactive multi-language corporate site displaying product specs, combined with outbound B2B lead generation targeting global procurement officers.",
    execution: [
      "Built an enterprise corporate catalog portal with full product spec filtering and interactive 3D mockups.",
      "Executed search engine optimization (SEO) targeting high-value industrial keywords.",
      "Launched LinkedIn lead generation and email outreach campaigns targeting global sourcing managers.",
      "Constructed a custom ROI calculator helping buyers estimate payback times directly on the site."
    ],
    result: "Secured over $1.2M in qualified international sales pipelines within 6 months, successfully onboarding 12 new premium global distributors.",
    tags: ["Strategy", "Websites", "SEO", "B2B Outreach"]
  },
  {
    id: "luxe-retail",
    clientName: "LuxeDecor Home Living Brand",
    category: "Retail",
    summary: "Scaled direct-to-consumer (D2C) store revenue by 320% using Meta Ads and remarketing pipelines.",
    impactMetrics: [
      { value: "320%", label: "D2C Revenue Growth" },
      { value: "3.8x", label: "Average ROAS" }
    ],
    problem: "LuxeDecor wanted to scale their e-commerce store but struggled with low average order value (AOV), expensive ad retargeting, and high cart abandonment rates on their legacy shop layout.",
    strategy: "Redesign the e-commerce purchase journey, optimize product descriptions for SEO, and initiate a multi-tier Meta funnel targeting high-LTV home decor buyers.",
    execution: [
      "Replaced their slow Shopify theme with a highly optimized, custom headless Storefront UI.",
      "Integrated post-purchase upsells and email/WhatsApp recovery sequences for abandoned carts.",
      "Launched target acquisition campaigns using UGC (User Generated Content) video ads on Instagram.",
      "Implemented a dynamic product feed retargeting campaign."
    ],
    result: "D2C e-commerce sales scaled by 320% in 90 days. Average ROAS rose to 3.8x, and cart abandonment reduced from 76% to 48%.",
    tags: ["E-commerce", "Meta Ads", "Email Automation"]
  },
  {
    id: "metro-heights",
    clientName: "MetroHeights Premium Residences",
    category: "Real Estate",
    summary: "Captured over 850 high-net-worth real estate buyers via hyper-targeted local campaigns and CRM funneling.",
    impactMetrics: [
      { value: "850+", label: "HNW Leads" },
      { value: "62%", label: "Lead-to-Site Visit Ratio" }
    ],
    problem: "MetroHeights faced high competition in premium housing, getting generic inquiries from real estate aggregator sites that rarely converted into actual home buyers.",
    strategy: "Build high-end, visual landing pages for single projects, running localized, geotargeted advertising campaigns filtering for household income levels, paired with direct CRM callback routing.",
    execution: [
      "Developed premium, visual-heavy microsites containing immersive video renders.",
      "Configured Facebook Lead Ads and Google Search ads targeting specific upscale neighborhoods.",
      "Integrated dynamic call routing pushing leads instantly to sales reps' mobile phones.",
      "Automated WhatsApp catalog deliveries showing structural plans."
    ],
    result: "Acquired 850+ premium leads, achieving a 62% lead-to-site-visit ratio, leading to the sale of 45 luxury properties within 5 months.",
    tags: ["Lead Gen", "Landing Pages", "WhatsApp API"]
  }
];

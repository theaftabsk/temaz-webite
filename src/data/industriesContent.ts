export interface IndustryDetail {
  slug: string;
  title: string;
  icon: string;
  targetAudience: string;
  painPoints: string[];
  teamzSolutions: string[];
  seoKeywords: string[];
  metricsSummary: string;
}

export const industriesContent: IndustryDetail[] = [
  {
    slug: "startups",
    title: "Startups & Scaleups",
    icon: "Rocket",
    targetAudience: "Venture-backed or ambitious bootstrapped startups seeking rapid traction.",
    painPoints: [
      "Struggling to find Product-Market Fit.",
      "High CAC (Customer Acquisition Cost) burning capital.",
      "Lacking in-house engineering and marketing resources.",
      "Unclear brand positioning against legacy giants."
    ],
    teamzSolutions: [
      "Rapid Go-To-Market (GTM) strategy execution.",
      "Optimized landing page UI/UX to maximize sign-ups.",
      "Hyper-targeted ad campaigns to lower initial CAC.",
      "Custom analytics pipelines to track active user retention."
    ],
    seoKeywords: ["startup growth marketing", "startups digital marketing agency", "GTM strategy services"],
    metricsSummary: "Target metric: 3x signups and sub-second landing page speed."
  },
  {
    slug: "msmes",
    title: "MSMEs & Local Brands",
    icon: "Store",
    targetAudience: "Micro, small, and medium businesses looking to transition from offline to online channels.",
    painPoints: [
      "Dependence on third-party aggregators and local foot traffic.",
      "Outdated or non-responsive websites that turn off buyers.",
      "Wasting marketing budget on generic local advertisements.",
      "Manual processes slowing down customer responses."
    ],
    teamzSolutions: [
      "Affordable, high-performing corporate websites.",
      "Local SEO maps optimization to dominate nearby search rankings.",
      "WhatsApp automated replies to handle inquiries instantly.",
      "Simple, direct local Google and Meta lead ads."
    ],
    seoKeywords: ["msme digital marketing", "small business website developer", "local SEO agency"],
    metricsSummary: "Target metric: +150% localized inquiries within 90 days."
  },
  {
    slug: "manufacturers",
    title: "Manufacturers & Industrial Brands",
    icon: "Factory",
    targetAudience: "Industrial manufacturers seeking global B2B contracts and distributor onboarding.",
    painPoints: [
      "Outdated digital catalogs that fail to display product specs.",
      "Difficulty connecting directly with corporate procurement managers.",
      "Relying on expensive, offline trade show events for leads.",
      "Long sales cycles with no automated lead nurturing."
    ],
    teamzSolutions: [
      "Dynamic B2B catalog websites with technical specification filters.",
      "Targeted LinkedIn search campaigns focusing on purchasing managers.",
      "Global Search Engine Optimization targeting specific industrial parts.",
      "Automated email sequences keeping prospects engaged over long sales cycles."
    ],
    seoKeywords: ["manufacturing B2B marketing", "industrial website development", "B2B manufacturing leads"],
    metricsSummary: "Target metric: +200% international distributor inquiries."
  },
  {
    slug: "healthcare",
    title: "Healthcare & Clinic Networks",
    icon: "Stethoscope",
    targetAudience: "Hospitals, specialist clinics, diagnostic chains, and medical practices.",
    painPoints: [
      "High patient acquisition costs on aggregator systems.",
      "Front desk phone lines clogged by basic appointment inquiries.",
      "Poor ranking for local clinic search terms.",
      "Patient churn due to friction in booking appointments."
    ],
    teamzSolutions: [
      "HIPAA-compliant, high-speed clinic locator sites.",
      "High-intent Search Ads targeting specific treatment keywords.",
      "WhatsApp Business API integration for automatic appointment scheduling.",
      "Patient education content strategy to build clinical trust."
    ],
    seoKeywords: ["healthcare marketing agency", "medical clinic website builder", "local SEO for doctors"],
    metricsSummary: "Target metric: -40% booking costs, +240% direct clinic appointments."
  },
  {
    slug: "education",
    title: "Educational Institutions",
    icon: "GraduationCap",
    targetAudience: "Colleges, training centers, academies, and private schools.",
    painPoints: [
      "High acquisition costs through offline student fairs.",
      "Manual sorting of non-qualified student inquiries.",
      "Inability to showcase campus benefits effectively online.",
      "Low lead-to-enrollment conversion rates."
    ],
    teamzSolutions: [
      "Engaging landing pages and virtual tour structures.",
      "Lead generation ads paired with automated candidate qualification criteria.",
      "CRM scoring models helping admissions prioritize hot leads.",
      "Automated multi-channel follow-ups (Email/WhatsApp) to drive campus visits."
    ],
    seoKeywords: ["education digital marketing", "college admission leads", "marketing for schools"],
    metricsSummary: "Target metric: +180% Direct applications, +25% enrollment rate."
  },
  {
    slug: "real-estate",
    title: "Real Estate & Developers",
    icon: "Building2",
    targetAudience: "Property developers, brokers, and commercial leasing firms.",
    painPoints: [
      "Aggregators selling the same leads to multiple competing brokers.",
      "High volumes of junk leads wasting sales agents' callback hours.",
      "Lack of premium digital showcase assets for luxury listings.",
      "Low site-visit booking numbers."
    ],
    teamzSolutions: [
      "Custom project microsites highlighting specs and VR renders.",
      "Geotargeted advertising targeting high-net-worth brackets.",
      "Instant WhatsApp CRM push, routing leads to representatives in real-time.",
      "Interactive WhatsApp brochures delivered automatically."
    ],
    seoKeywords: ["real estate marketing agency", "luxury property lead generation", "real estate landing pages"],
    metricsSummary: "Target metric: 60%+ lead-to-site-visit conversion rate."
  },
  {
    slug: "retail",
    title: "Retail & E-commerce",
    icon: "ShoppingBag",
    targetAudience: "Consumer product brands, retail stores, and online stores.",
    painPoints: [
      "High cart abandonment rates on checkout channels.",
      "Poor search engine rankings for core search product terms.",
      "Inefficient ad retargeting wasting advertising budgets.",
      "Low customer repeat purchase rates."
    ],
    teamzSolutions: [
      "Custom, lightning-fast Next.js e-commerce storefronts.",
      "Abandoned cart recovery sequences using automated WhatsApp & email triggers.",
      "Targeted Meta Ads utilizing custom video assets.",
      "Loyalty and repeat purchase email flows based on client history."
    ],
    seoKeywords: ["ecommerce marketing agency", "D2C growth partner", "Shopify custom web design"],
    metricsSummary: "Target metric: 3.8x ad return (ROAS) and 30%+ recovered carts."
  },
  {
    slug: "b2b-companies",
    title: "B2B Companies",
    icon: "Briefcase",
    targetAudience: "SaaS providers, consulting agencies, and logistics/corporate services.",
    painPoints: [
      "Struggling to attract high-ticket enterprise contracts.",
      "Inbound website forms generating low-quality leads.",
      "Lacking clear thought leadership positioning.",
      "Manual sales pipeline processes leading to cold accounts."
    ],
    teamzSolutions: [
      "LinkedIn outreach automation and target accounts strategy.",
      "Frictionless booking pages with custom pre-qualification filters.",
      "Thought-leadership content publishing on LinkedIn and corporate blogs.",
      "Integrated CRM dashboards tracing the complete customer pipeline."
    ],
    seoKeywords: ["B2B lead generation agency", "B2B digital marketing services", "LinkedIn lead generation"],
    metricsSummary: "Target metric: 3.5x sales pipeline acceleration."
  }
];

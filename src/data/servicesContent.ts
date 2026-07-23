export interface ServiceDetail {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  overview: string;
  benefits: string[];
  features: string[];
  process: string[];
  deliverables: string[];
  faq: { question: string; answer: string }[];
  cta: string;
}

export const servicesContent: ServiceDetail[] = [
  {
    slug: "strategy",
    title: "Strategy & Consulting",
    icon: "TrendingUp",
    tagline: "Aligning business potential with category leadership.",
    overview: "Every successful business transformation starts with a strategic roadmap. We don't guess; we run deep-dive audits, examine target audiences, map competitor strategies, and design actionable blueprints engineered for scalable revenue expansion.",
    benefits: [
      "Clarity on high-yield customer acquisition channels.",
      "Sustainable competitive positioning in your market.",
      "Clear, actionable transformation milestones for the next 3 years."
    ],
    features: [
      "Digital Transformation Roadmap",
      "Competitive Intelligence Mapping",
      "Brand Positioning Strategy",
      "Go-To-Market (GTM) Strategy",
      "Marketing consulting & ROI Modeling"
    ],
    process: [
      "Audit of all existing assets and metrics",
      "Competitor and target demographic mapping",
      "Co-creation workshops to align on 3-year objectives",
      "Execution blueprint delivery with resource planning"
    ],
    deliverables: [
      "Comprehensive Market Research Report",
      "Interactive Digital Transformation Playbook",
      "Marketing Budget Allocation Matrix",
      "GTM Launch Timeline"
    ],
    faq: [
      {
        question: "Why do you emphasize strategy before execution?",
        answer: "Without a clear strategy, marketing is just guesswork. We ensure that every rupee spent on advertising or development supports long-term business goals, saving you from expensive trial-and-error."
      },
      {
        question: "How long does the initial consultation roadmap take?",
        answer: "A standard digital transformation strategy takes 2 to 4 weeks to thoroughly research, align, and present."
      }
    ],
    cta: "Request a Custom Strategic Consultation"
  },
  {
    slug: "branding",
    title: "Branding & Corporate Identity",
    icon: "Layers",
    tagline: "Build a brand that commands attention, trust, and premium pricing.",
    overview: "Branding is how your business looks, speaks, and feels to the world. We design enterprise brand identities that command trust, distinguish you from competitors, and turn target consumers into brand advocates.",
    benefits: [
      "Distinguish your business from generic competitors.",
      "Command premium pricing through high-trust visual presence.",
      "Unified design language across all client touchpoints."
    ],
    features: [
      "Brand Identity Systems",
      "Corporate Logo & Style Guides",
      "Brand Voice & Positioning Guidelines",
      "Corporate Presentations & Pitch Decks",
      "Sales Collateral Design"
    ],
    process: [
      "Brand discovery workshop and values mapping",
      "Mood boarding & concept iteration",
      "Typography, color theory selection, and logo creation",
      "Style guide asset export & collateral layout creation"
    ],
    deliverables: [
      "High-resolution vector assets of all logo variations",
      "Brand Guidelines documentation (PDF)",
      "Ready-to-use Corporate Presentation Template (PPT/Figma)",
      "Business cards & letterhead assets"
    ],
    faq: [
      {
        question: "Do you design logos alone, or complete brand packages?",
        answer: "We focus on building comprehensive brand identity systems. A logo is just one part of how your brand is perceived; colors, fonts, messaging, and layout elements compile the full experience."
      },
      {
        question: "Can you help update an existing legacy brand?",
        answer: "Yes, we specialize in corporate re-branding. We preserve your existing brand equity while modernizing visual aspects to match today's digital design expectations."
      }
    ],
    cta: "Transform Your Brand Identity Today"
  },
  {
    slug: "website-development",
    title: "Website Development & UI/UX",
    icon: "Laptop",
    tagline: "Your high-converting digital storefront.",
    overview: "A great website is your 24/7 sales engine. We don't build generic templates. We write premium custom code, optimize user journeys (UI/UX), and align layout structures to convert anonymous visitors into qualified leads.",
    benefits: [
      "Sub-second load speeds optimizing mobile conversion.",
      "Custom, interactive layouts tailored to your unique sales funnel.",
      "SEO-friendly core code structures yielding higher Google ranks."
    ],
    features: [
      "Corporate Next.js Websites",
      "High-Converting Landing Pages",
      "Robust E-commerce Platforms",
      "Custom UI/UX Prototypes & Figma Designs",
      "Page Speed & Core Web Vitals Optimization"
    ],
    process: [
      "Wireframing & user flow path mapping",
      "High-fidelity UI designing in Figma",
      "Responsive front-end coding & CMS/backend hookups",
      "Lighthouse optimization & cross-device QA testing"
    ],
    deliverables: [
      "Fully responsive production-ready website source code",
      "Figma design workspace files",
      "SEO setup and database integrations",
      "Site administration user manual"
    ],
    faq: [
      {
        question: "Why do you use custom code instead of cheap website builders?",
        answer: "Custom platforms like Next.js give us total control over page speed, responsive design, and SEO. This results in far better conversion rates and guarantees that your website can scale alongside your organization."
      },
      {
        question: "Are your websites mobile-friendly?",
        answer: "Absolutely. Over 60% of web traffic is mobile. All our web layouts are designed mobile-first to ensure a frictionless handheld client experience."
      }
    ],
    cta: "Build a High-Converting Custom Website"
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    icon: "LineChart",
    tagline: "Stop wasting budgets. Drive measurable revenue growth.",
    overview: "We construct and manage automated advertising funnels that capture high-intent searches, re-engage warm audiences, and yield predictable, high-value conversion volumes across search networks and social platforms.",
    benefits: [
      "Drastic reduction in customer acquisition cost (CAC).",
      "Clear, transparent ROI dashboards tracking every campaign rupee.",
      "Predictable pipeline of inbound customer requests."
    ],
    features: [
      "Google Search & Display Advertising",
      "Meta (Facebook & Instagram) Conversion Campaigns",
      "LinkedIn B2B Lead Generation",
      "Multi-Channel Retargeting Funnels",
      "Ad Creative Design & Copywriting"
    ],
    process: [
      "Tracking pixel setup & funnel goal integration",
      "Audience demographic research & asset creation",
      "A/B testing ad copy variations and landing structures",
      "Weekly bidding optimization and reporting adjustments"
    ],
    deliverables: [
      "Optimized Google & Meta Ad Account structures",
      "Custom target audience lists & lookalikes",
      "High-quality graphic & video ad creatives",
      "Performance report logs"
    ],
    faq: [
      {
        question: "How do you measure performance marketing success?",
        answer: "We track actual conversions, cost per lead (CPL), customer acquisition cost (CAC), and overall return on ad spend (ROAS). We do not count likes or impressions as primary success metrics."
      },
      {
        question: "What is the minimum ad budget required?",
        answer: "We tailor campaigns to your growth targets. However, to run viable A/B tests and collect reliable traffic data, we recommend starting with a modest monthly allocation."
      }
    ],
    cta: "Scale Your Ad Performance & ROAS"
  },
  {
    slug: "social-media",
    title: "Social Media & Video Marketing",
    icon: "Video",
    tagline: "Build a community, showcase authority, and drive inbound demand.",
    overview: "Social media isn't about posting random graphics. It's about displaying thought leadership, engaging audiences with high-quality vertical videos (Reels/TikTok/LinkedIn), and creating an active community around your brand values.",
    benefits: [
      "Establish organic industry authority.",
      "Drive consistent stream of organic, zero-ad-cost leads.",
      "Build a loyal following that defends and promotes your products."
    ],
    features: [
      "Multi-Platform Content Strategy",
      "Vertical Video Production & Reels Editing",
      "High-Fidelity Design Creatives & Copy",
      "Community Management & Outreach",
      "LinkedIn Thought Leadership Strategy"
    ],
    process: [
      "Content audit and theme definition",
      "Scriptwriting & storyboard drafting for video",
      "Production support, editing, and animation",
      "Publishing calendar scheduling and engagement tracking"
    ],
    deliverables: [
      "Monthly Content Calendar playbook",
      "Ready-to-post high-definition vertical videos & graphics",
      "SEO optimized post copy & hashtags",
      "Engagement analytics logs"
    ],
    faq: [
      {
        question: "Do you shoot the video footage yourself?",
        answer: "We assist with creative scripting, storyboards, editing, and post-production. For filming, we can work with your raw internal recordings, provide direct guidance, or coordinate with regional camera crews."
      },
      {
        question: "Which platforms should my business focus on?",
        answer: "For B2B, we focus heavily on LinkedIn and YouTube. For B2C and MSMEs, Instagram, Facebook, and WhatsApp marketing drive the highest consumer returns."
      }
    ],
    cta: "Launch Your Social Media Engine"
  },
  {
    slug: "automation",
    title: "Marketing & AI Automation",
    icon: "Cpu",
    tagline: "Automate manual tasks. Convert and scale 24/7.",
    overview: "Save hundreds of hours. We integrate robust CRM platforms, deploy intelligent AI chatbots, and construct automatic lead nurturing workflows (WhatsApp & Email) to process prospects from discovery to close while your team sleeps.",
    benefits: [
      "Zero lead leakage with instant auto-responses.",
      "Eliminate repetitive, manual follow-up tasks.",
      "Frictionless onboarding and client follow-up journeys."
    ],
    features: [
      "WhatsApp Business API Integrations",
      "Email Nurture Workflows & Drip Campaigns",
      "HubSpot / Zoho CRM setup and pipeline flows",
      "AI-powered Customer Support Chatbots",
      "Lead scoring and routing automation"
    ],
    process: [
      "Process map analysis of manual workflows",
      "Tool selection and technical configuration (Zapier, Make, CRM APIs)",
      "Conversation script logic drafting for AI bots",
      "Live integration testing & sales team training"
    ],
    deliverables: [
      "Custom workflow automation maps",
      "Fully configured CRM pipelines & contact views",
      "Active WhatsApp/Email sequence playbooks",
      "Operational system documentation"
    ],
    faq: [
      {
        question: "Will marketing automation make our communication feel cold and robotic?",
        answer: "Not at all. We write highly personalized, value-driven copies tailored to client triggers. Automation merely makes sure the right helpful message reaches the customer at the exact right moment."
      },
      {
        question: "Can we connect these automations to our existing tools?",
        answer: "Yes. We integrate with major CRMs, ERPs, spreadsheets, and databases using native APIs or platforms like Make and Zapier."
      }
    ],
    cta: "Automate Your Customer Journey"
  },
  {
    slug: "analytics",
    title: "Analytics & Business Intelligence",
    icon: "BarChart3",
    tagline: "Data-driven decisions for predictable profitability.",
    overview: "Stop flying blind. We build unified, interactive analytics dashboards mapping website performance, ad spending, lead flows, sales metrics, and total ROI, giving your team complete operational transparency.",
    benefits: [
      "Real-time tracking of marketing performance metrics.",
      "Eliminate wasted budgets by identifying underperforming campaigns.",
      "Make rapid, board-level strategic decisions backed by numbers."
    ],
    features: [
      "Unified Performance Dashboards (Looker Studio/custom)",
      "Multi-touch Attribution modeling",
      "Sales Funnel Analytics tracking",
      "Custom tracking integrations (GA4, GTM setup)",
      "ROI & Customer LTV Analytics"
    ],
    process: [
      "Audit of current metrics and logging setups",
      "Data integration connecting ad profiles, website, and CRM",
      "Custom dashboard UI wireframing",
      "Final system deployment, training, and weekly tracking loops"
    ],
    deliverables: [
      "Live, interactive analytics dashboard URL",
      "Google Tag Manager custom container export",
      "Attribution logic map documentation",
      "Custom KPI tracking guide"
    ],
    faq: [
      {
        question: "Are our business numbers kept safe and confidential?",
        answer: "Yes, 100%. We employ standard API security protocols and restrict dashboard viewer rights to only your authorized organization managers."
      },
      {
        question: "Do you provide explanation assistance with the monthly dashboard figures?",
        answer: "Yes. Along with the live link, we record short loom video summaries or conduct alignment check-ins to explain what the data reveals and how to optimize next."
      }
    ],
    cta: "Get Ultimate Visibility on Your Marketing ROI"
  }
];

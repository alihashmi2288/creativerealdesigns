export type PackageCategoryId = "custom-web" | "cms" | "mobile";

export interface PackageTier {
  id: string;
  category: PackageCategoryId;
  name: string;
  badge?: string;
  tagline: string;
  price: string;
  period: string;
  turnaround: string;
  description: string;
  idealFor: string;
  recommended: boolean;
  deliverables: string[];
  keyHighlights: {
    pages: string;
    design: string;
    code: string;
    seo: string;
    support: string;
  };
}

export interface ComparisonFeature {
  category: string;
  features: {
    name: string;
    tooltip?: string;
    starter: string | boolean;
    growth: string | boolean;
    scale: string | boolean;
  }[];
}

export interface AddOnService {
  name: string;
  price: string;
  cadence: string;
  description: string;
  deliverables: string[];
}

export interface PackageCategoryMeta {
  id: PackageCategoryId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  heading: string;
  description: string;
  tierHeaders: [
    { name: string; price: string },
    { name: string; price: string },
    { name: string; price: string }
  ];
}

export const packageCategoryMeta: Record<PackageCategoryId, PackageCategoryMeta> = {
  "custom-web": {
    id: "custom-web",
    label: "Custom Coded Websites",
    shortLabel: "Custom Web",
    eyebrow: "Hand-Coded Speed & Google SEO",
    heading: "Custom Website Investment Tiers",
    description:
      "Hand-coded Next.js websites built for sub-800ms load times, Day-1 Google SEO, and 100% code ownership with zero mandatory monthly platform fees.",
    tierHeaders: [
      { name: "Starter Showcase", price: "$500" },
      { name: "Growth Engine", price: "$1,500" },
      { name: "Scale & Authority", price: "$3,000+" },
    ],
  },
  cms: {
    id: "cms",
    label: "CMS Websites (WordPress · Shopify · Wix)",
    shortLabel: "CMS Websites",
    eyebrow: "WordPress · Shopify · Wix · Webflow & Other CMS",
    heading: "CMS Website & E-Commerce Tiers",
    description:
      "Custom-designed websites built cleanly on WordPress, Shopify, Wix Studio, Webflow, Squarespace, or Headless CMS—engineered for conversions and effortless in-house editing.",
    tierHeaders: [
      { name: "CMS Launch", price: "$500" },
      { name: "Shopify & Growth CMS", price: "$1,500" },
      { name: "Enterprise CMS & Store", price: "$3,000+" },
    ],
  },
  mobile: {
    id: "mobile",
    label: "Mobile Apps (Design & Development)",
    shortLabel: "Mobile Apps",
    eyebrow: "iOS & Android UI/UX Design + Engineering",
    heading: "Mobile App Design & Development Tiers",
    description:
      "End-to-end iOS and Android mobile product design in Figma and full cross-platform or native app engineering from interactive prototype to App Store & Google Play launch.",
    tierHeaders: [
      { name: "App UI/UX Design Sprint", price: "$700" },
      { name: "MVP Mobile App Build", price: "$2,000" },
      { name: "Full-Scale Mobile Product", price: "$4,000+" },
    ],
  },
};

export const packagesData: PackageTier[] = [
  {
    id: "starter",
    category: "custom-web",
    name: "Starter Showcase",
    badge: "Targeted Launch Scope",
    tagline: "Custom visual credibility designed to turn visitors into paying clients",
    price: "$500",
    period: "General Baseline",
    turnaround: "2 to 3 Weeks",
    description: "Built for founders, consultants, and service businesses that need an impressive web presence to build immediate trust and convert visitors into qualified inquiries.",
    idealFor: "Businesses launching a new brand or replacing an outdated, slow website.",
    recommended: false,
    deliverables: [
      "5 custom pages designed and hand-coded from scratch",
      "Loads in under a second so visitors never bounce",
      "Engineered for easy one-thumb browsing on all smartphones",
      "Zero slow plugins, security vulnerabilities, or template bloat",
      "Full Google search indexing and sitemap setup",
      "Clean inquiry form that sends leads straight to your inbox",
      "Domain connection, security certificate, and global hosting setup",
      "100% full intellectual property and code ownership",
      "30 days post-launch warranty with dedicated fixes"
    ],
    keyHighlights: {
      pages: "Up to 5 Custom Pages",
      design: "Bespoke Visual Design",
      code: "Sub-Second Load Time",
      seo: "Google Search Indexing",
      support: "30 Days Direct Support"
    }
  },
  {
    id: "growth",
    category: "custom-web",
    name: "Growth Engine",
    badge: "Most Popular Scope",
    tagline: "The complete client-acquisition engine to rank on Google and win business",
    price: "$1,500",
    period: "General Baseline",
    turnaround: "3 to 5 Weeks",
    description: "Our flagship package for established companies ready to outrank competitors on Google, command premium pricing, and convert visitors into steady client consultations.",
    idealFor: "Growing companies looking to generate steady client inquiries, rank on Google, and establish market authority.",
    recommended: true,
    deliverables: [
      "Up to 10 custom pages designed to guide visitors toward booking a call",
      "Interactive design mockups for your review before any code is written",
      "Guaranteed 98+ Google PageSpeed score (loads in under 800ms)",
      "Targeted Google search setup to rank for your most profitable services",
      "Google Search Console integration and privacy-first visitor analytics",
      "Custom qualification form tailored to filter your ideal high-value clients",
      "Polished interactive animations that keep visitors engaged",
      "Intuitive publishing dashboard so your team can update text and images",
      "100% complete ownership of your code, designs, and domain",
      "90 days priority support and ongoing speed monitoring"
    ],
    keyHighlights: {
      pages: "Up to 10 Custom Pages",
      design: "Complete Custom Visual System",
      code: "Under 800ms Load Guarantee",
      seo: "Targeted Search Optimization",
      support: "90 Days Priority Support"
    }
  },
  {
    id: "scale",
    category: "custom-web",
    name: "Scale & Authority",
    badge: "Enterprise Scope",
    tagline: "Custom web platforms built for high-traffic companies and multi-service brands",
    price: "$3,000+",
    period: "Custom Scope",
    turnaround: "6 to 8 Weeks",
    description: "An end-to-end custom build for high-traffic companies, funded businesses, and multi-service brands requiring custom portals, multi-region search architecture, or complex workflows.",
    idealFor: "Established companies and scaling teams requiring custom workflows, multi-region search expansion, or client portals.",
    recommended: false,
    deliverables: [
      "15+ custom pages or custom web application interface",
      "Easy publishing dashboard for marketing teams to add articles and case studies",
      "Custom connections with your CRM, payment processors, and scheduling tools",
      "Multi-location and regional Google search architecture",
      "Interactive customer tools, quote calculators, or private client portals",
      "Instant global loading speeds backed by a 99.9% uptime standard",
      "Bank-grade security hardening and full accessibility compliance",
      "Dedicated lead designer and senior technical director",
      "Comprehensive step-by-step video walkthrough library for your staff",
      "6 months dedicated priority maintenance and guaranteed response times"
    ],
    keyHighlights: {
      pages: "15+ Pages or Custom Portal",
      design: "Multi-Brand Design System",
      code: "Custom CRM & Workflow Tools",
      seo: "Multi-Region Search Strategy",
      support: "6 Months Priority Support"
    }
  }
];

export const cmsPackagesData: PackageTier[] = [
  {
    id: "cms-launch",
    category: "cms",
    name: "CMS Launch",
    badge: "WordPress · Wix · Squarespace",
    tagline: "Bespoke CMS website design built for effortless team updates and fast launch",
    price: "$500",
    period: "General Baseline",
    turnaround: "1 to 2 Weeks",
    description: "Ideal for businesses that want a custom-designed WordPress, Wix Studio, Squarespace, or Webflow website they can easily edit in-house—engineered cleanly without bloated templates.",
    idealFor: "Small businesses, consultants, clinics, and local brands wanting clean design with simple self-editing.",
    recommended: false,
    deliverables: [
      "Up to 5 custom-designed pages on WordPress, Wix, Squarespace, or Webflow",
      "Bespoke brand styling with reusable visual sections (no generic themes)",
      "Mobile-responsive layout tuned for fast smartphone browsing",
      "Clean plugin & asset optimization for smooth loading speeds",
      "On-page Google SEO setup, metadata, and XML sitemap configuration",
      "Lead capture, newsletter, or appointment booking integration",
      "Recorded step-by-step video walkthrough for your team",
      "100% full admin access and ownership of your CMS account",
      "30 days post-launch technical support"
    ],
    keyHighlights: {
      pages: "Up to 5 Custom CMS Pages",
      design: "Custom Branded CMS Theme",
      code: "Clean Lean CMS Architecture",
      seo: "On-Page SEO & Sitemap Setup",
      support: "30 Days Direct Support"
    }
  },
  {
    id: "cms-shopify-growth",
    category: "cms",
    name: "Shopify & Growth CMS",
    badge: "Most Popular CMS",
    tagline: "High-converting Shopify storefront or full-featured WordPress / Webflow growth site",
    price: "$1,500",
    period: "General Baseline",
    turnaround: "2 to 4 Weeks",
    description: "Built for online stores on Shopify or WooCommerce and scaling content brands on WordPress or Webflow that need custom UX, higher checkout conversion rates, and strong Google visibility.",
    idealFor: "E-commerce stores, retail brands, and growing companies running content or catalog-driven websites.",
    recommended: true,
    deliverables: [
      "Custom Shopify OS 2.0 store or up to 10-page WordPress / Webflow build",
      "Figma homepage & product/service page mockups approved before build",
      "Up to 30 products or CMS collection items structured & styled cleanly",
      "Conversion-focused cart drawer, upsells, and streamlined checkout setup",
      "Payment gateways, shipping zones, reviews, and email marketing integration",
      "Technical SEO, structured product/service schema & GA4 conversion tracking",
      "Speed optimization for crisp mobile shopping and browsing",
      "Live handover session plus recorded team editing guides",
      "60 days priority post-launch support and tuning"
    ],
    keyHighlights: {
      pages: "Storefront + Up to 10 Pages",
      design: "Bespoke E-Commerce / CMS UI",
      code: "Shopify OS 2.0 / Lean WordPress",
      seo: "Product & Local SEO Schema",
      support: "60 Days Priority Support"
    }
  },
  {
    id: "cms-enterprise",
    category: "cms",
    name: "Enterprise CMS & Store",
    badge: "Custom CMS / Headless",
    tagline: "Bespoke Shopify Plus, custom WordPress engineering, or Headless CMS ecosystems",
    price: "$3,000+",
    period: "Custom Scope",
    turnaround: "4 to 6 Weeks",
    description: "For established e-commerce brands and multi-team organizations needing custom Shopify sections, bespoke WordPress plugins, zero-downtime migrations, or Headless CMS (Sanity, Strapi, Contentful) paired with Next.js.",
    idealFor: "Scaling DTC stores, multi-location brands, publishers, and teams migrating off legacy platforms.",
    recommended: false,
    deliverables: [
      "15+ custom templates, large catalogs, or Headless CMS + Next.js architecture",
      "Custom Liquid/WordPress modules, calculators, or gated member portals",
      "ERP, CRM (HubSpot/Salesforce), subscription & fulfillment integrations",
      "Zero-downtime platform migration with complete 301 SEO redirect mapping",
      "Multi-currency, multi-language, or multi-region search optimization",
      "Security hardening, role-based team permissions & automated backups",
      "Comprehensive team documentation and live training workshops",
      "90 days priority support SLA with dedicated specialist access"
    ],
    keyHighlights: {
      pages: "15+ Templates / Unlimited Catalog",
      design: "Full CMS Design System",
      code: "Custom Modules or Headless",
      seo: "Migration & Multi-Region SEO",
      support: "90 Days Priority SLA"
    }
  }
];

export const mobilePackagesData: PackageTier[] = [
  {
    id: "mobile-ui-ux",
    category: "mobile",
    name: "App UI/UX Design Sprint",
    badge: "Design Only · Figma",
    tagline: "Investor-ready iOS & Android product design and interactive clickable prototype",
    price: "$700",
    period: "General Baseline",
    turnaround: "2 to 3 Weeks",
    description: "Validate your mobile product idea or overhaul an underperforming app before investing in engineering. You receive complete iOS and Android UI designs, interactive prototypes, and developer-ready specs.",
    idealFor: "Founders raising funding, validating an app concept, or handing clean Figma specs to an internal dev team.",
    recommended: false,
    deliverables: [
      "Product discovery workshop, user personas & core user-flow mapping",
      "Up to 25 custom-designed mobile screens (iOS & Android adaptive)",
      "Aligned with Apple Human Interface Guidelines & Material Design 3",
      "Interactive clickable Figma prototype testable on real phones",
      "Scalable component library, typography scale, icons & dark/light tokens",
      "App Store & Google Play screenshot showcase templates",
      "Annotated developer handoff specs ready for smooth engineering",
      "100% ownership of all Figma files and design assets"
    ],
    keyHighlights: {
      pages: "Up to 25 Core App Screens",
      design: "iOS & Android Design System",
      code: "Clickable Phone Prototype",
      seo: "App Store Visual Kit Included",
      support: "2 Weeks Handoff Support"
    }
  },
  {
    id: "mobile-mvp-build",
    category: "mobile",
    name: "MVP Mobile App Build",
    badge: "Most Popular Mobile",
    tagline: "Complete iOS & Android app design, cross-platform engineering & store launch",
    price: "$2,000",
    period: "General Baseline",
    turnaround: "5 to 8 Weeks",
    description: "Everything you need to take a mobile app from concept to live download on the Apple App Store and Google Play. We combine bespoke mobile UX design with clean React Native or Flutter development.",
    idealFor: "Startups and growing businesses launching a real iOS & Android MVP quickly with one unified codebase.",
    recommended: true,
    deliverables: [
      "Complete mobile UI/UX design & interactive prototype (up to 25 screens)",
      "Cross-platform iOS & Android build in React Native or Flutter",
      "Secure user accounts (email, Google/Apple Sign-In) & profile management",
      "Cloud database, REST/GraphQL API integration & push notifications",
      "Core analytics, crash reporting & performance telemetry setup",
      "Real-device QA testing across modern iPhone and Android handsets",
      "End-to-end Apple App Store & Google Play Store submission support",
      "100% source code & intellectual property ownership",
      "60 days post-launch bug-fix warranty & release support"
    ],
    keyHighlights: {
      pages: "iOS + Android MVP App",
      design: "Full Figma UX + Prototype",
      code: "React Native / Flutter + API",
      seo: "App Store & Play Launch",
      support: "60 Days Launch Warranty"
    }
  },
  {
    id: "mobile-full-scale",
    category: "mobile",
    name: "Full-Scale Mobile Product",
    badge: "Enterprise Mobile",
    tagline: "Complex native or cross-platform apps with custom backends, payments & admin portals",
    price: "$4,000+",
    period: "Custom Scope",
    turnaround: "8 to 14 Weeks",
    description: "Built for funded startups and established enterprises requiring real-time features, in-app subscriptions, booking or marketplace engines, web admin dashboards, and strict security standards.",
    idealFor: "Funded startups, marketplaces, fintech/booking platforms, and companies scaling mission-critical mobile apps.",
    recommended: false,
    deliverables: [
      "Full product architecture, unlimited core flows & multi-role UX design",
      "Native (Swift/Kotlin) or advanced React Native / Flutter engineering",
      "Custom backend API, real-time sync, chat, maps, or offline-first mode",
      "Stripe, Apple Pay, Google Pay & in-app subscription billing",
      "Custom web admin dashboard for operations, users & reporting",
      "Automated CI/CD build pipelines, automated tests & security audit",
      "App Store Optimization (ASO) metadata & staged rollout management",
      "90 days priority engineering SLA & dedicated technical lead"
    ],
    keyHighlights: {
      pages: "Full App + Web Admin Portal",
      design: "Enterprise Multi-Role System",
      code: "Native or Cross-Platform + API",
      seo: "Full ASO & Staged Rollout",
      support: "90 Days Engineering SLA"
    }
  }
];

export const comparisonFeatures: ComparisonFeature[] = [
  {
    category: "Design & Buyer Experience",
    features: [
      { name: "Custom Pages Included", starter: "Up to 5 Pages", growth: "Up to 10 Pages", scale: "15+ or Custom Portal" },
      { name: "Bespoke Visual Design (No Templates)", starter: true, growth: true, scale: true },
      { name: "Interactive Clickable Prototype", starter: "Key Flow Only", growth: "Full Interactive Prototype", scale: "Complete Multi-Device Prototype" },
      { name: "Conversion Rate Architecture", starter: "Proven Conversion Layouts", growth: "Tailored Buyer Journey Mapping", scale: "Advanced Multi-Funnel Strategy" },
      { name: "Reusable Design Component Library", starter: false, growth: true, scale: "Enterprise Design System" }
    ]
  },
  {
    category: "Speed & Performance",
    features: [
      { name: "Google PageSpeed Score Guarantee", starter: "95+ on Mobile & Desktop", growth: "98+ Verified on Mobile", scale: "Near-Perfect 99-100 Across All" },
      { name: "Under 1-Second Page Load Guarantee", starter: true, growth: true, scale: true },
      { name: "Zero Slow Plugins or Template Bloat", starter: true, growth: true, scale: true },
      { name: "One-Thumb Mobile Experience", starter: true, growth: true, scale: true },
      { name: "Custom Micro-Animations & Interactivity", starter: "Subtle Transitions", growth: "Engaging Hover & Scroll Effects", scale: "Custom Interactive 3D & Data Visuals" },
      { name: "Private Team Publishing Dashboard", starter: "Add-on Available", growth: "Included", scale: "Included" }
    ]
  },
  {
    category: "Google Search & Lead Capture",
    features: [
      { name: "Google Search Setup & Sitemap Indexing", starter: true, growth: true, scale: true },
      { name: "Google Search Markup (Schema.org)", starter: "Business Profile Schema", growth: "Full Service & FAQ Search Results", scale: "Custom Dynamic Search Results" },
      { name: "High-Intent Keyword Mapping", starter: "Core Brand Keywords", growth: "Targeted Service Search Strategy", scale: "Multi-Market National Search Plan" },
      { name: "Visitor Analytics & Goal Tracking", starter: "Standard Traffic Tracking", growth: "Custom Inquiry Conversion Tracking", scale: "Full Funnel & Revenue Attribution" },
      { name: "Custom Lead Capture Form", starter: "Standard Contact Form", growth: "Qualification-Filtered Form", scale: "Multi-Step Interactive Funnel" }
    ]
  },
  {
    category: "Ownership & Peace of Mind",
    features: [
      { name: "100% Code & Asset Ownership", starter: true, growth: true, scale: true },
      { name: "Zero Mandatory Monthly Platform Fees", starter: true, growth: true, scale: true },
      { name: "Post-Launch Warranty & Free Fixes", starter: "30 Days", growth: "90 Days", scale: "6 Months Priority Support" },
      { name: "Dedicated Direct Communication", starter: "Direct Email Support", growth: "Dedicated Shared Slack Channel", scale: "VIP Slack & Direct Phone Access" },
      { name: "Step-by-Step Video Training", starter: "Standard User Guide", growth: "Custom Video Training Library", scale: "Live Team Workshops + Video Guides" }
    ]
  }
];

export const cmsComparisonFeatures: ComparisonFeature[] = [
  {
    category: "Supported CMS Platforms & Scope",
    features: [
      { name: "Supported Platforms", starter: "WordPress, Wix, Squarespace, Webflow", growth: "Shopify, WordPress, WooCommerce, Webflow", scale: "Shopify Plus, Custom WP, Headless CMS" },
      { name: "Pages / Templates Included", starter: "Up to 5 Custom Pages", growth: "Up to 10 Pages + Storefront", scale: "15+ Templates & Custom Collections" },
      { name: "Bespoke Brand Design (No Generic Themes)", starter: true, growth: true, scale: true },
      { name: "Figma Prototype Approval Before Build", starter: "Homepage Concept", growth: "Full Core Screens", scale: "Complete Multi-Page System" },
    ]
  },
  {
    category: "E-Commerce, Integrations & Speed",
    features: [
      { name: "Online Store & Product Catalog Setup", starter: "Basic Add-on", growth: "Up to 30 Products + Cart UX", scale: "Unlimited Catalog & Custom Filters" },
      { name: "Payment, Shipping & CRM Integrations", starter: "Contact / Booking Forms", growth: "Payments, Shipping, Email & Reviews", scale: "ERP, CRM, Subscriptions & Custom APIs" },
      { name: "Speed & Lean Plugin Optimization", starter: true, growth: true, scale: "Advanced Caching / Headless CDN" },
      { name: "Zero-Downtime Migration & 301 Redirects", starter: "Optional Add-on", growth: "Included for Core URLs", scale: "Full Enterprise Migration Plan" },
    ]
  },
  {
    category: "SEO, Training & Support",
    features: [
      { name: "Technical On-Page SEO & XML Sitemap", starter: true, growth: true, scale: true },
      { name: "Product / Local Business Schema Markup", starter: "Core Business Schema", growth: "Product, FAQ & Service Schema", scale: "Multi-Region & Dynamic Schema" },
      { name: "Team Editing Video Walkthroughs", starter: "Recorded Guide", growth: "Live Session + Recorded Library", scale: "Dedicated Staff Workshops + Docs" },
      { name: "Post-Launch Support & Fixes", starter: "30 Days", growth: "60 Days Priority", scale: "90 Days Priority SLA" },
    ]
  }
];

export const mobileComparisonFeatures: ComparisonFeature[] = [
  {
    category: "Product Strategy & UI/UX Design",
    features: [
      { name: "User Journey & Wireframe Architecture", starter: true, growth: true, scale: true },
      { name: "Custom iOS & Android UI Screens", starter: "Up to 25 Screens", growth: "Up to 25 Screens", scale: "40+ Screens & Multi-Role Flows" },
      { name: "Clickable Interactive Figma Prototype", starter: true, growth: true, scale: true },
      { name: "Design System (Apple HIG & Material 3)", starter: true, growth: true, scale: "Enterprise Multi-Theme System" },
    ]
  },
  {
    category: "Engineering, Backend & Integrations",
    features: [
      { name: "iOS & Android Code Implementation", starter: false, growth: "React Native / Flutter", scale: "React Native / Flutter or Native Swift/Kotlin" },
      { name: "User Auth, Profiles & Push Notifications", starter: false, growth: true, scale: true },
      { name: "Backend API & Cloud Database", starter: false, growth: "Core MVP Backend & APIs", scale: "Scalable Custom Backend + Real-Time Sync" },
      { name: "In-App Payments & Subscriptions", starter: false, growth: "Optional Add-on", scale: "Stripe, Apple Pay & Google Pay Included" },
      { name: "Web Admin Operations Dashboard", starter: false, growth: "Basic CMS/Admin", scale: "Full Custom Admin & Analytics Portal" },
    ]
  },
  {
    category: "Launch, Ownership & Support",
    features: [
      { name: "App Store & Google Play Submission", starter: "Store Visual Kit", growth: "Full Store Submission", scale: "Full ASO + Staged Rollout & CI/CD" },
      { name: "100% Source Code & Design IP Ownership", starter: "All Figma & Assets", growth: "Full Code & Figma IP", scale: "Full Code, Backend & Figma IP" },
      { name: "Post-Launch Warranty & Support", starter: "2 Weeks Dev Handoff", growth: "60 Days Launch Warranty", scale: "90 Days Engineering SLA" },
    ]
  }
];

export const addOnServices: AddOnService[] = [
  {
    name: "Ongoing Care & Speed Retainer",
    price: "$150",
    cadence: "/ month",
    description: "Proactive monthly speed checks, CMS/plugin or code security updates, offsite backups, and up to 4 hours of design or content updates so your site stays fast and current.",
    deliverables: [
      "Continuous Google speed & uptime monitoring",
      "Security checks and WordPress/Shopify/code updates",
      "Automated offsite backups every week",
      "Up to 4 hours of monthly design or copy changes"
    ]
  },
  {
    name: "CMS Speed Overhaul & Migration",
    price: "$250",
    cadence: "One-time",
    description: "Fix a slow WordPress, Shopify, or Wix site—or migrate cleanly between platforms without losing Google rankings—by removing heavy scripts and optimizing Core Web Vitals.",
    deliverables: [
      "Complete speed audit and bloated plugin/app cleanup",
      "Image, font, and asset compression for mobile",
      "Safe platform migration with 301 SEO redirects",
      "Before-and-after Google PageSpeed report"
    ]
  },
  {
    name: "Targeted Google Search Sprint",
    price: "$350",
    cadence: "One-time",
    description: "Comprehensive search analysis to identify what your ideal buyers type into Google, followed by complete search optimization across your key service or store pages.",
    deliverables: [
      "Competitor keyword gap analysis",
      "10 High-intent service or collection SEO blueprints",
      "Google search markup and rich snippet setup",
      "Google Business profile optimization"
    ]
  },
  {
    name: "Mobile App Maintenance & Store Care",
    price: "$200",
    cadence: "/ month",
    description: "Keep your live iOS and Android app compliant with new OS releases, monitor crashes, and ship steady UX improvements without hiring a full-time mobile engineer.",
    deliverables: [
      "iOS & Android OS compatibility and SDK updates",
      "Crash monitoring, performance tracking & bug fixes",
      "App Store & Google Play policy compliance updates",
      "Up to 5 hours/month of minor UI or feature enhancements"
    ]
  }
];

export const packagesFaqs = [
  {
    question: "How much does a website or mobile app cost at Creative Realm Designs?",
    answer: "Our transparent baseline rates cover every digital stage: custom websites and CMS websites (WordPress, Shopify, Wix, Webflow & more) start at $500 for Starter/CMS Launch, $1,500 for Growth Engine / Shopify stores, and $3,000+ for Scale & Enterprise builds. Mobile app packages start at $700 for App UI/UX Design, $2,000 for MVP iOS & Android builds, and $4,000+ for Full-Scale Mobile Products. Every figure is a clear starting guideline rather than a rigid box—we discuss your exact goals and tailor scope and pricing together."
  },
  {
    question: "Should we choose a CMS website (WordPress, Shopify, Wix) or a custom-coded website?",
    answer: "Choose Shopify if you want the fastest path to managing an e-commerce catalog and orders, or WordPress, Wix Studio, or Webflow if your team wants a familiar visual editor for frequent updates on a leaner budget. Choose custom hand-coded development when sub-800ms mobile speed, custom interactive web tools, or zero recurring builder subscriptions are top priorities. During our free 20-minute strategy call, we recommend the best fit honestly."
  },
  {
    question: "Can we hire you for Mobile App UI/UX Design only, or full iOS & Android development?",
    answer: "Both. If you already have in-house developers or want an investor-ready clickable prototype first, our $700 Mobile App UI/UX Design Sprint delivers complete Figma screens and developer specs in 2 to 3 weeks. If you want a launch-ready product on the Apple App Store and Google Play, our MVP Mobile App Build ($2,000) and Full-Scale Mobile Product ($4,000+) packages handle design, cross-platform or native coding, backend APIs, and store submission."
  },
  {
    question: "What is your milestone payment schedule?",
    answer: "For projects under $3,000, we work on a simple 50% deposit to kick off and 50% upon your final approval before launch. For larger web platforms and mobile app builds ($3,000+), we split payments into three or four transparent milestone checkpoints (e.g., Strategy & Design Sign-Off, Core Build, and Launch Approval), protecting you from surprise hourly bills."
  },
  {
    question: "Do I own 100% of my website, CMS account, mobile app code, and design files?",
    answer: "Yes. Upon final milestone payment, you hold 100% legal ownership of all Figma design files, custom web or mobile source code, brand assets, and full super-admin control over your WordPress, Shopify, Wix, or app store developer accounts. We never lock clients into proprietary agencies or hold domains hostage."
  },
  {
    question: "How long does it take to launch a CMS site, custom website, or mobile app?",
    answer: "CMS websites on WordPress, Wix, or Squarespace typically launch in 1 to 2 weeks, and Shopify or multi-page CMS builds in 2 to 4 weeks. Custom hand-coded websites take 2 to 5 weeks. Mobile App UI/UX Design Sprints take 2 to 3 weeks, while full iOS & Android MVP apps launch in 5 to 8 weeks with weekly working builds."
  }
];

export function getPackagesByCategory(category: PackageCategoryId): PackageTier[] {
  switch (category) {
    case "cms":
      return cmsPackagesData;
    case "mobile":
      return mobilePackagesData;
    case "custom-web":
    default:
      return packagesData;
  }
}

export function getComparisonByCategory(category: PackageCategoryId): ComparisonFeature[] {
  switch (category) {
    case "cms":
      return cmsComparisonFeatures;
    case "mobile":
      return mobileComparisonFeatures;
    case "custom-web":
    default:
      return comparisonFeatures;
  }
}

export function getAllOfferPackages(): PackageTier[] {
  return [...packagesData, ...cmsPackagesData, ...mobilePackagesData];
}

export function parseBasePrice(priceString: string): string {
  return priceString.replace(/[^0-9]/g, "") || "500";
}

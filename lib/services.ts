export type ServiceCategory = "all" | "web" | "cms" | "mobile";

export type ServiceIconName =
  | "palette"
  | "code"
  | "search"
  | "layers"
  | "shopping-bag"
  | "smartphone"
  | "cpu"
  | "target"
  | "wrench";

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, "all">;
  title: string;
  subtitle: string;
  startingPrice: string;
  turnaround: string;
  desc: string;
  icon: ServiceIconName;
  deliverables: string[];
  platforms?: string[];
  proposalValue: string;
}

export interface CmsPlatformItem {
  id: string;
  name: string;
  badge: string;
  startingPrice: string;
  turnaround: string;
  bestFor: string;
  description: string;
  highlights: string[];
  proposalValue: string;
}

export interface ArchitectureComparisonRow {
  metric: string;
  genericTemplates: string;
  managedCms: string;
  customCode: string;
}

export const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "cms", label: "CMS Websites" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "web", label: "Custom Web & SEO" },
];

export const servicesData: ServiceItem[] = [
  {
    id: "cms-website-design",
    category: "cms",
    title: "CMS Website Design & Development",
    subtitle: "WordPress · Shopify · Wix · Webflow & More",
    startingPrice: "From $500",
    turnaround: "1–4 Weeks",
    desc: "Bespoke, conversion-focused websites built on the CMS platform your team prefers. Whether you need a tailored WordPress site, a high-converting Shopify storefront, a polished Wix Studio site, or Webflow, Squarespace, or Headless CMS, we design custom layouts with clean performance and effortless self-editing.",
    icon: "layers",
    platforms: ["WordPress", "Shopify", "Wix & Wix Studio", "Webflow", "Squarespace", "Headless CMS"],
    deliverables: [
      "Custom visual design tailored to your brand (zero generic templates)",
      "Clean, lightweight WordPress, Shopify, Wix, or Webflow architecture",
      "Intuitive drag-and-drop editing so your team updates content in minutes",
      "On-page Google SEO, speed optimization, and video handover training"
    ],
    proposalValue: "CMS Website Design (WordPress / Wix / Other CMS)",
  },
  {
    id: "shopify-ecommerce",
    category: "cms",
    title: "Shopify & CMS E-Commerce Stores",
    subtitle: "High-Converting Online Storefronts",
    startingPrice: "From $1,500",
    turnaround: "2–4 Weeks",
    desc: "Revenue-engineered online stores on Shopify, Shopify Plus, or WooCommerce. We craft effortless product discovery, fast mobile checkouts, and tailored merchandising layouts that turn casual browsers into repeat buyers without bloated theme scripts.",
    icon: "shopping-bag",
    platforms: ["Shopify", "Shopify Plus", "WooCommerce", "Wix eCommerce"],
    deliverables: [
      "Custom storefront theme design built for mobile shoppers",
      "Streamlined cart, upsell flows, and 1-tap checkout setup",
      "Payment gateways, shipping rules, email marketing & inventory sync",
      "Product schema markup and speed optimization for higher ROAS"
    ],
    proposalValue: "Shopify & Growth CMS Storefront ($1,500)",
  },
  {
    id: "mobile-app-design",
    category: "mobile",
    title: "Mobile App UI/UX Design",
    subtitle: "iOS & Android Product Design in Figma",
    startingPrice: "From $700",
    turnaround: "2–3 Weeks",
    desc: "Intuitive, thumb-friendly mobile app experiences designed around real user habits. We map complete user journeys, build interactive Figma prototypes you can tap through on your phone, and deliver scalable design systems aligned with Apple HIG and Material Design 3.",
    icon: "smartphone",
    platforms: ["iOS (Apple HIG)", "Android (Material 3)", "Figma Prototypes"],
    deliverables: [
      "User flows, wireframes, and onboarding funnel architecture",
      "High-fidelity iOS & Android UI screens crafted in Figma",
      "Interactive clickable prototype for user testing & investor demos",
      "Developer-ready component library, icons, and design tokens"
    ],
    proposalValue: "Mobile App UI/UX Design Sprint ($700)",
  },
  {
    id: "mobile-app-development",
    category: "mobile",
    title: "Mobile App Development",
    subtitle: "Native & Cross-Platform iOS & Android Engineering",
    startingPrice: "From $2,000",
    turnaround: "5–12 Weeks",
    desc: "Production-grade mobile apps engineered for smooth 60fps interactions, offline reliability, and secure cloud sync. We build cross-platform React Native and Flutter applications as well as native iOS and Android apps, handling everything from backend APIs to App Store and Google Play approval.",
    icon: "cpu",
    platforms: ["React Native", "Flutter", "iOS (Swift)", "Android (Kotlin)"],
    deliverables: [
      "Clean iOS & Android codebase from a unified or native architecture",
      "Secure user authentication, push notifications & payment integration",
      "REST/GraphQL backend APIs, cloud database & admin dashboard",
      "End-to-end QA testing plus App Store & Google Play launch"
    ],
    proposalValue: "MVP Mobile App Build — iOS & Android ($2,000)",
  },
  {
    id: "website-design",
    category: "web",
    title: "Bespoke Web Interface Design",
    subtitle: "Custom Visual Identity & Brand Layouts",
    startingPrice: "From $500",
    turnaround: "2–3 Weeks",
    desc: "We design every screen from scratch around your commercial goals, never from generic templates. High-contrast typography, clear visual hierarchy, and prominent conversion paths build immediate credibility and guide visitors to book a consultation.",
    icon: "palette",
    deliverables: [
      "Custom visual design system tailored to your brand",
      "Interactive Figma prototype for feedback before development",
      "High-contrast typography engineered for effortless reading",
      "Tested layouts built for easy one-thumb mobile browsing"
    ],
    proposalValue: "Starter Showcase ($500)",
  },
  {
    id: "web-development",
    category: "web",
    title: "High-Speed Custom Web Development",
    subtitle: "Hand-Coded Next.js & Modern Architecture",
    startingPrice: "From $500",
    turnaround: "2–6 Weeks",
    desc: "When maximum speed and bespoke functionality matter most, we write clean, lightweight custom code that loads in under 800 milliseconds on mobile networks. Zero mandatory builder subscriptions, 100% code ownership, and effortless scalability.",
    icon: "code",
    deliverables: [
      "Guaranteed under 800ms load time on mobile and desktop",
      "Zero fragile plugin conflicts or bloated template scripts",
      "100% full legal ownership of your complete code repository",
      "Flawless rendering across Chrome, Safari, Firefox, and Edge"
    ],
    proposalValue: "Growth Engine ($1,500)",
  },
  {
    id: "seo-services",
    category: "web",
    title: "Technical Google SEO",
    subtitle: "Search Engine Indexing & Rich Results",
    startingPrice: "From $350",
    turnaround: "2–3 Weeks",
    desc: "A great website produces zero revenue if prospective buyers cannot find it on Google. Whether you run on custom code, WordPress, Shopify, or Wix, we structure your metadata, schema, and Core Web Vitals so search engines rank your highest-margin services.",
    icon: "search",
    deliverables: [
      "Structured Google search markup (Schema.org) for rich results",
      "High-intent keyword mapping across core service & product pages",
      "Google Search Console setup and automatic XML sitemaps",
      "Core Web Vitals tuning across mobile and desktop"
    ],
    proposalValue: "Technical SEO & Speed Audit",
  },
  {
    id: "conversion-optimization",
    category: "web",
    title: "Conversion Rate Optimization",
    subtitle: "Turning Visitors Into Paying Inquiries",
    startingPrice: "From $350",
    turnaround: "2 Weeks",
    desc: "Traffic without inquiries or sales is wasted spend. We audit your web pages, checkout flows, and mobile onboarding screens to remove friction, clarify value, and make taking action the easiest next step.",
    icon: "target",
    deliverables: [
      "Friction-free inquiry forms and booking flows",
      "Clear objection-handling sections that answer buyer questions",
      "Accurate event tracking for calls, clicks, and conversions",
      "Data-backed UX refinements to lift booked calls and orders"
    ],
    proposalValue: "Technical SEO & Speed Audit",
  },
  {
    id: "speed-maintenance",
    category: "cms",
    title: "Ongoing Care, CMS & App Maintenance",
    subtitle: "Continuous Speed, Security & Updates",
    startingPrice: "From $150/mo",
    turnaround: "Monthly",
    desc: "Keep your custom site, WordPress/Shopify/Wix platform, or live mobile app fast, secure, and up to date without adding to your team's workload. We handle monitoring, security patches, backups, OS updates, and on-demand changes.",
    icon: "wrench",
    deliverables: [
      "Continuous speed, uptime, and crash monitoring",
      "Proactive CMS plugin, theme, or mobile OS security updates",
      "Automated offsite backups and rollback protection",
      "Dedicated monthly hours for content, design, or feature updates"
    ],
    proposalValue: "Ongoing Care & Maintenance ($150/mo)",
  },
];

export const cmsPlatforms: CmsPlatformItem[] = [
  {
    id: "wordpress",
    name: "WordPress Websites",
    badge: "Most Versatile CMS",
    startingPrice: "$500",
    turnaround: "2–3 Weeks",
    bestFor: "Content-rich business sites, blogs, agencies, B2B lead generation & WooCommerce stores",
    description: "Custom-designed WordPress websites engineered cleanly with lightweight block themes (Gutenberg / ACF) or streamlined builders—giving your team effortless editing without bloated plugins or slow load times.",
    highlights: [
      "Custom branded design & reusable Gutenberg/ACF blocks",
      "Lean plugin stack hardened for speed & security",
      "Full Yoast / RankMath technical SEO & schema setup",
      "WooCommerce online store & membership capabilities"
    ],
    proposalValue: "WordPress Website Design ($500+)",
  },
  {
    id: "shopify",
    name: "Shopify Stores",
    badge: "E-Commerce Leader",
    startingPrice: "$1,500",
    turnaround: "2–4 Weeks",
    bestFor: "Direct-to-consumer (DTC) brands, retail catalogs, subscription boxes & global online stores",
    description: "Conversion-engineered Shopify and Shopify Plus storefronts crafted to maximize average order value, mobile checkout speed, and brand desirability—with full inventory, payment, and marketing integrations.",
    highlights: [
      "Bespoke Shopify OS 2.0 theme design & custom Liquid sections",
      "High-converting product pages, bundles & cart drawers",
      "Stripe/Shop Pay, shipping, Klaviyo & reviews integration",
      "Speed-tuned imagery & product structured data for Google Shopping"
    ],
    proposalValue: "Shopify & Growth CMS Storefront ($1,500)",
  },
  {
    id: "wix",
    name: "Wix & Wix Studio",
    badge: "Fast Visual Editing",
    startingPrice: "$500",
    turnaround: "1–2 Weeks",
    bestFor: "Consultants, local service businesses, restaurants, clinics, events & fast-moving teams",
    description: "Elevated, agency-grade websites designed in Wix Studio that look completely bespoke while keeping day-to-day updates, bookings, and promotions effortless for non-technical founders.",
    highlights: [
      "Bespoke responsive layouts crafted in Wix Studio",
      "Built-in bookings, appointments, events & CRM automations",
      "Clean Wix SEO Wiz, redirects & Google Search Console setup",
      "Zero server maintenance with simple visual self-editing"
    ],
    proposalValue: "Wix & Wix Studio Website Design ($500+)",
  },
  {
    id: "other-cms",
    name: "Webflow, Squarespace & Other CMS",
    badge: "Tailored Ecosystems",
    startingPrice: "$500",
    turnaround: "2–4 Weeks",
    bestFor: "Design-led startups, portfolios, SaaS marketing sites & headless content teams",
    description: "Already committed to Webflow, Squarespace, Framer, Ghost, or a Headless CMS like Sanity, Strapi, or Contentful? We design, migrate, and build cleanly inside your preferred content stack.",
    highlights: [
      "Webflow & Framer custom interactions and CMS collections",
      "Squarespace editorial sites for creatives & hospitality",
      "Headless CMS (Sanity, Strapi, Contentful) wired to Next.js",
      "Zero-downtime migrations with full SEO URL redirect mapping"
    ],
    proposalValue: "Webflow / Squarespace / Other CMS ($500+)",
  },
];

export const architectureComparisonRows: ArchitectureComparisonRow[] = [
  {
    metric: "Best Suited For",
    genericTemplates: "Hobby sites or temporary placeholders",
    managedCms: "Content teams, Shopify stores & fast self-editing (WordPress, Wix, Webflow)",
    customCode: "High-growth companies needing sub-800ms speed & bespoke web apps",
  },
  {
    metric: "Mobile Load Speed",
    genericTemplates: "3.5s–6.0s (bloated themes & 30+ plugins)",
    managedCms: "1.0s–1.8s (lean theme, optimized media & caching)",
    customCode: "< 800ms guaranteed (98+ Google PageSpeed score)",
  },
  {
    metric: "Design Originality",
    genericTemplates: "Cookie-cutter layout shared by thousands",
    managedCms: "100% custom brand design tailored inside your CMS",
    customCode: "100% bespoke Figma design & custom interactions",
  },
  {
    metric: "Day-to-Day Content Editing",
    genericTemplates: "Fragile visual blocks that easily break layouts",
    managedCms: "Native visual editor (WordPress, Shopify, Wix, Webflow)",
    customCode: "Optional Headless CMS dashboard for structured publishing",
  },
  {
    metric: "Google SEO Readiness",
    genericTemplates: "Weak markup, duplicate tags & slow Core Web Vitals",
    managedCms: "Full technical SEO, clean URLs, sitemaps & rich schema",
    customCode: "Native server-rendered SEO, instant indexing & top Core Web Vitals",
  },
  {
    metric: "Typical Investment",
    genericTemplates: "Low upfront, high cost in lost leads & redesigns",
    managedCms: "Starting from $500 (WordPress/Wix) · $1,500 (Shopify)",
    customCode: "Starting from $500 (Starter) · $1,500 (Growth) · $3,000+ (Scale)",
  },
];

export function filterServicesByCategory(category: ServiceCategory): ServiceItem[] {
  if (category === "all") {
    return servicesData;
  }
  return servicesData.filter((service) => service.category === category);
}

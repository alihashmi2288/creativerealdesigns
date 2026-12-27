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
  { id: "cms", label: "WordPress, Shopify & Wix" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "web", label: "Custom Web & SEO" },
];

export const servicesData: ServiceItem[] = [
  {
    id: "cms-website-design",
    category: "cms",
    title: "WordPress, Wix & Easy-to-Edit Sites",
    subtitle: "Custom Design · Simple Self-Editing",
    startingPrice: "From $300",
    turnaround: "1–4 Weeks",
    desc: "Custom-designed websites built on WordPress, Wix, Webflow, or Squarespace, so your site looks unique and your team can update text or photos in minutes.",
    icon: "layers",
    platforms: ["WordPress", "Wix & Wix Studio", "Webflow", "Squarespace"],
    deliverables: [
      "Original design tailored to your brand (no generic templates)",
      "Simple visual editor with short handover video guides",
      "Fast phone browsing & Google SEO set up from day one",
    ],
    proposalValue: "CMS Website Design (WordPress / Wix / Other CMS)",
  },
  {
    id: "shopify-ecommerce",
    category: "cms",
    title: "Shopify & Online Stores",
    subtitle: "Built to Sell on Mobile & Desktop",
    startingPrice: "From $1,200",
    turnaround: "2–4 Weeks",
    desc: "Clean, fast online stores on Shopify or WooCommerce designed to make browsing effortless and turn phone shoppers into repeat buyers.",
    icon: "shopping-bag",
    platforms: ["Shopify", "Shopify Plus", "WooCommerce", "Wix Store"],
    deliverables: [
      "Custom storefront & product pages built for phone shoppers",
      "Smooth cart, payments, shipping & customer reviews ready to sell",
      "Fast mobile checkout designed to reduce abandoned carts",
    ],
    proposalValue: "Shopify & Growth CMS Storefront ($1,200)",
  },
  {
    id: "mobile-app-design",
    category: "mobile",
    title: "Mobile App Design",
    subtitle: "Clickable iPhone & Android Prototypes",
    startingPrice: "From $700",
    turnaround: "2–3 Weeks",
    desc: "See and test every screen of your app on a real phone before spending on development. Ideal for validating your idea or pitching investors.",
    icon: "smartphone",
    platforms: ["iPhone (iOS)", "Android", "Clickable Prototype"],
    deliverables: [
      "Complete user journey & up to 25 custom app screens",
      "Clickable prototype you can tap through on your phone",
      "Developer-ready design kit & App Store preview graphics",
    ],
    proposalValue: "Mobile App UI/UX Design Sprint ($700)",
  },
  {
    id: "mobile-app-development",
    category: "mobile",
    title: "Mobile App Development",
    subtitle: "Full iPhone & Android Build + Launch",
    startingPrice: "From $2,000",
    turnaround: "5–12 Weeks",
    desc: "Smooth, reliable iPhone and Android apps built from scratch, including logins, payments, notifications, and Apple App Store & Google Play launch.",
    icon: "cpu",
    platforms: ["iPhone (iOS)", "Android", "App Store & Google Play"],
    deliverables: [
      "Built once to run smoothly on both iPhone and Android",
      "User accounts, push notifications, payments & admin tools",
      "Tested on real phones & launched to App Store & Google Play",
    ],
    proposalValue: "MVP Mobile App Build — iOS & Android ($2,000)",
  },
  {
    id: "website-design",
    category: "web",
    title: "Custom Website Design",
    subtitle: "Stand-Out Brand Visuals",
    startingPrice: "From $300",
    turnaround: "2–3 Weeks",
    desc: "Every page is designed around your business from scratch, with clear typography, strong visual trust, and obvious buttons that guide visitors to reach out.",
    icon: "palette",
    deliverables: [
      "Custom brand layout, never copied from a template",
      "Full visual preview approved by you before building",
      "Easy one-thumb browsing tested on real smartphones",
    ],
    proposalValue: "Starter Showcase ($300)",
  },
  {
    id: "web-development",
    category: "web",
    title: "Fast Custom Web Development",
    subtitle: "Under-1-Second Speed · Full Ownership",
    startingPrice: "From $300",
    turnaround: "2–6 Weeks",
    desc: "Hand-built websites engineered to open in under a second on mobile phones, with zero monthly website-builder fees and 100% ownership.",
    icon: "code",
    deliverables: [
      "Opens in under 1 second so mobile visitors never leave",
      "No slow plugins, broken updates, or platform lock-in",
      "100% ownership of your website, domain & code",
    ],
    proposalValue: "Growth Engine ($1,200)",
  },
  {
    id: "seo-services",
    category: "web",
    title: "Google SEO Setup",
    subtitle: "Get Found Ahead of Competitors",
    startingPrice: "From $350",
    turnaround: "2–3 Weeks",
    desc: "A great site only works if customers can find it. We structure your pages, headings, and Google tools so buyers searching for your services see you first.",
    icon: "search",
    deliverables: [
      "Pages structured around what your real customers search",
      "Google Search Console & automatic sitemap connected",
      "Speed & mobile fixes that help boost Google rankings",
    ],
    proposalValue: "Technical SEO & Speed Audit",
  },
  {
    id: "conversion-optimization",
    category: "web",
    title: "Conversion & Lead Optimization",
    subtitle: "Turn More Visitors Into Inquiries",
    startingPrice: "From $350",
    turnaround: "2 Weeks",
    desc: "Already getting traffic without enough calls or sales? We simplify your messaging, forms, and checkout steps so taking action feels effortless.",
    icon: "target",
    deliverables: [
      "Clearer headlines & objection-answering sections",
      "Shorter, friction-free contact forms & checkout flows",
      "Clean tracking so you see exactly where leads come from",
    ],
    proposalValue: "Technical SEO & Speed Audit",
  },
  {
    id: "speed-maintenance",
    category: "cms",
    title: "Ongoing Care & Support",
    subtitle: "Updates, Backups & Peace of Mind",
    startingPrice: "From $150/mo",
    turnaround: "Monthly",
    desc: "Keep your website, store, or mobile app fast, backed up, and up to date every month, plus dedicated time for copy, image, or small layout updates.",
    icon: "wrench",
    deliverables: [
      "Regular speed checks, security updates & weekly backups",
      "WordPress, Shopify, custom site, or mobile app care",
      "Monthly hours included for text, photo & page updates",
    ],
    proposalValue: "Ongoing Care & Maintenance ($150/mo)",
  },
];

export const cmsPlatforms: CmsPlatformItem[] = [
  {
    id: "wordpress",
    name: "WordPress Websites",
    badge: "Most Flexible",
    startingPrice: "$300",
    turnaround: "2–3 Weeks",
    bestFor: "Service businesses, clinics, blogs & WooCommerce stores",
    description:
      "Custom WordPress sites engineered to load fast and stay effortless for your team to update without heavy plugin bloat.",
    highlights: [
      "Custom brand design with simple visual editing",
      "Clean, lightweight setup tuned for mobile speed",
      "On-page Google SEO & optional WooCommerce store",
    ],
    proposalValue: "WordPress Website Design ($300+)",
  },
  {
    id: "shopify",
    name: "Shopify Stores",
    badge: "Best for Online Stores",
    startingPrice: "$1,200",
    turnaround: "2–4 Weeks",
    bestFor: "Product brands, retail catalogs & growing online stores",
    description:
      "Bespoke Shopify storefronts built to showcase products cleanly and turn phone shoppers into completed orders.",
    highlights: [
      "Custom storefront & conversion-focused product pages",
      "Smooth cart drawer, payments, shipping & reviews",
      "Fast mobile checkout & Google Shopping setup",
    ],
    proposalValue: "Shopify & Growth CMS Storefront ($1,200)",
  },
  {
    id: "wix",
    name: "Wix & Wix Studio",
    badge: "Fastest to Launch",
    startingPrice: "$300",
    turnaround: "1–2 Weeks",
    bestFor: "Consultants, local businesses, restaurants & salons",
    description:
      "Agency-crafted Wix Studio sites that look bespoke while keeping daily edits, bookings, and promotions simple.",
    highlights: [
      "Custom mobile-first layouts in Wix Studio",
      "Built-in bookings, appointments & lead forms",
      "Zero server upkeep with point-and-click editing",
    ],
    proposalValue: "Wix & Wix Studio Website Design ($300+)",
  },
  {
    id: "other-cms",
    name: "Webflow, Squarespace & More",
    badge: "Your Preferred Platform",
    startingPrice: "$300",
    turnaround: "2–4 Weeks",
    bestFor: "Startups, creative studios, portfolios & content teams",
    description:
      "Custom design, polish, or zero-downtime migration on Webflow, Squarespace, or Framer, protecting your Google traffic.",
    highlights: [
      "Custom Webflow & Framer sites with refined motion",
      "Clean Squarespace builds for studios & hospitality",
      "Safe migrations that preserve your search rankings",
    ],
    proposalValue: "Webflow / Squarespace / Other CMS ($300+)",
  },
];

export const architectureComparisonRows: ArchitectureComparisonRow[] = [
  {
    metric: "Best For",
    genericTemplates: "Quick placeholders or hobby sites",
    managedCms: "Online stores & teams who edit pages often (WordPress, Shopify, Wix)",
    customCode: "Growing brands wanting top speed, custom features & zero builder fees",
  },
  {
    metric: "Phone Load Speed",
    genericTemplates: "3.5s–6.0s (heavy templates lose half of visitors)",
    managedCms: "1.0s–1.8s (cleaned up & tuned for phones)",
    customCode: "Under 0.8s guaranteed (98+ mobile speed score)",
  },
  {
    metric: "Look & Feel",
    genericTemplates: "Same cookie-cutter look used by thousands",
    managedCms: "100% custom design built inside your chosen platform",
    customCode: "100% custom design with tailored animations & layouts",
  },
  {
    metric: "Updating Content",
    genericTemplates: "Clunky editors that easily break page layouts",
    managedCms: "Familiar built-in editor (WordPress, Shopify, Wix, Webflow)",
    customCode: "Simple private dashboard included for easy text & photo edits",
  },
  {
    metric: "Google Visibility",
    genericTemplates: "Slow pages & messy setup hurt search rankings",
    managedCms: "Clean pages, fast mobile layout & Google SEO ready on day one",
    customCode: "Instant loading & top Google readiness right from launch",
  },
  {
    metric: "Starting Price",
    genericTemplates: "Cheap upfront, costly in lost leads & rebuilds",
    managedCms: "From $300 (WordPress/Wix) · $1,200 (Shopify)",
    customCode: "From $300 (Starter) · $1,200 (Growth) · $2,500+ (Scale)",
  },
];

export function filterServicesByCategory(category: ServiceCategory): ServiceItem[] {
  if (category === "all") {
    return servicesData;
  }
  return servicesData.filter((service) => service.category === category);
}

export type WebsiteFilterCategory =
  | "All"
  | "SaaS & Corporate"
  | "E-Commerce"
  | "Beauty & Services"
  | "Real Estate & Trades";

export interface WebsitePortfolioItem {
  id: number;
  slug: string;
  title: string;
  liveUrl: string;
  displayDomain: string;
  category: Exclude<WebsiteFilterCategory, "All">;
  industry: string;
  badge: "Client Website" | "Featured Build" | "White-Label Build";
  techStack: string[];
  summary: string;
  highlights: string[];
  images: {
    hero: string;
    footer: string;
    mobile?: string;
    cover?: string;
  };
  featuredOnHome?: boolean;
  spineColorIndex?: number;
}

export interface UiMockupItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  tags: string[];
}

export interface AppShowcaseItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  statusNote: string;
  highlights: string[];
  screens: string[];
}

export type SeoFocusTag =
  | "All"
  | "Google Search"
  | "AI Search (GEO)"
  | "Local Authority";

export interface SeoCaseStudyItem {
  slug: string;
  title: string;
  niche: string;
  focus: Exclude<SeoFocusTag, "All">;
  domain: string;
  liveUrl: string;
  summary: string;
  editorialNote?: string;
  sourceNote: string;
  headlineStats: { label: string; value: string; detail?: string }[];
  tableTitle: string;
  tableValueLabel: string;
  keywords: {
    keyword: string;
    subtitle?: string;
    value: string;
    secondaryValue?: string;
  }[];
  /** Paired Semrush/Ahrefs before & after snapshots (renders interactive split slider) */
  beforeImage?: string;
  afterImage?: string;
  /** Single or tabbed live Search Console / Bing / AI Citations charts */
  proofCharts?: {
    id: string;
    label: string;
    caption: string;
    image: string;
  }[];
  /** Optional monthly click progression bar chart */
  monthlyBars?: {
    month: string;
    value: number;
    isPeak?: boolean;
  }[];
}

export interface SeoAnalyticsChart {
  id: string;
  title: string;
  platform: string;
  metricHighlight: string;
  image: string;
}

export const approvedWebsites: WebsitePortfolioItem[] = [
  {
    id: 1,
    slug: "makeup-by-andee",
    title: "Makeup by Andee",
    liveUrl: "https://www.makeupbyandee.com/",
    displayDomain: "makeupbyandee.com",
    category: "Beauty & Services",
    industry: "Luxury Bridal & Beauty Studio · El Paso, TX",
    badge: "Client Website",
    techStack: ["Custom HTML/CSS", "Responsive UI", "Local SEO", "Bilingual EN/ES"],
    summary:
      "Bespoke editorial website for El Paso makeup artist Andee Gonzales showcasing 13 years of bridal, quinceañera, brow, and lash artistry with direct booking inquiries.",
    highlights: [
      "Custom editorial luxury typography & brand identity",
      "Dedicated Bridal & Quinceañera booking flow",
      "Bilingual English & Spanish client readiness",
      "Mobile-first speed & local BeautySalon schema",
    ],
    images: {
      hero: "/portfolio/websites/makeup-by-andee/hero.webp",
      footer: "/portfolio/websites/makeup-by-andee/footer.webp",
      mobile: "/portfolio/websites/makeup-by-andee/mobile.webp",
      cover: "/portfolio/websites/makeup-by-andee/cover.webp",
    },
    featuredOnHome: true,
    spineColorIndex: 0,
  },
  {
    id: 2,
    slug: "block-a1",
    title: "Block A1",
    liveUrl: "https://blocka1.com/",
    displayDomain: "blocka1.com",
    category: "SaaS & Corporate",
    industry: "B2B Growth Engineering & SaaS",
    badge: "Featured Build",
    techStack: ["Custom Web Stack", "Dark Editorial UI", "Conversion UX"],
    summary:
      "Sharp dark-mode B2B growth engineering platform presenting CRM systems, revenue automation, and outbound workflows with a clear audit booking funnel.",
    highlights: [
      "Crisp dark architectural UI & interactive diagram hero",
      "Structured methodology & industries navigation",
      "Dual Book a Growth Audit & Discovery Call CTAs",
      "Clean, responsive mobile & footer architecture",
    ],
    images: {
      hero: "/portfolio/websites/block-a1/hero.webp",
      footer: "/portfolio/websites/block-a1/footer.webp",
      mobile: "/portfolio/websites/block-a1/mobile.webp",
      cover: "/portfolio/websites/block-a1/cover.webp",
    },
    featuredOnHome: true,
    spineColorIndex: 1,
  },
  {
    id: 3,
    slug: "salwa-real-estate",
    title: "Salwa Real Estate",
    liveUrl: "https://salwaproperties.com/",
    displayDomain: "salwaproperties.com",
    category: "Real Estate & Trades",
    industry: "Real Estate & Property Advisory · Dubai",
    badge: "Featured Build",
    techStack: ["WordPress", "Cloudflare", "Property Search UX"],
    summary:
      "Clean property discovery portal for Dubai residential and off-plan real estate with instant filter controls across location, property type, bedrooms, and price.",
    highlights: [
      "Prominent above-the-fold property search bar",
      "Multi-region UAE & Pakistan advisory contact flow",
      "Multi-currency switcher & WhatsApp inquiry trigger",
      "Editorial market insights & newsletter capture",
    ],
    images: {
      hero: "/portfolio/websites/salwa-real-estate/hero.webp",
      footer: "/portfolio/websites/salwa-real-estate/footer.webp",
      mobile: "/portfolio/websites/salwa-real-estate/mobile.webp",
      cover: "/portfolio/websites/salwa-real-estate/cover.webp",
    },
    featuredOnHome: true,
    spineColorIndex: 2,
  },
  {
    id: 4,
    slug: "the-ladies-room",
    title: "The Ladies Room / ThomKat",
    liveUrl: "https://www.thelroom.com/",
    displayDomain: "thelroom.com",
    category: "E-Commerce",
    industry: "Fashion & Formal Boutique · Lombard, IL",
    badge: "Featured Build",
    techStack: ["Custom Web Stack", "E-Commerce UI", "Catalog Filtering"],
    summary:
      "Editorial online boutique making one-of-a-kind formal gowns, vintage pieces, and accessories easy to search, filter by size, and browse on any screen.",
    highlights: [
      "Editorial serif hero with instant category pill filters",
      "Size, designer, and SKU search right above the fold",
      "Clean wishlist, cart, and boutique story navigation",
      "Social proof highlighting 2,900+ positive ratings",
    ],
    images: {
      hero: "/portfolio/websites/the-ladies-room/hero.webp",
      footer: "/portfolio/websites/the-ladies-room/footer.webp",
      mobile: "/portfolio/websites/the-ladies-room/mobile.webp",
      cover: "/portfolio/websites/the-ladies-room/cover.webp",
    },
    featuredOnHome: true,
    spineColorIndex: 3,
  },
  {
    id: 5,
    slug: "fluid-fill-matic",
    title: "Fluid Fill Matic",
    liveUrl: "https://www.fluidfillmatic.nl/",
    displayDomain: "fluidfillmatic.nl",
    category: "SaaS & Corporate",
    industry: "Industrial Hardware & Automation · NL",
    badge: "Featured Build",
    techStack: ["WordPress", "Elementor", "Savings Tool UX"],
    summary:
      "Crisp industrial product website for an automated coolant refill system featuring a clean value breakdown, ROI highlights, and direct savings calculator CTA.",
    highlights: [
      "High-contrast industrial hardware product presentation",
      "Dedicated Savings Tool conversion CTA in header & hero",
      "Clear payback-period & daily time-savings highlights",
      "Distributor directory & multilingual navigation",
    ],
    images: {
      hero: "/portfolio/websites/fluid-fill-matic/hero.webp",
      footer: "/portfolio/websites/fluid-fill-matic/footer.webp",
      mobile: "/portfolio/websites/fluid-fill-matic/mobile.webp",
      cover: "/portfolio/websites/fluid-fill-matic/cover.webp",
    },
    featuredOnHome: true,
    spineColorIndex: 4,
  },
  {
    id: 6,
    slug: "dazzling-beauty-salon",
    title: "Dazzling Beauty Salon",
    liveUrl: "https://dazzlingbeautysalon.com/",
    displayDomain: "dazzlingbeautysalon.com",
    category: "Beauty & Services",
    industry: "Beauty Salon & Threading · Huntington Park, CA",
    badge: "White-Label Build",
    techStack: ["WordPress", "Elementor", "WooCommerce", "Cloudflare"],
    summary:
      "Warm, calm local salon website pairing instant appointment booking and price-list access with clear hours, phone booking, and studio location details.",
    highlights: [
      "Clear Book Appointment & Price List hero actions",
      "Contact, hours, and location visible immediately",
      "Dedicated service menus & floating click-to-call button",
    ],
    images: {
      hero: "/portfolio/websites/dazzling-beauty-salon/hero.webp",
      footer: "/portfolio/websites/dazzling-beauty-salon/footer.webp",
    },
  },
  {
    id: 7,
    slug: "justcabbie",
    title: "JustCabbie",
    liveUrl: "https://www.justcabbie.co.uk/",
    displayDomain: "justcabbie.co.uk",
    category: "Beauty & Services",
    industry: "Private Hire & Fleet Transport · UK",
    badge: "White-Label Build",
    techStack: ["Custom Web Stack", "Cloudflare", "Booking Form UX"],
    summary:
      "UK transport and airport transfer website putting a multi-stop pickup, drop-off, and instant quote calculator front and center over the fleet showcase.",
    highlights: [
      "Instant pickup & drop-off quote widget in the hero",
      "Clear fleet overview & FAQ accordion section",
      "Direct phone, email, and WhatsApp booking channels",
    ],
    images: {
      hero: "/portfolio/websites/justcabbie/hero.webp",
      footer: "/portfolio/websites/justcabbie/footer.webp",
      mobile: "/portfolio/websites/justcabbie/mobile.webp",
    },
  },
  {
    id: 8,
    slug: "smartkoshk",
    title: "SmartKoshk",
    liveUrl: "https://smartkoshk.com/",
    displayDomain: "smartkoshk.com",
    category: "E-Commerce",
    industry: "Consumer Electronics Store",
    badge: "White-Label Build",
    techStack: ["Shopify", "Cloudflare", "Mega-Menu UX"],
    summary:
      "High-volume Shopify electronics storefront designed for fast category discovery across mobiles, audio, watches, gaming, and home appliances.",
    highlights: [
      "Visual icon-driven category carousel above the fold",
      "Live search bar, order tracking & store locator",
      "Promo cards paired with trust & return badges",
    ],
    images: {
      hero: "/portfolio/websites/smartkoshk/hero.webp",
      footer: "/portfolio/websites/smartkoshk/footer.webp",
      mobile: "/portfolio/websites/smartkoshk/mobile.webp",
    },
  },
  {
    id: 9,
    slug: "paras-art-fever",
    title: "Paras Art Fever",
    liveUrl: "https://www.parasartfever.com/",
    displayDomain: "parasartfever.com",
    category: "E-Commerce",
    industry: "Art Supplies & Stationery Store",
    badge: "White-Label Build",
    techStack: ["WordPress", "Elementor", "Cloudflare"],
    summary:
      "Vibrant art supplies online store combining fast category browsing, search with category filter, and clear visual merchandising.",
    highlights: [
      "All-category search bar & horizontal product strip",
      "Clear top announcement shipping bar & wishlist cart",
      "Full mobile shopping flow with quick inquiry chat",
    ],
    images: {
      hero: "/portfolio/websites/paras-art-fever/hero.webp",
      footer: "/portfolio/websites/paras-art-fever/footer.webp",
      mobile: "/portfolio/websites/paras-art-fever/mobile.webp",
    },
  },
  {
    id: 10,
    slug: "alm-test-tag",
    title: "ALM Test & Tag",
    liveUrl: "https://almwest.com.au/",
    displayDomain: "almwest.com.au",
    category: "Real Estate & Trades",
    industry: "Fire & Electrical Compliance · Perth, AU",
    badge: "White-Label Build",
    techStack: ["WordPress", "Elementor", "WooCommerce"],
    summary:
      "Focused local compliance website communicating fire, electrical testing, and emergency lighting services clearly for commercial buyers in Perth.",
    highlights: [
      "Direct after-hours & weekend availability callout",
      "Simple 5-item navigation focused on prices & contact",
      "Clean, fast-loading dark atmospheric hero",
    ],
    images: {
      hero: "/portfolio/websites/alm-test-tag/hero.webp",
      footer: "/portfolio/websites/alm-test-tag/footer.webp",
    },
  },
  {
    id: 11,
    slug: "instrumentation-engineers",
    title: "Instrumentation Engineers Ltd",
    liveUrl: "https://iel-bd.com/",
    displayDomain: "iel-bd.com",
    category: "SaaS & Corporate",
    industry: "Industrial Automation & Engineering",
    badge: "White-Label Build",
    techStack: ["WordPress", "Elementor", "B2B Architecture"],
    summary:
      "Structured corporate site for an industrial automation supplier organizing technical products, lifecycle services, ready stock, and quote requests cleanly.",
    highlights: [
      "Structured mega-menu for products & industry solutions",
      "Four-card quick jump strip right below the hero",
      "Clear Request a Quote conversion path in utility bar",
    ],
    images: {
      hero: "/portfolio/websites/instrumentation-engineers/hero.webp",
      footer: "/portfolio/websites/instrumentation-engineers/footer.webp",
    },
  },
  {
    id: 12,
    slug: "technicolor-painting",
    title: "Technicolor Painting",
    liveUrl: "https://technicolorpainting.com.au/",
    displayDomain: "technicolorpainting.com.au",
    category: "Real Estate & Trades",
    industry: "Residential & Commercial Painting · Sydney, AU",
    badge: "White-Label Build",
    techStack: ["Custom Web Stack", "Local Lead Gen UI"],
    summary:
      "Conversion-focused Australian trades website pairing prominent phone and quote CTAs with verified Google review trust signals right above the fold.",
    highlights: [
      "High-visibility click-to-call & quote request CTAs",
      "84+ Google review trust badge anchored in hero",
      "Structured residential, commercial & strata service list",
    ],
    images: {
      hero: "/portfolio/websites/technicolor-painting/hero.webp",
      footer: "/portfolio/websites/technicolor-painting/footer.webp",
      mobile: "/portfolio/websites/technicolor-painting/mobile.webp",
    },
  },
];

export const WEBSITE_FILTER_CATEGORIES: readonly WebsiteFilterCategory[] = [
  "All",
  "SaaS & Corporate",
  "E-Commerce",
  "Beauty & Services",
  "Real Estate & Trades",
] as const;

export const HOME_SHELF_SLUGS = [
  "makeup-by-andee",
  "block-a1",
  "salwa-real-estate",
  "the-ladies-room",
  "fluid-fill-matic",
] as const;

export const homeShelfWebsites: WebsitePortfolioItem[] = HOME_SHELF_SLUGS.map(
  (slug) => approvedWebsites.find((w) => w.slug === slug)!
).filter(Boolean);

export const uiMockups: UiMockupItem[] = [
  {
    id: "epl-saas-dashboard",
    title: "EPL SaaS Overview Dashboard",
    category: "SaaS Dashboard UI",
    summary:
      "Clean healthcare and document-workflow analytics dashboard balancing status donut charts, filterable data tables, and calm hierarchy.",
    image: "/portfolio/web-design/epl-saas-dashboard.webp",
    tags: ["Dashboard UI", "Data Tables", "Design System"],
  },
  {
    id: "pure-lite-branding",
    title: "Pure Lite — Brand Identity System",
    category: "Visual Identity & UI",
    summary:
      "Bold dark-mode beverage identity system spanning social templates, packaging art direction, and typography rules.",
    image: "/portfolio/web-design/pure-lite-branding.webp",
    tags: ["Brand Identity", "Dark Mode", "Typography"],
  },
  {
    id: "pure-lite-web",
    title: "Pure Lite — Web & Mobile Flow",
    category: "Web Design Concept",
    summary:
      "Coordinated desktop and mobile commerce layout extending the Pure Lite identity into product highlights, reviews, and newsletter signup.",
    image: "/portfolio/web-design/pure-lite-web.webp",
    tags: ["E-Commerce UI", "Responsive Flow", "Editorial Layout"],
  },
];

export const appShowcases: AppShowcaseItem[] = [
  {
    id: "ludo-safari",
    title: "Ludo Safari",
    category: "Multiplayer Gaming App · Mobile UI",
    summary:
      "Vibrant multiplayer board game interface spanning splash, lobby, game rooms, and social flows—cropped clean for crisp mobile preview.",
    statusNote: "Presented as a curated mobile UI gallery (original domain is offline).",
    highlights: [
      "Custom illustrated splash, lobby & mode-selection screens",
      "Readable board state, avatars & tactile game controls",
      "Cleanly cropped status-bar-free presentation gallery",
    ],
    screens: [
      "/portfolio/apps/ludo-safari/screen-01.webp",
      "/portfolio/apps/ludo-safari/screen-02.webp",
      "/portfolio/apps/ludo-safari/screen-03.webp",
      "/portfolio/apps/ludo-safari/screen-04.webp",
      "/portfolio/apps/ludo-safari/screen-05.webp",
      "/portfolio/apps/ludo-safari/screen-06.webp",
    ],
  },
  {
    id: "test-master",
    title: "Test Master",
    category: "Educational MCQ Quiz App · Android",
    summary:
      "Student exam-prep Android app structured around guided quizzes, instant score breakdowns, answer explanations, and progress tracking.",
    statusNote: "Curated screen set (draft/typo screen excluded during quality audit).",
    highlights: [
      "Clean score summaries & percentage review cards",
      "Simple study guide & test-taking instructions",
      "Lightweight Android UI designed for quick phone sessions",
    ],
    screens: [
      "/portfolio/apps/test-master/screen-01.webp",
      "/portfolio/apps/test-master/screen-02.webp",
      "/portfolio/apps/test-master/screen-03.webp",
      "/portfolio/apps/test-master/screen-04.webp",
      "/portfolio/apps/test-master/screen-05.webp",
      "/portfolio/apps/test-master/screen-06.webp",
    ],
  },
];

export const SEO_FOCUS_TAGS: readonly SeoFocusTag[] = [
  "All",
  "Google Search",
  "AI Search (GEO)",
  "Local Authority",
] as const;

export const seoCaseStudies: SeoCaseStudyItem[] = [
  {
    slug: "babaeven-hebrew-seo",
    title: "Baba Even",
    niche: "Garden Stone & Nursery · Multilingual Hebrew SEO (Israel)",
    focus: "Google Search",
    domain: "babaeven.co.il",
    liveUrl: "https://babaeven.co.il/",
    summary:
      "Hebrew-language organic search campaign for a garden stone shop and nursery in Israel—scaling monthly Google clicks 4x to a 1,381/mo peak and securing page-one average positions across core product queries.",
    sourceNote:
      "Verified via Google Search Console (27 Sep 2025 – 19 Dec 2026). Full-month bar chart; positions reflect period averages.",
    headlineStats: [
      { label: "Google Clicks", value: "11.7K", detail: "16-month total" },
      { label: "Impressions", value: "681K", detail: "1.7% avg. CTR" },
      { label: "Click Growth", value: "4x", detail: "349 → 1,381/mo peak" },
      { label: "Impression Lift", value: "3.3x", detail: "Oct '25 → May '26 peak" },
    ],
    tableTitle: "Page-One Product Searches",
    tableValueLabel: "Avg. Pos",
    keywords: [
      {
        keyword: "אדני רכבת כפר קאסם",
        subtitle: "Railway sleepers, Kafr Qasim",
        value: "3.9",
      },
      {
        keyword: "אבן תיחום לגינה",
        subtitle: "Garden edging stone",
        value: "5.4",
      },
      {
        keyword: "חצץ לגינה",
        subtitle: "Garden gravel",
        value: "5.5",
      },
      {
        keyword: "סלעים לגינה",
        subtitle: "Garden rocks",
        value: "7.0",
      },
      {
        keyword: "שבבי עץ לגינה",
        subtitle: "Garden wood chips",
        value: "7.3",
      },
    ],
    monthlyBars: [
      { month: "Oct", value: 349 },
      { month: "Nov", value: 540 },
      { month: "Dec", value: 690 },
      { month: "Jan", value: 645 },
      { month: "Feb", value: 780 },
      { month: "Mar", value: 1140 },
      { month: "Apr", value: 1381, isPeak: true },
      { month: "May", value: 1270 },
      { month: "Jun", value: 1190 },
      { month: "Jul", value: 1080 },
      { month: "Aug", value: 790 },
      { month: "Sep", value: 405 },
      { month: "Oct", value: 505 },
      { month: "Nov", value: 409 },
    ],
    proofCharts: [
      {
        id: "gsc",
        label: "Google Search Console",
        caption: "11.7K clicks · 681K impressions · 13.6 average position (27 Sep 2025 – 19 Dec 2026)",
        image: "/portfolio/seo/case-studies/babaeven/gsc-performance.webp",
      },
    ],
  },
  {
    slug: "exode20-ai-citations",
    title: "Exode20",
    niche: "Bilingual English & Spanish Publishing · Bing & AI Answers (GEO)",
    focus: "AI Search (GEO)",
    domain: "exode20.com",
    liveUrl: "https://exode20.com/",
    summary:
      "Structured bilingual content architecture built to earn citations in Microsoft Copilot and partner AI answer engines while growing Bing search impressions 3.7x in eight weeks.",
    sourceNote:
      "Verified via Bing Webmaster Tools (12 Oct – 19 Dec 2026). Bing impressions rose from 1,071 (first 4 weeks) to 3,934 (latest 4 weeks).",
    headlineStats: [
      { label: "AI Citations", value: "3.6K", detail: "Copilot & partner AI" },
      { label: "Bing Impressions", value: "6.8K", detail: "1.89% avg. CTR" },
      { label: "Impression Lift", value: "3.7x", detail: "1,071 → 3,934" },
      { label: "Top Share", value: "45%", detail: "Citation share peak" },
    ],
    tableTitle: "Queries Cited in AI Answers",
    tableValueLabel: "Citations · Share",
    keywords: [
      { keyword: "ten commandments in order", value: "1.3K", secondaryValue: "20%" },
      { keyword: "list the ten commandments in order", value: "45", secondaryValue: "13%" },
      { keyword: "10 commandments in order simplified", value: "39", secondaryValue: "30%" },
      { keyword: "10 mandamientos 7 pecados capitales", value: "35", secondaryValue: "45%" },
      { keyword: "los 10 mandamientos los 7 pecados capitales", value: "34", secondaryValue: "43%" },
    ],
    proofCharts: [
      {
        id: "ai-citations",
        label: "AI Citations (3.6K)",
        caption: "3.6K total citations across Microsoft Copilot & partners · 6 avg. cited pages",
        image: "/portfolio/seo/case-studies/exode20/ai-citations.webp",
      },
      {
        id: "bing-search",
        label: "Bing Search (6.8K)",
        caption: "6.8K Bing impressions · 129 clicks · 1.89% avg. CTR (12 Oct – 19 Dec 2026)",
        image: "/portfolio/seo/case-studies/exode20/bing-performance.webp",
      },
    ],
  },
  {
    slug: "tesvotech-launch-indexing",
    title: "TesvoTech",
    niche: "B2B Software Agency · Brand-New Domain Launch SEO",
    focus: "Google Search",
    domain: "tesvotech.com",
    liveUrl: "https://tesvotech.com/",
    summary:
      "Clean technical launch architecture for a brand-new B2B software domain registered 8 November 2026—earning its first Google impression in 3 days and surfacing 48 pages for commercial MVP buyer searches within six weeks.",
    editorialNote:
      "Early-stage launch proof: Google is already matching 48 pages to high-intent founder queries at six weeks old, building the indexing foundation before page-one clicks compound.",
    sourceNote:
      "Verified via Google Search Console (11 Nov – 19 Dec 2026). Impressions grew 3.1x from 315 (11–24 Nov) to 980 (6–19 Dec).",
    headlineStats: [
      { label: "First Impression", value: "3 Days", detail: "From registration" },
      { label: "Early Impressions", value: "2.32K", detail: "First 6 weeks live" },
      { label: "2-Week Lift", value: "3.1x", detail: "315 → 980 impr." },
      { label: "Indexed Pages", value: "48", detail: "Surfacing in Google" },
    ],
    tableTitle: "Buyer Searches Surfacing Early",
    tableValueLabel: "Impressions",
    keywords: [
      { keyword: "how long to build mvp", value: "215" },
      { keyword: "app store launch tracker", value: "146" },
      { keyword: "doctor appointment app development", value: "99" },
      { keyword: "mvp development for non-technical founders", value: "76" },
      { keyword: "mvp guide for non technical founders", value: "75" },
    ],
    proofCharts: [
      {
        id: "gsc-launch",
        label: "Google Search Console",
        caption: "2.32K impressions across 48 indexed pages in the first 6 weeks (11 Nov – 19 Dec 2026)",
        image: "/portfolio/seo/case-studies/tesvotech/gsc-indexing.webp",
      },
    ],
  },
  {
    slug: "veteran-garage-door",
    title: "Veteran Garage Door",
    niche: "Home Services · Dallas, Garland & Plano, TX",
    focus: "Local Authority",
    domain: "veterangaragedoor.com",
    liveUrl: "https://veterangaragedoor.com/",
    summary:
      "Local SEO authority campaign growing Semrush Authority Score from 2 to 38 and organic search traffic from 0 to 25.9K monthly visits across North Texas cities.",
    sourceNote: "Verified via paired Semrush Domain Overview before & after snapshots.",
    headlineStats: [
      { label: "Authority Score", value: "2 → 38", detail: "Semrush AS" },
      { label: "Organic Traffic", value: "0 → 25.9K", detail: "Monthly visits" },
      { label: "Backlinks", value: "124.8K", detail: "5.83K ref. domains" },
      { label: "Local Ranks", value: "#1 – #4", detail: "5 core service terms" },
    ],
    tableTitle: "Target Local Rankings",
    tableValueLabel: "Rank",
    keywords: [
      { keyword: "Garage Door Spring Repair Garland", value: "#1" },
      { keyword: "Garage Door Repair", value: "#2" },
      { keyword: "Garage Door Repair Frisco", value: "#2" },
      { keyword: "Garage Door Repair Dallas", value: "#3" },
      { keyword: "Garage Door Repair Plano", value: "#4" },
    ],
    beforeImage: "/portfolio/seo/case-studies/veteran-garage-door/before.webp",
    afterImage: "/portfolio/seo/case-studies/veteran-garage-door/after.webp",
  },
  {
    slug: "dg-limo-new-jersey",
    title: "D&G Limo New Jersey",
    niche: "Private Chauffeur & Limo · New Jersey",
    focus: "Local Authority",
    domain: "dg-limo.com",
    liveUrl: "https://dg-limo.com/",
    summary:
      "Ahrefs organic search growth campaign lifting Domain Rating from 0.2 to 4.5 and organic traffic from 400 to 1.3K visits/month with top-3 local booking intent.",
    sourceNote: "Verified via paired Ahrefs Site Explorer before & after snapshots.",
    headlineStats: [
      { label: "Domain Rating", value: "0.2 → 4.5", detail: "Ahrefs DR" },
      { label: "Organic Traffic", value: "400 → 1.3K", detail: "$3.6K traffic value" },
      { label: "Organic Keywords", value: "2.4K", detail: "307 ref. domains" },
      { label: "#1 Local Terms", value: "3 Core", detail: "High-intent bookings" },
    ],
    tableTitle: "Target Local Rankings",
    tableValueLabel: "Rank",
    keywords: [
      { keyword: "limo rental near me", value: "#1" },
      { keyword: "Rent Limo Near Me", value: "#1" },
      { keyword: "Limo Services In New Jersey", value: "#1" },
      { keyword: "Limo Rental Near Me Prices", value: "#2" },
      { keyword: "Corporate Limousine Service", value: "#3" },
    ],
    beforeImage: "/portfolio/seo/case-studies/dg-limo-new-jersey/before.webp",
    afterImage: "/portfolio/seo/case-studies/dg-limo-new-jersey/after.webp",
  },
];

export const seoAnalyticsCharts: SeoAnalyticsChart[] = [
  {
    id: "gsc-212k",
    title: "Google Search Console — Long-Term Organic Scale",
    platform: "Google Search Console",
    metricHighlight: "212K Clicks · 11.1M Impressions",
    image: "/portfolio/seo/analytics/gsc-212k-clicks.webp",
  },
  {
    id: "gbp-23k",
    title: "Google Business Profile — Local Customer Actions",
    platform: "Google Business Profile",
    metricHighlight: "23,737 Interactions",
    image: "/portfolio/seo/analytics/gbp-23k-interactions.webp",
  },
  {
    id: "gsc-5k",
    title: "Google Search Console — 12-Month Growth",
    platform: "Google Search Console",
    metricHighlight: "5.85K Clicks · 2.3M Impressions",
    image: "/portfolio/seo/analytics/gsc-5k-clicks.webp",
  },
  {
    id: "ahrefs-curve",
    title: "Ahrefs — 1-Year DR & Organic Traffic Climb",
    platform: "Ahrefs",
    metricHighlight: "Steady YoY Growth",
    image: "/portfolio/seo/analytics/ahrefs-growth-curve.webp",
  },
  {
    id: "organic-kw",
    title: "Keyword Progression — Top 1–3, 4–10 & 11–20",
    platform: "Rank Tracking",
    metricHighlight: "Top-3 Visibility Climb",
    image: "/portfolio/seo/analytics/organic-keywords-growth.webp",
  },
  {
    id: "ga4-users",
    title: "Google Analytics 4 — Engagement Snapshot",
    platform: "GA4",
    metricHighlight: "6.5K Active Users · 57K Events",
    image: "/portfolio/seo/analytics/ga4-active-users.webp",
  },
];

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
  /** Self-initiated design, not a client project. Always labelled on the page. */
  studioConcept?: boolean;
}

export interface AppScreen {
  name: string;
  src: string;
}

export interface AppShowcaseItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  screens: AppScreen[];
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
    id: "duskwell-store",
    title: "Duskwell: lamp shop",
    category: "Online store",
    summary:
      "A product page lit by the product. Turn the dimmer down and the lamp, the wall and the page dim with it.",
    image: "/portfolio/web-design/studio/duskwell-store.webp",
    tags: ["E-commerce", "Product page", "3D render"],
    studioConcept: true,
  },
  {
    id: "vesper-rail",
    title: "Vesper Rail: night train app",
    category: "Travel app",
    summary:
      "Book a cabin, see the bed you will sleep in, and get a knock with coffee before your stop.",
    image: "/portfolio/web-design/studio/vesper-rail.webp",
    tags: ["Mobile app", "Booking flow", "Illustration"],
    studioConcept: true,
  },
  {
    id: "halle-nord",
    title: "Halle Nord: concert seats",
    category: "Ticket booking",
    summary:
      "Every seat in the hall on one screen, with the view and the sound from the one you pick.",
    image: "/portfolio/web-design/studio/halle-nord.webp",
    tags: ["Booking", "Seat map", "Responsive web"],
    studioConcept: true,
  },
  {
    id: "slopebook",
    title: "Slopebook: vineyard planner",
    category: "Operations dashboard",
    summary:
      "A map that tells a grower which rows to pick first, and why, before the rain arrives.",
    image: "/portfolio/web-design/studio/slopebook.webp",
    tags: ["Dashboard", "Data map", "Web app"],
    studioConcept: true,
  },
  {
    id: "duskwell-app",
    title: "Duskwell: lamp control",
    category: "Smart home app",
    summary:
      "Three lighting moods, one dimmer. Each screen glows at the level the lamp is set to.",
    image: "/portfolio/web-design/studio/duskwell-app.webp",
    tags: ["Mobile app", "Controls", "Dark UI"],
    studioConcept: true,
  },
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
    title: "Pure Lite: Brand Identity System",
    category: "Visual Identity & UI",
    summary:
      "Bold dark-mode beverage identity system spanning social templates, packaging art direction, and typography rules.",
    image: "/portfolio/web-design/pure-lite-branding.webp",
    tags: ["Brand Identity", "Dark Mode", "Typography"],
  },
  {
    id: "pure-lite-web",
    title: "Pure Lite: Web & Mobile Flow",
    category: "Web Design Concept",
    summary:
      "Coordinated desktop and mobile commerce layout extending the Pure Lite identity into product highlights, reviews, and newsletter signup.",
    image: "/portfolio/web-design/pure-lite-web.webp",
    tags: ["E-Commerce UI", "Responsive Flow", "Editorial Layout"],
  },
];

export const appShowcases: AppShowcaseItem[] = [
  {
    id: "marisol-bay",
    title: "Marisol Bay",
    category: "Hotel and resort app",
    summary:
      "One app for the whole stay. Guests pick dates by price, open the door with their phone, order to the pool, and check out without visiting the front desk.",
    highlights: [
      "Digital room key that works without signal",
      "Lights, cooling and curtains on one screen",
      "Room service charged straight to the room",
    ],
    screens: [
      { name: "Welcome", src: "/portfolio/apps/marisol-bay/01-welcome.webp" },
      { name: "Choose dates", src: "/portfolio/apps/marisol-bay/02-choose-dates.webp" },
      { name: "Rooms", src: "/portfolio/apps/marisol-bay/03-rooms.webp" },
      { name: "My stay", src: "/portfolio/apps/marisol-bay/04-my-stay.webp" },
      { name: "Digital key", src: "/portfolio/apps/marisol-bay/05-digital-key.webp" },
      { name: "Room control", src: "/portfolio/apps/marisol-bay/06-room-control.webp" },
      { name: "Room service", src: "/portfolio/apps/marisol-bay/07-room-service.webp" },
      { name: "Plan the day", src: "/portfolio/apps/marisol-bay/08-plan-the-day.webp" },
      { name: "Express checkout", src: "/portfolio/apps/marisol-bay/09-express-checkout.webp" },
    ],
  },
  {
    id: "pulsehaus",
    title: "Pulsehaus",
    category: "Gym and training app",
    summary:
      "Everything a gym member needs, from booking a class to logging the last set. Big type and high contrast keep it readable in the middle of a workout.",
    highlights: [
      "Pick your exact bike before class starts",
      "Weight, reps and rest timer in one view",
      "Team challenges that bring members back",
    ],
    screens: [
      { name: "Today", src: "/portfolio/apps/pulsehaus/01-today.webp" },
      { name: "Classes", src: "/portfolio/apps/pulsehaus/02-classes.webp" },
      { name: "Pick your spot", src: "/portfolio/apps/pulsehaus/03-pick-your-spot.webp" },
      { name: "Check in", src: "/portfolio/apps/pulsehaus/04-check-in.webp" },
      { name: "Live workout", src: "/portfolio/apps/pulsehaus/05-live-workout.webp" },
      { name: "Workout summary", src: "/portfolio/apps/pulsehaus/06-workout-summary.webp" },
      { name: "Progress", src: "/portfolio/apps/pulsehaus/07-progress.webp" },
      { name: "Team challenge", src: "/portfolio/apps/pulsehaus/08-team-challenge.webp" },
    ],
  },
  {
    id: "oriel",
    title: "Oriel",
    category: "Personal banking app",
    summary:
      "A calm banking app that shows where the money goes. It flags unused subscriptions, splits bills from a photo, and warns before a tight week.",
    highlights: [
      "Scan a receipt and split it by dish",
      "Card limits and freeze in one tap",
      "A month-ahead view of the lowest balance",
    ],
    screens: [
      { name: "Home", src: "/portfolio/apps/oriel/01-home.webp" },
      { name: "Spending", src: "/portfolio/apps/oriel/02-spending.webp" },
      { name: "Card controls", src: "/portfolio/apps/oriel/03-card-controls.webp" },
      { name: "Send money", src: "/portfolio/apps/oriel/04-send-money.webp" },
      { name: "Split a receipt", src: "/portfolio/apps/oriel/05-split-a-receipt.webp" },
      { name: "Savings goals", src: "/portfolio/apps/oriel/06-savings-goals.webp" },
      { name: "Subscriptions", src: "/portfolio/apps/oriel/07-subscriptions.webp" },
      { name: "Month ahead", src: "/portfolio/apps/oriel/08-month-ahead.webp" },
    ],
  },
  {
    id: "saffra",
    title: "Saffra",
    category: "Restaurant ordering app",
    summary:
      "Delivery, table booking and paying at the table for one restaurant. Friends can order together and still pay only for their own food.",
    highlights: [
      "Group orders where everyone pays their share",
      "Live courier tracking with a clear arrival time",
      "Table booking on a real floor plan",
    ],
    screens: [
      { name: "Home", src: "/portfolio/apps/saffra/01-home.webp" },
      { name: "Dish", src: "/portfolio/apps/saffra/02-dish.webp" },
      { name: "Group order", src: "/portfolio/apps/saffra/03-group-order.webp" },
      { name: "Checkout", src: "/portfolio/apps/saffra/04-checkout.webp" },
      { name: "Live tracking", src: "/portfolio/apps/saffra/05-live-tracking.webp" },
      { name: "Book a table", src: "/portfolio/apps/saffra/06-book-a-table.webp" },
      { name: "Pay at table", src: "/portfolio/apps/saffra/07-pay-at-table.webp" },
      { name: "Rewards", src: "/portfolio/apps/saffra/08-rewards.webp" },
    ],
  },
  {
    id: "halden",
    title: "Halden",
    category: "Homeware shopping app",
    summary:
      "A quiet store that lets the products lead. Shoppers can place furniture in their own room or find an item by pointing the camera at it.",
    highlights: [
      "See furniture at true size in your room",
      "Search the shop with a photo",
      "Shared gift lists for friends and family",
    ],
    screens: [
      { name: "Shop", src: "/portfolio/apps/halden/01-shop.webp" },
      { name: "Browse", src: "/portfolio/apps/halden/02-browse.webp" },
      { name: "Product", src: "/portfolio/apps/halden/03-product.webp" },
      { name: "View in room", src: "/portfolio/apps/halden/04-view-in-room.webp" },
      { name: "Snap to find", src: "/portfolio/apps/halden/05-snap-to-find.webp" },
      { name: "Bag", src: "/portfolio/apps/halden/06-bag.webp" },
      { name: "Track order", src: "/portfolio/apps/halden/07-track-order.webp" },
      { name: "Shared list", src: "/portfolio/apps/halden/08-shared-list.webp" },
    ],
  },
  {
    id: "nocto",
    title: "Nocto",
    category: "Live events and ticketing app",
    summary:
      "From finding a show to the set list afterwards. Fans see the view from a seat before they buy, and order drinks without leaving it.",
    highlights: [
      "Preview the stage from your exact seat",
      "Send tickets to friends inside the app",
      "Food and drinks brought to your row",
    ],
    screens: [
      { name: "Discover", src: "/portfolio/apps/nocto/01-discover.webp" },
      { name: "Event", src: "/portfolio/apps/nocto/02-event.webp" },
      { name: "Choose seats", src: "/portfolio/apps/nocto/03-choose-seats.webp" },
      { name: "View from seat", src: "/portfolio/apps/nocto/04-view-from-seat.webp" },
      { name: "Ticket", src: "/portfolio/apps/nocto/05-ticket.webp" },
      { name: "Send a ticket", src: "/portfolio/apps/nocto/06-send-a-ticket.webp" },
      { name: "Order to seat", src: "/portfolio/apps/nocto/07-order-to-seat.webp" },
      { name: "After the show", src: "/portfolio/apps/nocto/08-after-the-show.webp" },
    ],
  },
  {
    id: "keystead",
    title: "Keystead",
    category: "Property search app",
    summary:
      "House hunting without the spreadsheets. Buyers draw their own search area, compare homes side by side, and follow the offer through to the keys.",
    highlights: [
      "Draw a search area right on the map",
      "Mortgage cost updates as you slide",
      "Every step of the offer in one timeline",
    ],
    screens: [
      { name: "Discover", src: "/portfolio/apps/keystead/01-discover.webp" },
      { name: "Draw to search", src: "/portfolio/apps/keystead/02-draw-to-search.webp" },
      { name: "Home details", src: "/portfolio/apps/keystead/03-home-details.webp" },
      { name: "Floor plan", src: "/portfolio/apps/keystead/04-floor-plan.webp" },
      { name: "Mortgage", src: "/portfolio/apps/keystead/05-mortgage.webp" },
      { name: "Book a viewing", src: "/portfolio/apps/keystead/06-book-a-viewing.webp" },
      { name: "Compare", src: "/portfolio/apps/keystead/07-compare.webp" },
      { name: "Offer tracker", src: "/portfolio/apps/keystead/08-offer-tracker.webp" },
    ],
  },
  {
    id: "careloom",
    title: "Careloom",
    category: "Healthcare app",
    summary:
      "Care that is easy to follow, from the first symptom to the prescription. Plain words and large controls help patients of any age.",
    highlights: [
      "Tap where it hurts to describe a symptom",
      "Live queue that says when to leave home",
      "Test results explained in plain language",
    ],
    screens: [
      { name: "Home", src: "/portfolio/apps/careloom/01-home.webp" },
      { name: "Symptom check", src: "/portfolio/apps/careloom/02-symptom-check.webp" },
      { name: "Find a doctor", src: "/portfolio/apps/careloom/03-find-a-doctor.webp" },
      { name: "Book a time", src: "/portfolio/apps/careloom/04-book-a-time.webp" },
      { name: "Live queue", src: "/portfolio/apps/careloom/05-live-queue.webp" },
      { name: "Video visit", src: "/portfolio/apps/careloom/06-video-visit.webp" },
      { name: "Results", src: "/portfolio/apps/careloom/07-results.webp" },
      { name: "Medicines", src: "/portfolio/apps/careloom/08-medicines.webp" },
    ],
  },
  {
    id: "ampwell",
    title: "Ampwell",
    category: "EV charging app",
    summary:
      "Find a free charger, start it and see the cost as the car fills. At home, it picks the cheapest hours of the night on its own.",
    highlights: [
      "Chargers shown as free or busy right now",
      "Trips planned around charging stops",
      "Home charging timed for the lowest price",
    ],
    screens: [
      { name: "Map", src: "/portfolio/apps/ampwell/01-map.webp" },
      { name: "Station", src: "/portfolio/apps/ampwell/02-station.webp" },
      { name: "Route planner", src: "/portfolio/apps/ampwell/03-route-planner.webp" },
      { name: "Start charging", src: "/portfolio/apps/ampwell/04-start-charging.webp" },
      { name: "Live charging", src: "/portfolio/apps/ampwell/05-live-charging.webp" },
      { name: "Receipt", src: "/portfolio/apps/ampwell/06-receipt.webp" },
      { name: "Home charging", src: "/portfolio/apps/ampwell/07-home-charging.webp" },
      { name: "My car", src: "/portfolio/apps/ampwell/08-my-car.webp" },
    ],
  },
  {
    id: "fettle",
    title: "Fettle",
    category: "Home repair app",
    summary:
      "Show the problem, see a fixed price and book a time. Homeowners know who is coming, what it costs and when it is finished.",
    highlights: [
      "A photo becomes a fixed price",
      "Track the pro on the way to your door",
      "Extra work needs your approval first",
    ],
    screens: [
      { name: "Home", src: "/portfolio/apps/fettle/01-home.webp" },
      { name: "Show the problem", src: "/portfolio/apps/fettle/02-show-the-problem.webp" },
      { name: "Instant price", src: "/portfolio/apps/fettle/03-instant-price.webp" },
      { name: "Pick a time", src: "/portfolio/apps/fettle/04-pick-a-time.webp" },
      { name: "Pro on the way", src: "/portfolio/apps/fettle/05-pro-on-the-way.webp" },
      { name: "Job progress", src: "/portfolio/apps/fettle/06-job-progress.webp" },
      { name: "Pay", src: "/portfolio/apps/fettle/07-pay.webp" },
      { name: "Home care plan", src: "/portfolio/apps/fettle/08-home-care-plan.webp" },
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
    niche: "Garden Stone & Nursery, Multilingual Hebrew SEO, Israel",
    focus: "Google Search",
    domain: "babaeven.co.il",
    liveUrl: "https://babaeven.co.il/",
    summary:
      "Hebrew-language organic search campaign for a garden stone shop and nursery in Israel, scaling monthly Google clicks 4x to a 1,381/mo peak and securing page-one average positions across core product queries.",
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
    niche: "English & Spanish Publishing, Bing & AI Answers",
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
    niche: "B2B Software Agency, Brand-New Domain Launch SEO",
    focus: "Google Search",
    domain: "tesvotech.com",
    liveUrl: "https://tesvotech.com/",
    summary:
      "Clean technical launch architecture for a brand-new B2B software domain registered 8 November 2026, earning its first Google impression in 3 days and surfacing 48 pages for commercial MVP buyer searches within six weeks.",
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
    niche: "Home Services, Dallas, Garland & Plano, TX",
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
    niche: "Private Chauffeur & Limo, New Jersey",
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
    title: "Google Search Console: Long-Term Organic Scale",
    platform: "Google Search Console",
    metricHighlight: "212K Clicks · 11.1M Impressions",
    image: "/portfolio/seo/analytics/gsc-212k-clicks.webp",
  },
  {
    id: "gbp-23k",
    title: "Google Business Profile: Local Customer Actions",
    platform: "Google Business Profile",
    metricHighlight: "23,737 Interactions",
    image: "/portfolio/seo/analytics/gbp-23k-interactions.webp",
  },
  {
    id: "gsc-5k",
    title: "Google Search Console: 12-Month Growth",
    platform: "Google Search Console",
    metricHighlight: "5.85K Clicks · 2.3M Impressions",
    image: "/portfolio/seo/analytics/gsc-5k-clicks.webp",
  },
  {
    id: "ahrefs-curve",
    title: "Ahrefs: 1-Year DR & Organic Traffic Climb",
    platform: "Ahrefs",
    metricHighlight: "Steady YoY Growth",
    image: "/portfolio/seo/analytics/ahrefs-growth-curve.webp",
  },
  {
    id: "organic-kw",
    title: "Keyword Progression: Top 1–3, 4–10 & 11–20",
    platform: "Rank Tracking",
    metricHighlight: "Top-3 Visibility Climb",
    image: "/portfolio/seo/analytics/organic-keywords-growth.webp",
  },
  {
    id: "ga4-users",
    title: "Google Analytics 4: Engagement Snapshot",
    platform: "GA4",
    metricHighlight: "6.5K Active Users · 57K Events",
    image: "/portfolio/seo/analytics/ga4-active-users.webp",
  },
];

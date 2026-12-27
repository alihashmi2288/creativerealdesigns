/**
 * Central two-tier Services Registry for Creative Realm Designs.
 *
 * RULE: Core Services and Growth Services are ALWAYS kept separate.
 * - Core Services = Website Design, Website Development, Mobile Application Design,
 *   Mobile Application Development, and SEO.
 * - Growth Services = Secondary post-launch services that support Core Services.
 *
 * To add, remove, rename, or finalize pricing for any Growth Service, edit
 * GROWTH_SERVICES below — the Homepage Growth band, /services overview,
 * Navbar Services dropdown, and /services/[slug] pages update automatically.
 */

export interface CoreServiceNavItem {
  id: string;
  title: string;
  shortDesc: string;
  href: string;
}

export interface GrowthDeliverable {
  num: string;
  title: string;
  description: string;
}

export interface GrowthProcessStep {
  num: string;
  shortTitle: string;
  mobileTitle?: string;
  title: string;
  description: string;
}

export interface GrowthSampleItem {
  id: string;
  kind: "image" | "video";
  title: string;
  platform: string;
  metricHighlight?: string;
  caption: string;
  src: string;
  poster?: string;
  width: number;
  height: number;
  alt: string;
  /** Self-initiated design, not a client project. Always labelled on the page. */
  studioConcept?: boolean;
}

export interface RelatedCoreLink {
  title: string;
  reason: string;
  href: string;
  cta: string;
}

export interface GrowthFaqItem {
  q: string;
  a: string;
}

export type GrowthServiceIconId =
  | "paid-ads"
  | "social-media"
  | "animation"
  | "brand-identity";

export interface GrowthServiceConfig {
  slug: string;
  order: string;
  icon: GrowthServiceIconId;
  title: string;
  shortTitle: string;
  navDesc: string;
  cardTagline: string;
  cardSummary: string;
  cardHighlights: string[];
  priceLabel: string;
  /** Flip to true when this service's dedicated landing page & assets are approved. */
  pageReady: boolean;
  heroEyebrow: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  whatItIsLead: string;
  whatItIsBody: string;
  scopeSummaryPoints: { label: string; value: string }[];
  included: GrowthDeliverable[];
  processIntro: string;
  processSteps: GrowthProcessStep[];
  sampleWorkHeading: string;
  sampleWorkSubtitle: string;
  sampleWorkNote?: string;
  sampleWork: GrowthSampleItem[];
  relatedCoreIntro: string;
  relatedCoreServices: RelatedCoreLink[];
  faqs: GrowthFaqItem[];
  ctaHeadline: string;
  ctaDescription: string;
}

/**
 * Exact 3 Core Services — always primary in navigation, hero, and positioning.
 */
export const CORE_SERVICES_NAV: CoreServiceNavItem[] = [
  {
    id: "websites",
    title: "Website Design & Development",
    shortDesc: "Custom fast sites, WordPress, Shopify & Wix",
    href: "/services/websites",
  },
  {
    id: "mobile-apps",
    title: "Mobile App Design & Development",
    shortDesc: "Phone prototypes, iOS & Android builds, store launch",
    href: "/services/mobile-apps",
  },
  {
    id: "seo",
    title: "SEO & AI Search (GEO)",
    shortDesc: "Google Search, Local Maps, ChatGPT & Copilot citations",
    href: "/services/seo",
  },
];

/**
 * Secondary Growth Services — easy to add, remove, rename, or price.
 */
export const GROWTH_SERVICES: GrowthServiceConfig[] = [
  {
    slug: "paid-ads",
    order: "01",
    icon: "paid-ads",
    title: "Paid Ads (Google & Meta)",
    shortTitle: "Paid Ads",
    navDesc: "Google Search, Shopping & Meta lead campaigns",
    cardTagline: "Google Ads & Meta Ads",
    cardSummary:
      "Targeted Google Search and Meta ad campaigns structured to turn your website and landing pages into steady, trackable client inquiries.",
    cardHighlights: [
      "Google Search, Shopping & Display",
      "Meta (Facebook & Instagram) lead funnels",
      "Conversion tracking & clear weekly reporting",
    ],
    priceLabel: "Quoted per project",
    pageReady: true,
    heroEyebrow: "Growth Service · Google Ads & Meta Ads",
    heroHeadlineLine1: "Ads that bring",
    heroHeadlineLine2: "real inquiries.",
    whatItIsLead:
      "Google and Meta campaigns that put your offer in front of buyers, with tracking that shows what each lead cost you.",
    whatItIsBody:
      "Paid Ads work best once your website or online store is ready to convert. We structure, launch, and manage Google Ads and Meta Ads campaigns focused on real leads, booked calls, and store sales, never vanity impressions or bloated agency retainers.",
    scopeSummaryPoints: [
      { label: "Platforms", value: "Google Ads & Meta Ads" },
      { label: "Tracking", value: "GA4, Tag Manager & Meta Pixel" },
      { label: "Reporting", value: "Clear Cost-Per-Lead Summary" },
      { label: "Pricing", value: "Quoted per project" },
    ],
    included: [
      {
        num: "01",
        title: "Account Audit & Campaign Structure",
        description:
          "Keyword intent research, competitor ad review, negative keyword lists, and clean campaign architecture so budget goes only to high-intent searches and audiences.",
      },
      {
        num: "02",
        title: "Google Search, Shopping & Performance Campaigns",
        description:
          "Targeted Search, Shopping, and remarketing campaigns built around exact service or product margins, tight geo-targeting, and clean ad extensions.",
      },
      {
        num: "03",
        title: "Meta Ads (Facebook & Instagram) Setup",
        description:
          "Audience segmentation, lead-generation and retargeting ad sets, creative angle testing, and pixel event alignment across Instagram and Facebook placements.",
      },
      {
        num: "04",
        title: "Conversion Tracking & Attribution",
        description:
          "Proper setup of Google Tag Manager, GA4 conversion events, form/call tracking, and Meta Pixel so every click is tied to real inquiries or orders.",
      },
      {
        num: "05",
        title: "Landing Page Alignment Check",
        description:
          "Before spending budget, we review the landing page your ads send traffic to so message match, mobile load speed, and forms do not waste ad clicks.",
      },
      {
        num: "06",
        title: "Ongoing Bid Tuning & Plain-English Reports",
        description:
          "Routine search-term pruning, bid adjustments, ad copy refresh, and straightforward reporting focused on conversions, cost per conversion, and spend.",
      },
    ],
    processIntro:
      "A clear four-step campaign workflow designed to protect your ad budget from day one and scale what actually converts.",
    processSteps: [
      {
        num: "01",
        shortTitle: "Audit & Plan",
        mobileTitle: "Audit",
        title: "Account Audit & Target Plan",
        description:
          "We review your offer, margins, target locations, and past ad history (if any) to map out keywords, audiences, and budget allocation.",
      },
      {
        num: "02",
        shortTitle: "Tracking & Build",
        mobileTitle: "Build",
        title: "Tracking & Campaign Build",
        description:
          "We configure GA4/Pixel conversion tracking, write focused ad copy, add negative keywords, and check your destination landing pages before launch.",
      },
      {
        num: "03",
        shortTitle: "Launch & Refine",
        mobileTitle: "Optimize",
        title: "Launch & Weekly Optimization",
        description:
          "Once live, we monitor search terms, pause wasted spend, test winning creatives, and shift budget toward campaigns producing real inquiries.",
      },
      {
        num: "04",
        shortTitle: "Clear Reporting",
        mobileTitle: "Report",
        title: "Transparent Performance Reviews",
        description:
          "You see exact spend, clicks, conversions, and cost per conversion straight from your own ad accounts, with 100% account ownership.",
      },
    ],
    sampleWorkHeading: "Numbers from real ad accounts",
    sampleWorkSubtitle:
      "Six Google Ads dashboards from our portfolio. Pick an account, then open the screenshot to read it in full.",
    sampleWorkNote:
      "These are white-label Google Ads accounts, shown without client names. Meta Ads is part of the same service.",
    sampleWork: [
      {
        id: "ads-541k",
        kind: "image",
        title: "High-Volume Lead & Conversion Scale",
        platform: "Google Ads",
        metricHighlight: "944K Clicks · 49.7K Conversions · $9.47 Cost/Conv · $541K Spend",
        caption:
          "Long-term Google Ads account scaling to 49.7K tracked conversions at $9.47 average cost per conversion across $541K total ad spend.",
        src: "/portfolio/growth/paid-ads/google-ads-541k-spend.webp",
        width: 1400,
        height: 467,
        alt: "Google Ads overview showing 944K clicks, 49.7K conversions, $9.47 cost per conversion, and $541K total spend",
      },
      {
        id: "ads-194k",
        kind: "image",
        title: "High-Ticket Service Acquisition",
        platform: "Google Ads",
        metricHighlight: "4.01K Conversions · $48.22 Cost/Conv · $9.82 Avg CPC · $194K Spend",
        caption:
          "Sustained Google Ads conversion performance generating 4.01K conversions at $48.22 cost per conversion across $194K managed spend.",
        src: "/portfolio/growth/paid-ads/google-ads-194k-spend.webp",
        width: 1400,
        height: 574,
        alt: "Google Ads overview showing 4.01K conversions, $48.22 cost per conversion, $9.82 average CPC, and $194K spend",
      },
      {
        id: "ads-133k",
        kind: "image",
        title: "Regional Search Reach & Click Volume",
        platform: "Google Ads",
        metricHighlight: "2.06K Clicks · 133K Impressions · AED 15.3K Spend",
        caption:
          "Regional UAE Google Search campaign delivering 2.06K targeted clicks and 133K impressions at AED 7.41 average CPC.",
        src: "/portfolio/growth/paid-ads/google-ads-133k-impressions.webp",
        width: 1400,
        height: 536,
        alt: "Google Ads overview showing 2.06K clicks, 133K impressions, AED 7.41 average CPC, and AED 15.3K spend",
      },
      {
        id: "ads-110-conv",
        kind: "image",
        title: "Targeted Local Lead Generation",
        platform: "Google Ads",
        metricHighlight: "1.11K Clicks · 22.3K Impressions · 110 Conversions",
        caption:
          "Focused local search campaign producing 110 tracked conversions from 1.11K clicks across AED 10.3K spend.",
        src: "/portfolio/growth/paid-ads/google-ads-110-conversions.webp",
        width: 1400,
        height: 550,
        alt: "Google Ads overview showing 1.11K clicks, 22.3K impressions, 110 conversions, and AED 10.3K spend",
      },
      {
        id: "ads-170-conv",
        kind: "image",
        title: "Efficient Low-CPC Conversion Funnel",
        platform: "Google Ads",
        metricHighlight: "465 Clicks · 170 Conversions · $0.77 Avg CPC · $359 Spend",
        caption:
          "Tightly targeted campaign achieving 170 tracked conversions from 465 clicks at $0.77 average CPC on $359 total spend.",
        src: "/portfolio/growth/paid-ads/google-ads-170-conversions.webp",
        width: 1400,
        height: 524,
        alt: "Google Ads overview showing 465 clicks, 170 conversions, $0.77 average CPC, and $359 spend",
      },
      {
        id: "ads-40-conv",
        kind: "image",
        title: "Focused Niche Conversion Campaign",
        platform: "Google Ads",
        metricHighlight: "275 Clicks · 5.43K Impressions · 40 Conversions",
        caption:
          "Compact niche search campaign delivering 40 conversions from 275 high-intent clicks across 5.43K impressions.",
        src: "/portfolio/growth/paid-ads/google-ads-40-conversions.webp",
        width: 1400,
        height: 483,
        alt: "Google Ads overview showing 275 clicks, 5.43K impressions, and 40 conversions",
      },
    ],
    relatedCoreIntro:
      "Paid traffic only performs as well as the website it lands on, and pairs best with organic search to reduce cost per lead over time.",
    relatedCoreServices: [
      {
        title: "Website Design & Development",
        reason:
          "Fast-loading, focused landing pages raise Google Quality Scores and turn paid clicks into booked inquiries instead of bounces.",
        href: "/services/websites",
        cta: "Explore Websites",
      },
      {
        title: "Google & AI SEO",
        reason:
          "Use Paid Ads for immediate traffic today while SEO builds compounding, non-paid Google visibility that lowers long-term acquisition cost.",
        href: "/services/seo",
        cta: "Explore SEO Services",
      },
    ],
    faqs: [
      {
        q: "Do we own our Google Ads and Meta Ads accounts?",
        a: "Yes, 100%. Campaigns run inside your own ad accounts with your own billing method. You keep full historical data, audiences, and conversion pixels at all times.",
      },
      {
        q: "Is ad spend included in your management fee?",
        a: "No. Ad spend is paid directly to Google and Meta from your billing profile. Our management fee is separate, quoted for your scope and confirmed in writing before launch.",
      },
      {
        q: "Should I start with Google Ads, Meta Ads, or both?",
        a: "If customers already search Google for your service (e.g., local trades, clinics, B2B services), Google Search Ads usually capture intent fastest. If your offer is visual or impulse-driven (e.g., e-commerce, beauty, hospitality), Meta Ads pair strongly alongside Google.",
      },
      {
        q: "Can you fix my landing page if it isn't ready for paid traffic?",
        a: "Yes. Because website design and development are our Core Services, our same senior team can speed up or build a dedicated conversion landing page before you spend budget on clicks.",
      },
      {
        q: "How quickly can a campaign go live?",
        a: "Once we confirm access, goals, and conversion tracking, most campaigns are structured and ready to launch within 5 to 7 business days.",
      },
    ],
    ctaHeadline: "Ready to Turn Ad Spend Into Real Inquiries?",
    ctaDescription:
      "Tell us your target market, offer, and website URL. We'll review your setup and reply within 24 hours with an honest Paid Ads plan.",
  },
  {
    slug: "social-media",
    order: "02",
    icon: "social-media",
    title: "Social Media Marketing & Management",
    shortTitle: "Social Media",
    navDesc: "Brand-consistent posts, carousels & channel management",
    cardTagline: "Content Design & Management",
    cardSummary:
      "Cohesive social media graphics, educational carousels, and consistent monthly publishing that keep your brand active and trustworthy.",
    cardHighlights: [
      "Custom feed grids & swipeable carousels",
      "Content calendar & consistent scheduling",
      "Aligned with your website & visual identity",
    ],
    priceLabel: "Quoted per project",
    pageReady: true,
    heroEyebrow: "Growth Service · Social Media Marketing & Management",
    heroHeadlineLine1: "A feed that looks",
    heroHeadlineLine2: "like your business.",
    whatItIsLead:
      "We plan, design and publish your posts, so anyone who checks your profile sees a business that is open and paying attention.",
    whatItIsBody:
      "Most buyers check your Instagram, LinkedIn, or Facebook right before booking a call or placing an order. We plan, design, and manage custom feed grids, carousels, and promotional graphics aligned directly with your website and brand voice.",
    scopeSummaryPoints: [
      { label: "Channels", value: "Instagram, LinkedIn & Facebook" },
      { label: "Formats", value: "Carousels, Feed Grids & Promo Posts" },
      { label: "Approval", value: "Full Calendar Review Before Posting" },
      { label: "Pricing", value: "Quoted per project" },
    ],
    included: [
      {
        num: "01",
        title: "Channel Audit & Content Pillars",
        description:
          "We tighten your bio, highlights, visual consistency, and weekly content themes so every post reflects what your business actually sells.",
      },
      {
        num: "02",
        title: "Custom Feed Grids & Campaign Graphics",
        description:
          "Bespoke static posts, product showcases, and promotional layouts crafted to match your website typography and palette, never recycled templates.",
      },
      {
        num: "03",
        title: "Educational & Authority Carousels",
        description:
          "Swipeable multi-slide carousels built for saves and shares on Instagram and LinkedIn, breaking down your services, tips, and proof cleanly.",
      },
      {
        num: "04",
        title: "Monthly Content Calendar & Captions",
        description:
          "Clear, plain-English captions, hooks, and hashtags structured in an organized monthly schedule you review and approve in one sitting.",
      },
      {
        num: "05",
        title: "Scheduled Publishing & Profile Hygiene",
        description:
          "Consistent weekly publishing across your active platforms so your channels stay alive without pulling founders away from client work.",
      },
      {
        num: "06",
        title: "Monthly Engagement & Reach Summary",
        description:
          "Simple monthly review highlighting top-performing post formats, profile visits, and website click-throughs to guide next month's creative.",
      },
    ],
    processIntro:
      "A calm monthly creative workflow where you approve every graphic and caption before anything goes live.",
    processSteps: [
      {
        num: "01",
        shortTitle: "Audit & Pillars",
        mobileTitle: "Audit",
        title: "Profile Audit & Content Plan",
        description:
          "We review your current profiles, audience, and services to lock in visual direction and weekly post themes.",
      },
      {
        num: "02",
        shortTitle: "Design Batch",
        mobileTitle: "Design",
        title: "Custom Graphics & Carousels",
        description:
          "Our designers craft your monthly batch of feed posts, carousels, and promotional visuals matched to your website brand.",
      },
      {
        num: "03",
        shortTitle: "Review & Approve",
        mobileTitle: "Approve",
        title: "One-Click Monthly Approval",
        description:
          "You review the full calendar and designs in advance and request any edits before a single post is scheduled.",
      },
      {
        num: "04",
        shortTitle: "Publish & Refine",
        mobileTitle: "Publish",
        title: "Scheduled Posting & Insights",
        description:
          "We publish consistently on schedule and use real engagement data to sharpen next month's content mix.",
      },
    ],
    sampleWorkHeading: "Feeds and carousels we designed",
    sampleWorkSubtitle:
      "Eight grids and carousel series from our portfolio. Click one to see it full size.",
    sampleWork: [
      {
        id: "social-b2b-carousel",
        kind: "image",
        title: "B2B Operations & Expansion Carousel",
        platform: "Instagram & LinkedIn Carousel",
        metricHighlight: "Multi-Slide Editorial Framework",
        caption:
          "Clean monochrome B2B announcement and operational breakdown carousel designed for LinkedIn and Instagram clarity.",
        src: "/portfolio/growth/social-media/b2b-growth-carousel.webp",
        width: 1080,
        height: 720,
        alt: "Clean monochrome B2B multi-slide Instagram and LinkedIn carousel mockup",
      },
      {
        id: "social-editorial-grid",
        kind: "image",
        title: "Minimal Editorial Content Grid",
        platform: "Instagram Feed System",
        metricHighlight: "Cohesive Feed Architecture",
        caption:
          "Warm neutral editorial feed system pairing tip cards, creator photography, and subtle typography for strong profile cohesion.",
        src: "/portfolio/growth/social-media/editorial-content-grid.webp",
        width: 1080,
        height: 720,
        alt: "Minimalist neutral Instagram feed grid showcasing content tips and editorial layout",
      },
      {
        id: "social-fitness-grid",
        kind: "image",
        title: "Wellness & Fitness Campaign Grid",
        platform: "Instagram Campaign",
        metricHighlight: "Bold High-Contrast Typography",
        caption:
          "High-energy fitness and nutrition social grid blending kinetic headlines, clean photography, and crisp calls to action.",
        src: "/portfolio/growth/social-media/fitness-wellness-grid.webp",
        width: 1080,
        height: 720,
        alt: "Fitness and wellness Instagram grid featuring bold green and dark campaign tiles",
      },
      {
        id: "social-automotive-grid",
        kind: "image",
        title: "Automotive Showroom Feed System",
        platform: "Instagram & Facebook",
        metricHighlight: "Product Merchandising Grid",
        caption:
          "Structured automotive showcase grid highlighting vehicle photography, model comparisons, and showroom offers.",
        src: "/portfolio/growth/social-media/automotive-launch-grid.webp",
        width: 1080,
        height: 720,
        alt: "Automotive brand social media feed grid showcasing vehicle offers and clean typography",
      },
      {
        id: "social-dark-gym",
        kind: "image",
        title: "Dark Athletic Brand Feed",
        platform: "Instagram Campaign",
        metricHighlight: "Dark-Mode Promo System",
        caption:
          "Dramatic dark-mode athletic campaign series combining sharp lighting, bold condensed headings, and membership offers.",
        src: "/portfolio/growth/social-media/dark-gym-campaign-grid.webp",
        width: 1080,
        height: 720,
        alt: "Dark athletic gym social media campaign grid with bold red and white typography",
      },
      {
        id: "social-botanical",
        kind: "image",
        title: "Botanical & Hospitality Social Grid",
        platform: "Instagram Feed System",
        metricHighlight: "Lifestyle & Product Storytelling",
        caption:
          "Fresh, airy botanical and hospitality social feed uniting product highlights, seasonal offers, and editorial lifestyle frames.",
        src: "/portfolio/growth/social-media/botanical-hospitality-grid.webp",
        width: 1080,
        height: 720,
        alt: "Botanical and hospitality social media feed grid with clean green and white layouts",
      },
      {
        id: "social-ecommerce-tips",
        kind: "image",
        title: "E-Commerce & Shopify Tips Carousels",
        platform: "Instagram & LinkedIn",
        metricHighlight: "Save-Worthy Educational Slides",
        caption:
          "Structured dark-blue educational carousel series covering store growth, conversion tools, and e-commerce playbooks.",
        src: "/portfolio/growth/social-media/ecommerce-tips-carousel.webp",
        width: 1080,
        height: 720,
        alt: "E-commerce and Shopify educational tips carousel grid in deep blue and white",
      },
      {
        id: "social-home-services",
        kind: "image",
        title: "Local Home Services Tips Carousel",
        platform: "Instagram & Facebook",
        metricHighlight: "Seasonal Service Education",
        caption:
          "Crisp visual tips carousel built for local service businesses to educate homeowners and drive seasonal inquiries.",
        src: "/portfolio/growth/social-media/home-services-tips-carousel.webp",
        width: 1080,
        height: 720,
        alt: "Home services seasonal tips Instagram carousel shown on phone and tile grid",
      },
    ],
    relatedCoreIntro:
      "Consistent social content builds familiarity every week, then sends warm prospects straight to a fast website and strong Google search profile.",
    relatedCoreServices: [
      {
        title: "Website Design & Development",
        reason:
          "Give social profile visitors a fast, cohesive website that matches the look and credibility of your posts and converts clicks into inquiries.",
        href: "/services/websites",
        cta: "Explore Websites",
      },
      {
        title: "Google & AI SEO",
        reason:
          "Pair active social brand presence with page-one Google rankings so customers find you whether they search or scroll.",
        href: "/services/seo",
        cta: "Explore SEO Services",
      },
    ],
    faqs: [
      {
        q: "Do we approve posts before they go live?",
        a: "Yes, always. You receive the full monthly calendar with finished graphics and captions ahead of time so nothing goes live without your sign-off.",
      },
      {
        q: "Which platforms do you design and manage for?",
        a: "We primarily support Instagram, LinkedIn, and Facebook, tailoring aspect ratios and tone for each platform rather than blasting identical graphics everywhere.",
      },
      {
        q: "Can you match our existing website or brand guidelines?",
        a: "Yes. We build directly from your existing brand kit and website typography, or establish a clean social design system if you don't have guidelines yet.",
      },
      {
        q: "Do you handle both design and scheduling?",
        a: "Yes. We can deliver design-only monthly content packs for your internal team, or handle full end-to-end captions, scheduling, and monthly reporting.",
      },
      {
        q: "How is pricing structured?",
        a: "It depends on monthly post volume, carousel count, and number of channels. You get the quote in writing before we start.",
      },
    ],
    ctaHeadline: "Ready for Social Channels That Match Your Craft?",
    ctaDescription:
      "Share your profiles and goals. We'll review your feed and reply within 24 hours with a tailored monthly content plan.",
  },
  {
    slug: "2d-animation",
    order: "03",
    icon: "animation",
    title: "2D Animation & Motion",
    shortTitle: "2D Animation",
    navDesc: "Explainer videos, product motion & logo reveals",
    cardTagline: "Explainers & Logo Motion",
    cardSummary:
      "Clean 2D explainer animations and crisp logo reveals that explain your product in seconds across websites, decks, and social channels.",
    cardHighlights: [
      "Custom 2D vector explainer videos",
      "Clean animated logo reveals & intros",
      "Web-optimized exports for fast playback",
    ],
    priceLabel: "Quoted per project",
    pageReady: true,
    heroEyebrow: "Growth Service · 2D Animation & Motion",
    heroHeadlineLine1: "Explain it in",
    heroHeadlineLine2: "under a minute.",
    whatItIsLead:
      "Custom 2D explainers and logo reveals that show how your product works, built to load fast on your site and play well on social.",
    whatItIsBody:
      "Whether you are launching a SaaS feature, walking clients through how your service works, or giving your brand mark a signature motion intro, we craft clean 2D animations exported specifically for fast web and social playback.",
    scopeSummaryPoints: [
      { label: "Formats", value: "2D Explainers & Logo Reveals" },
      { label: "Optimization", value: "Web-Ready Faststart MP4 Exports" },
      { label: "Review Stages", value: "Storyboard, Style Frame & Motion Cut" },
      { label: "Pricing", value: "Quoted per project" },
    ],
    included: [
      {
        num: "01",
        title: "Concept & Scene Storyboard",
        description:
          "Clear scene-by-scene breakdown mapping your key message, transitions, and pacing before animation begins so there are zero surprises.",
      },
      {
        num: "02",
        title: "Custom 2D Vector Illustration",
        description:
          "Original characters, UI scenes, icons, and geometric layouts drawn to match your exact website palette and brand identity.",
      },
      {
        num: "03",
        title: "2D Explainer & Product Animation",
        description:
          "Fluid vector motion turning abstract workflows, onboarding steps, or technical services into simple visual stories anyone understands quickly.",
      },
      {
        num: "04",
        title: "Animated Logo Reveals & Intros",
        description:
          "Tight 3-to-6 second geometric logo reveals built for website preloaders, YouTube intros, pitch decks, and social video end-cards.",
      },
      {
        num: "05",
        title: "Multi-Ratio & Web-Optimized Delivery",
        description:
          "Delivered in crisp 16:9 widescreen, 1:1 square, or 9:16 social cuts with lightweight faststart encoding so embeds never drag down website speed.",
      },
      {
        num: "06",
        title: "Clean Revision Rounds",
        description:
          "Structured feedback checkpoints at storyboard and motion-preview stages so timing, typography, and brand colors land spot-on.",
      },
    ],
    processIntro:
      "A structured four-stage motion production flow so you sign off on visuals before full animation renders.",
    processSteps: [
      {
        num: "01",
        shortTitle: "Brief & Script",
        mobileTitle: "Script",
        title: "Goal, Message & Storyboard",
        description:
          "We define the core message, runtime, and scene sequence so every second moves the viewer toward understanding your offer.",
      },
      {
        num: "02",
        shortTitle: "Style Frames",
        mobileTitle: "Frames",
        title: "Custom 2D Visual Direction",
        description:
          "You review key illustrated style frames matched to your brand colors and typography before animation starts.",
      },
      {
        num: "03",
        shortTitle: "Animation",
        mobileTitle: "Animate",
        title: "Smooth 2D Motion Production",
        description:
          "We animate scenes, transitions, and logo lockups with crisp easing and send a preview link for consolidated feedback.",
      },
      {
        num: "04",
        shortTitle: "Final Exports",
        mobileTitle: "Export",
        title: "Web & Social Ready Delivery",
        description:
          "Once approved, we deliver compressed web-faststart MP4s and high-resolution master files ready to publish anywhere.",
      },
    ],
    sampleWorkHeading: "Explainers and logo reveals",
    sampleWorkSubtitle:
      "Six clips from our portfolio. Press play on any of them.",
    sampleWork: [
      {
        id: "anim-eco-energy",
        kind: "video",
        title: "Sustainable Energy & Utilities Explainer",
        platform: "2D Vector Explainer",
        caption:
          "Clean geometric vector explainer illustrating renewable energy, heating, lighting, and smart-building infrastructure.",
        src: "/portfolio/growth/2d-animation/eco-energy-explainer.mp4",
        poster: "/portfolio/growth/2d-animation/eco-energy-explainer-poster.webp",
        width: 960,
        height: 540,
        alt: "2D vector animation frame showing eco leaf connecting heating, light, and water utilities",
      },
      {
        id: "anim-studio-character",
        kind: "video",
        title: "Creative Studio Character Motion",
        platform: "2D Character Animation",
        caption:
          "Vibrant editorial character animation depicting a live studio shoot with energetic pose transitions and framing.",
        src: "/portfolio/growth/2d-animation/studio-character-animation.mp4",
        poster:
          "/portfolio/growth/2d-animation/studio-character-animation-poster.webp",
        width: 960,
        height: 720,
        alt: "2D character animation frame showing studio photographer and vibrant editorial lighting",
      },
      {
        id: "anim-team-workflow",
        kind: "video",
        title: "SaaS & Remote Team Workflow Explainer",
        platform: "2D Product Explainer",
        caption:
          "Clean modern workplace animation illustrating team messaging, analytics dashboards, and daily software collaboration.",
        src: "/portfolio/growth/2d-animation/team-workflow-explainer.mp4",
        poster:
          "/portfolio/growth/2d-animation/team-workflow-explainer-poster.webp",
        width: 800,
        height: 600,
        alt: "2D SaaS explainer animation frame showing modern office desk and analytics dashboard",
      },
      {
        id: "anim-friendly-logo",
        kind: "video",
        title: "Friendly: Geometric Logo Reveal",
        platform: "Logo Animation",
        caption:
          "Minimalist geometric logo animation morphing playful icon strokes cleanly into the final wordmark lockup.",
        src: "/portfolio/growth/2d-animation/friendly-logo-reveal.mp4",
        poster:
          "/portfolio/growth/2d-animation/friendly-logo-reveal-poster.webp",
        width: 960,
        height: 720,
        alt: "Friendly brand geometric logo animation preview frame",
      },
      {
        id: "anim-status-chance",
        kind: "video",
        title: "Status Chance: Kinetic Mark Reveal",
        platform: "Logo Animation",
        caption:
          "High-contrast yellow and black geometric S-mark animation with rhythmic line choreography and bold typography.",
        src: "/portfolio/growth/2d-animation/geometric-mark-reveal.mp4",
        poster:
          "/portfolio/growth/2d-animation/geometric-mark-reveal-poster.webp",
        width: 800,
        height: 600,
        alt: "Status Chance geometric yellow and black logo animation preview frame",
      },
      {
        id: "anim-esports-emblem",
        kind: "video",
        title: "Know Your Place: Emblem Reveal",
        platform: "Logo Animation",
        caption:
          "Dynamic dark emblem animation assembling shield geometry, typography, and accent ribbons for broadcast intros.",
        src: "/portfolio/growth/2d-animation/esports-emblem-reveal.mp4",
        poster:
          "/portfolio/growth/2d-animation/esports-emblem-reveal-poster.webp",
        width: 800,
        height: 600,
        alt: "Know Your Place dark emblem logo animation preview frame",
      },
    ],
    relatedCoreIntro:
      "2D motion has the biggest impact when embedded cleanly into your website landing pages or mobile app onboarding without hurting page speed.",
    relatedCoreServices: [
      {
        title: "Website Design & Development",
        reason:
          "Pair custom 2D explainers with fast, conversion-focused landing pages using click-to-play facades that preserve under-1s load times.",
        href: "/services/websites",
        cta: "Explore Websites",
      },
      {
        title: "Mobile App Design & Development",
        reason:
          "Use crisp 2D motion for app onboarding screens, feature walkthroughs, and App Store / Google Play preview reels.",
        href: "/services/mobile-apps",
        cta: "Explore Mobile Apps",
      },
    ],
    faqs: [
      {
        q: "How long does a 2D explainer or logo animation take?",
        a: "Logo animations typically finish in 3 to 5 business days. Custom 30-to-60 second 2D explainer animations usually take 2 to 3 weeks including storyboard and style-frame approvals.",
      },
      {
        q: "Will adding an animation slow down my website?",
        a: "Not when built properly. We export lightweight faststart MP4s with tiny WebP poster frames so your website keeps fast Core Web Vitals and only loads video data when needed.",
      },
      {
        q: "Can you animate our existing logo or illustrations?",
        a: "Yes. If you already have vector logo files (SVG, AI, EPS, or Figma), we can animate them directly while keeping every curve faithful to your brand.",
      },
      {
        q: "What file formats do we receive?",
        a: "You receive high-resolution master MP4s, web-compressed faststart MP4s, and optional square or vertical cuts for social platforms.",
      },
      {
        q: "How is pricing calculated?",
        a: "It depends on video length, illustration detail, and whether you need a logo reveal or a full explainer. You get the quote in writing first.",
      },
    ],
    ctaHeadline: "Ready to Explain Your Product in Seconds?",
    ctaDescription:
      "Tell us what you want to animate and where it will live. We'll reply within 24 hours with a clear timeline and quote.",
  },
  {
    slug: "brand-identity",
    order: "04",
    icon: "brand-identity",
    title: "Brand Identity",
    shortTitle: "Brand Identity",
    navDesc: "Visual systems, logo marks, packaging & brand guidelines",
    cardTagline: "Visual Identity & Guidelines",
    cardSummary:
      "Distinctive visual identity systems, typography, color rules, and brand guidelines so your website, apps, and marketing look unmistakably yours.",
    cardHighlights: [
      "Primary logos, marks & lockup variants",
      "Color palette, typography & brand book",
      "Stationery, packaging & digital templates",
    ],
    priceLabel: "Quoted per project",
    pageReady: true,
    heroEyebrow: "Growth Service · Brand Identity",
    heroHeadlineLine1: "One identity,",
    heroHeadlineLine2: "used everywhere.",
    whatItIsLead:
      "Logo, color, type and guidelines that keep your website, app, packaging and social looking like the same company.",
    whatItIsBody:
      "A strong brand is far more than a lone icon file. We build practical, scalable identity systems: primary marks, color rules, typography hierarchies, real-world mockups, and clear brand guidelines your entire team can apply effortlessly.",
    scopeSummaryPoints: [
      { label: "Core Kit", value: "Logo Suite, Palette, Type & Brand Book" },
      { label: "Deliverables", value: "SVG, Print-Ready PDF & Social Avatars" },
      { label: "Applications", value: "Digital UI, Stationery & Packaging" },
      { label: "Pricing", value: "Quoted per project" },
    ],
    included: [
      {
        num: "01",
        title: "Brand Discovery & Visual Direction",
        description:
          "We align on your market positioning, target buyers, and visual territory so your identity stands apart instead of blending into industry clichés.",
      },
      {
        num: "02",
        title: "Primary Logo & Lockup System",
        description:
          "Clean geometric primary wordmarks, standalone icons/monograms, horizontal and stacked lockups, plus light, dark, and single-color variants.",
      },
      {
        num: "03",
        title: "Color Palette & Typography Hierarchy",
        description:
          "Accessible web-and-print color tokens (HEX, RGB, CMYK) paired with clear display and body font pairings built for crisp readability.",
      },
      {
        num: "04",
        title: "Practical Brand Guidelines Book",
        description:
          "A straightforward usage guide covering clear space, minimum sizes, color ratios, and do/don't rules so future designers and marketers stay consistent.",
      },
      {
        num: "05",
        title: "Collateral, Packaging & Social Assets",
        description:
          "Ready-to-use business cards, letterheads, packaging directions, favicons, and crisp square/circle social avatars sized for LinkedIn and Instagram.",
      },
      {
        num: "06",
        title: "100% Ownership & Production Files",
        description:
          "Organized delivery folder containing editable vector masters (SVG/PDF/Figma) and high-resolution PNG exports with full commercial rights.",
      },
    ],
    processIntro:
      "A focused four-stage identity process turning your business positioning into a practical, ready-to-use brand kit.",
    processSteps: [
      {
        num: "01",
        shortTitle: "Discovery",
        mobileTitle: "Brief",
        title: "Positioning & Visual Direction",
        description:
          "We clarify your audience, competitors, and brand personality to lock in a focused creative direction before sketching.",
      },
      {
        num: "02",
        shortTitle: "Concepts",
        mobileTitle: "Concepts",
        title: "Distinctive Identity Concepts",
        description:
          "We present focused logo and visual system directions shown on real-world applications (web, cards, packaging) rather than bare white artboards.",
      },
      {
        num: "03",
        shortTitle: "Refinement",
        mobileTitle: "Refine",
        title: "Optical Polish & System Build",
        description:
          "We refine geometry, color contrast, and typography pairings across desktop, mobile favicon, dark mode, and print sizes.",
      },
      {
        num: "04",
        shortTitle: "Brand Kit",
        mobileTitle: "Handover",
        title: "Guidelines & Master Files",
        description:
          "You receive your complete brand book, editable vectors, social avatars, and production-ready exports with 100% ownership.",
      },
    ],
    sampleWorkHeading: "Identity systems we designed",
    sampleWorkSubtitle:
      "Brand books, packaging and print. Pieces marked studio concept are our own designs, not client projects.",
    sampleWork: [
      {
        id: "brand-ninth-terrace-packaging",
        kind: "image",
        title: "Ninth Terrace: tea packaging",
        platform: "Packaging",
        metricHighlight: "Studio concept",
        caption:
          "The higher the tea is grown, the higher the hillside climbs up the tin.",
        src: "/portfolio/growth/brand-identity/studio/ninth-terrace-packaging.webp",
        width: 1920,
        height: 1440,
        alt: "Three tea tins in green, plum and orange with layered hillside artwork, standing on stepped green terraces",
        studioConcept: true,
      },
      {
        id: "brand-ninth-terrace-identity",
        kind: "image",
        title: "Ninth Terrace: brand kit",
        platform: "Brand identity",
        metricHighlight: "Studio concept",
        caption:
          "A leaf drawn as a terraced hill, with the colors, type and altitude chart built from the same steps.",
        src: "/portfolio/growth/brand-identity/studio/ninth-terrace-identity.webp",
        width: 1920,
        height: 1440,
        alt: "Ninth Terrace brand sheet with leaf mark, wordmark, altitude chart, type sample and color steps",
        studioConcept: true,
      },
      {
        id: "brand-hotel-persiana-identity",
        kind: "image",
        title: "Hotel Persiana: brand kit",
        platform: "Brand identity",
        metricHighlight: "Studio concept",
        caption:
          "The logo is a window shutter with the sun behind it. The slats open and close through the day.",
        src: "/portfolio/growth/brand-identity/studio/hotel-persiana-identity.webp",
        width: 1920,
        height: 1440,
        alt: "Hotel Persiana brand sheet with a striped letter P, a yellow sun, green shutters and color bands",
        studioConcept: true,
      },
      {
        id: "brand-hotel-persiana-collateral",
        kind: "image",
        title: "Hotel Persiana: in the room",
        platform: "Print and stationery",
        metricHighlight: "Studio concept",
        caption:
          "Poster, key cards, door signs and matchboxes, all made from the same shutter.",
        src: "/portfolio/growth/brand-identity/studio/hotel-persiana-collateral.webp",
        width: 1920,
        height: 1440,
        alt: "Hotel poster, key cards, door signs and matchboxes on pink plaster in striped shutter light",
        studioConcept: true,
      },
      {
        id: "brand-weatherhouse-packaging",
        kind: "image",
        title: "Weatherhouse: perfume packaging",
        platform: "Packaging",
        metricHighlight: "Studio concept",
        caption:
          "Three perfumes named for the weather. The needle on each box points to that day's air pressure.",
        src: "/portfolio/growth/brand-identity/studio/weatherhouse-packaging.webp",
        width: 1920,
        height: 1440,
        alt: "Three perfume boxes and bottles named Fog, Downpour and Heatwave on pale steps",
        studioConcept: true,
      },
      {
        id: "brand-weatherhouse-identity",
        kind: "image",
        title: "Weatherhouse: brand kit",
        platform: "Brand identity",
        metricHighlight: "Studio concept",
        caption:
          "A barometer for a logo. It moves with the perfume, so the mark is never the same twice.",
        src: "/portfolio/growth/brand-identity/studio/weatherhouse-identity.webp",
        width: 1920,
        height: 1440,
        alt: "Weatherhouse brand sheet with three sky panels, barometer marks, wordmark and gradient colors",
        studioConcept: true,
      },
      {
        id: "brand-pure-lite",
        kind: "image",
        title: "Pure Lite: Dark Beverage Brand System",
        platform: "Visual Identity & Art Direction",
        metricHighlight: "Typography, Packaging & Social Kit",
        caption:
          "Bold dark-mode beverage identity system spanning typography rules, packaging direction, and cohesive digital templates.",
        src: "/portfolio/web-design/pure-lite-branding.webp",
        width: 1280,
        height: 1122,
        alt: "Pure Lite dark-mode beverage brand identity showcase with packaging and typography",
      },
      {
        id: "brand-coinac",
        kind: "image",
        title: "Coinac: Brand Guidelines & Collateral",
        platform: "Brand Book & Identity",
        metricHighlight: "Dark-Mode Tech Identity",
        caption:
          "Sharp black-and-lime identity system featuring geometric mark construction, brand guidelines book, stationery, signage, and merchandise.",
        src: "/portfolio/growth/brand-identity/coinac-brand-guidelines.webp",
        width: 1280,
        height: 960,
        alt: "Coinac brand guidelines showcase with black and lime logo construction, cards, and lanyard",
      },
      {
        id: "brand-gillain",
        kind: "image",
        title: "Gillain & Kollia: Editorial Stationery Suite",
        platform: "Print & Corporate Identity",
        metricHighlight: "Minimal Forest-Green Print System",
        caption:
          "Refined forest-green and stone stationery identity covering embossed folders, letterhead, envelopes, business cards, and mobile presence.",
        src: "/portfolio/growth/brand-identity/gillain-kollia-stationery.webp",
        width: 1280,
        height: 967,
        alt: "Gillain & Kollia forest-green corporate stationery suite with folders, envelopes, and cards",
      },
      {
        id: "brand-exhibition",
        kind: "image",
        title: "Exhibition & Editorial Poster Identity",
        platform: "Editorial Visual System",
        metricHighlight: "Print & Digital Campaign System",
        caption:
          "Warm archival exhibition identity blending structured Swiss grids, serif-sans typography pairings, color swatches, and promotional posters.",
        src: "/portfolio/growth/brand-identity/exhibition-editorial-system.webp",
        width: 1280,
        height: 960,
        alt: "Editorial exhibition brand identity system featuring poster grids, color palette, and typography",
      },
      {
        id: "brand-polka",
        kind: "image",
        title: "Polka Chocolate Co.: Packaging Identity",
        platform: "Packaging & Retail Brand",
        metricHighlight: "Shelf-Ready Color & Typography",
        caption:
          "Playful yet structured retail packaging system combining bold geometric color blocking, clean flavor hierarchy, and crisp batch typography.",
        src: "/portfolio/growth/brand-identity/polka-chocolate-packaging.webp",
        width: 800,
        height: 600,
        alt: "Polka Chocolate Co. packaging design with bold coral, orange, and deep green typography",
      },
      {
        id: "brand-monogram-print",
        kind: "image",
        title: "Geometric Monogram & Print Detail",
        platform: "Logo Mark & Stationery",
        metricHighlight: "High-Contrast Geometric Mark",
        caption:
          "Precision interlocking geometric emblem paired with clean sans-serif wordmark applied across tactile textured print collateral.",
        src: "/portfolio/growth/brand-identity/monogram-print-collateral.webp",
        width: 1200,
        height: 900,
        alt: "Geometric interlocking logo mark printed cleanly on textured white stationery stock",
      },
    ],
    relatedCoreIntro:
      "Once your visual identity is locked, our same senior team translates your brand book straight into a high-speed website and mobile app.",
    relatedCoreServices: [
      {
        title: "Website Design & Development",
        reason:
          "Bring your new brand guidelines straight into a fast custom website, Shopify store, or WordPress build with zero handoff loss.",
        href: "/services/websites",
        cta: "Explore Websites",
      },
      {
        title: "Mobile App Design & Development",
        reason:
          "Extend your brand typography, icons, and color tokens into a clean iOS & Android UI kit and clickable phone prototype.",
        href: "/services/mobile-apps",
        cta: "Explore Mobile Apps",
      },
    ],
    faqs: [
      {
        q: "Is Brand Identity just a logo, or a full visual system?",
        a: "We build complete, usable brand systems, including your primary logo and icon variants, color palette, font pairings, usage guidelines, and core digital/print templates.",
      },
      {
        q: "Can you refresh our existing logo instead of starting from scratch?",
        a: "Yes. If your business already has brand recognition, we can modernize geometry, fix visibility/contrast issues, and build a clean brand book around it.",
      },
      {
        q: "Can you build our website right after finalizing our Brand Identity?",
        a: "Yes, that's our smoothest workflow. Because Website Design & Development are our Core Services, the exact same team moves seamlessly from brand book to live website.",
      },
      {
        q: "Will we receive editable vector source files?",
        a: "Yes, 100%. You receive clean SVG, PDF/EPS, Figma files, favicons, and high-resolution social avatars with full commercial ownership.",
      },
      {
        q: "How long does a Brand Identity project take?",
        a: "Most full brand identity systems take 2 to 3 weeks from discovery through final guidelines and file handover. You get a written quote before we begin.",
      },
    ],
    ctaHeadline: "Ready for an Identity Your Customers Remember?",
    ctaDescription:
      "Tell us where your brand is today and what you're launching next. We'll reply within 24 hours with a tailored Brand Identity scope.",
  },
];

export function getGrowthServiceHref(service: GrowthServiceConfig): string {
  return service.pageReady ? `/services/${service.slug}` : "/contact";
}

export function getGrowthServiceBySlug(
  slug: string
): GrowthServiceConfig | undefined {
  return GROWTH_SERVICES.find((s) => s.slug === slug && s.pageReady);
}

export function getEnabledGrowthServices(): GrowthServiceConfig[] {
  return GROWTH_SERVICES.filter((s) => s.pageReady);
}

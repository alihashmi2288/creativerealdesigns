import type { RegionalPriceKey } from "@/src/config/regionalPricing";

export interface CoreDeliverable {
  num: string;
  title: string;
  description: string;
}

export interface CoreStep {
  num: string;
  shortTitle: string;
  title: string;
  description: string;
}

export interface CoreTrackOption {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  timeline: string;
  priceKey?: RegionalPriceKey;
  priceSuffix?: string;
  bestFor: string;
  points: string[];
  proposalPackage: string;
  ctaLabel: string;
  emphasis?: "light" | "forest";
}

export interface CoreTracksSection {
  heading: string;
  intro: string;
  tracks: [CoreTrackOption, CoreTrackOption];
  flexibilityLabel: string;
  flexibilityNote: string;
}

export interface CoreWorkItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  liveUrl?: string;
  caseHref?: string;
  metricBadge?: string;
  aspect?: "landscape" | "portrait";
}

export interface CoreFaqItem {
  q: string;
  a: string;
}

export interface CoreServiceConfig {
  slug: string;
  title: string;
  shortTitle: string;
  breadcrumbLabel: string;
  metaTitle: string;
  metaDescription: string;
  headlineLine1: string;
  headlineLine2: string;
  lead: string;
  body: string;
  heroProofPoints: string[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  ctaRiskReversal: string;
  priceKey: RegionalPriceKey;
  priceSuffix?: string;
  timeline: string;
  deliverableSummary: string;
  ownershipSummary: string;
  proposalPackage: string;
  packagesHref: string;
  tracksSection: CoreTracksSection;
  whatYouGetHeading: string;
  whatYouGetIntro: string;
  deliverables: CoreDeliverable[];
  processHeading: string;
  processIntro: string;
  steps: CoreStep[];
  workHeading: string;
  workIntro: string;
  workItems: CoreWorkItem[];
  companionPrompt: string;
  companionTitle: string;
  companionReason: string;
  companionHref: string;
  companionCta: string;
  faqs: CoreFaqItem[];
  ctaHeadline: string;
  ctaDescription: string;
}

export const CORE_SERVICES_PAGES: CoreServiceConfig[] = [
  {
    slug: "websites",
    title: "Website Design & Development",
    shortTitle: "Websites",
    breadcrumbLabel: "Websites",
    metaTitle: "Website Design & Development (Custom, WordPress, Shopify, Wix)",
    metaDescription:
      "Custom website design and fast development on Next.js, WordPress, Shopify, or Wix. Clickable Figma preview before code, under-1s speed, and 100% ownership.",
    headlineLine1: "Websites Designed to Earn",
    headlineLine2: "Trust and Built to Load Fast.",
    lead: "Slow, dated sites quietly cost you calls every week. Most buyers decide in five seconds on their phone whether to message you or hit back.",
    body: "We handle both the visual design and the finished build under one roof. You tap through a clickable Figma preview first, then our developers build it cleanly on Custom Code, WordPress, Shopify, or Wix.",
    heroProofPoints: [
      "12 live websites shipped",
      "Under-0.8s mobile speed target",
      "Written quote in 24 hours",
    ],
    primaryCtaLabel: "Get My Website Quote",
    secondaryCtaLabel: "See Live Websites",
    ctaRiskReversal:
      "Free 15-minute call. Written quote in 24 hours. Zero obligation.",
    priceKey: "service-web-development",
    priceSuffix: "+",
    timeline: "1 to 5 weeks",
    deliverableSummary: "Clickable Figma preview + live site handover",
    ownershipSummary: "100% ownership of code, domain & logins",
    proposalPackage: "Growth Engine ($1,200)",
    packagesHref: "/packages",
    tracksSection: {
      heading: "Two Clean Ways to Build Your Website",
      intro:
        "Every project starts with custom brand design. Choose the platform that matches how your team actually plans to run the site after launch.",
      tracks: [
        {
          id: "websites-custom",
          badge: "Maximum Speed · Zero Builder Fees",
          title: "Custom Hand-Coded Websites",
          subtitle:
            "Built in Next.js and React when mobile speed, sharp brand polish, or custom interactive tools matter most.",
          timeline: "2 to 5 weeks",
          priceKey: "service-web-development",
          priceSuffix: "+",
          bestFor:
            "Growing service brands, B2B teams, SaaS products, and high-converting landing funnels",
          points: [
            "Opens in under a second on real mobile connections",
            "Original layout designed in Figma before writing code",
            "Zero bloated plugins and zero monthly page-builder fees",
            "Simple private editor when your team wants to swap text or photos",
          ],
          proposalPackage: "Growth Engine ($1,200)",
          ctaLabel: "Plan a Custom Website",
          emphasis: "forest",
        },
        {
          id: "websites-cms",
          badge: "Easy Self-Editing · Fast Storefronts",
          title: "WordPress, Shopify & Wix",
          subtitle:
            "Custom-designed around your brand inside a familiar dashboard your staff can update in minutes.",
          timeline: "1 to 4 weeks",
          priceKey: "service-cms-website-design",
          priceSuffix: "+",
          bestFor:
            "Online stores, local businesses, clinics, salons, and content-heavy teams",
          points: [
            "Shopify stores tuned for fast mobile browsing and smooth checkout",
            "Lightweight WordPress or Wix Studio builds without template bloat",
            "Clean Google-ready page structure and tested lead forms on day one",
            "Short handover videos showing your team how to edit every section",
          ],
          proposalPackage: "WordPress Website Design ($300+)",
          ctaLabel: "Plan WordPress, Shopify or Wix",
          emphasis: "light",
        },
      ],
      flexibilityLabel: "Need design only or development only?",
      flexibilityNote:
        "Already have Figma screens ready? Send the link and our developers will build them cleanly. Only want Figma UI/UX layouts for your own engineers? We book design-only sprints too.",
    },
    whatYouGetHeading: "What Comes With Every Website",
    whatYouGetIntro:
      "One senior designer and one developer work directly with you from the first wireframe to launch day.",
    deliverables: [
      {
        num: "01",
        title: "Clickable Preview Before Any Code Starts",
        description:
          "You see your real homepage and key service pages in Figma for desktop and mobile before development begins. Changes take minutes at this stage.",
      },
      {
        num: "02",
        title: "Phone-First Reading & Tap Flow",
        description:
          "Most buyers check your website on a smartphone first. We size headings, forms, and call buttons for comfortable one-hand browsing.",
      },
      {
        num: "03",
        title: "Speed, Forms & Google Setup Included",
        description:
          "Compressed WebP images, clean HTML headings, sitemap connection, and end-to-end contact form checks ship before your domain switches over.",
      },
      {
        num: "04",
        title: "Full Ownership & Plain Handover",
        description:
          "Your domain, hosting, store logins, Figma design files, and source code sit in accounts you control. Zero lock-in or surprise monthly tolls.",
      },
    ],
    processHeading: "From First Call to Live Website",
    processIntro:
      "You review real screens and working links every week so launch day feels calm and predictable.",
    steps: [
      {
        num: "01",
        shortTitle: "Plan & Design",
        title: "Map Pages & Approve Figma Preview",
        description:
          "We recommend the cleanest platform, map what buyers need to see first, and lock in your visual design on desktop and mobile.",
      },
      {
        num: "02",
        shortTitle: "Weekly Builds",
        title: "Build With Live Staging Links",
        description:
          "You open working preview links on your own phone each week to test load speed, navigation, forms, and checkout steps.",
      },
      {
        num: "03",
        shortTitle: "Go Live",
        title: "Launch, Speed Check & Handover",
        description:
          "We connect your domain, run mobile speed and indexing checks, and send a short walkthrough video plus all logins and files.",
      },
    ],
    workHeading: "Live Websites We Designed & Built",
    workIntro:
      "Click any build to inspect closely, or visit the live domain directly.",
    workItems: [
      {
        id: "web-makeup-by-andee",
        title: "Makeup by Andee",
        tag: "Custom Website · Bridal & Beauty",
        summary:
          "Warm editorial design and custom build for an El Paso makeup artist with bilingual readiness and direct bridal booking flows.",
        image: "/portfolio/websites/makeup-by-andee/hero.webp",
        width: 1440,
        height: 900,
        alt: "Makeup by Andee custom bridal beauty website",
        liveUrl: "https://www.makeupbyandee.com/",
        caseHref: "/portfolio/makeup-by-andee",
      },
      {
        id: "web-block-a1",
        title: "Block A1",
        tag: "Custom Web · B2B SaaS",
        summary:
          "Sharp dark interface organizing B2B growth engineering workflows into a clear audit and discovery booking path.",
        image: "/portfolio/websites/block-a1/hero.webp",
        width: 1440,
        height: 900,
        alt: "Block A1 dark B2B SaaS website",
        liveUrl: "https://blocka1.com/",
        caseHref: "/portfolio/block-a1",
      },
      {
        id: "web-salwa",
        title: "Salwa Real Estate",
        tag: "WordPress · Property Portal",
        summary:
          "Fast Dubai property website with instant filtering across area, bedrooms, property type, and budget.",
        image: "/portfolio/websites/salwa-real-estate/hero.webp",
        width: 1440,
        height: 900,
        alt: "Salwa Real Estate WordPress property portal",
        liveUrl: "https://salwaproperties.com/",
        caseHref: "/portfolio/salwa-real-estate",
      },
      {
        id: "web-smartkoshk",
        title: "SmartKoshk",
        tag: "Shopify · Electronics Store",
        summary:
          "High-volume Shopify storefront organized for quick search across mobiles, audio, gaming, and home tech.",
        image: "/portfolio/websites/smartkoshk/hero.webp",
        width: 1440,
        height: 900,
        alt: "SmartKoshk live Shopify online store",
        liveUrl: "https://smartkoshk.com/",
        caseHref: "/portfolio/smartkoshk",
      },
    ],
    companionPrompt: "Want steady buyers finding your new website?",
    companionTitle: "SEO & AI Search (GEO)",
    companionReason:
      "Once your fast site goes live, our search team builds the Google rankings and AI answer visibility that bring in unpaid inquiries every month.",
    companionHref: "/services/seo",
    companionCta: "Explore SEO & AI Search",
    faqs: [
      {
        q: "Should I pick WordPress, Shopify, Wix, or a Custom Website?",
        a: "Pick Shopify if you sell physical products online. Pick WordPress or Wix if your team edits pages or blogs often and likes a familiar editor. Pick a Custom Website if you want the fastest mobile speed, custom interactive tools, and zero monthly builder fees.",
      },
      {
        q: "Can I hire you for Figma website design only, or coding from my own designs?",
        a: "Yes to both. Most clients hire us for design and development together so nothing gets lost between handoffs, but we also take standalone Figma design sprints and build-only projects.",
      },
      {
        q: "How long does a typical website take from start to launch?",
        a: "Clean WordPress and Wix business sites usually launch in 1 to 2 weeks. Custom websites and Shopify stores typically take 2 to 5 weeks depending on page count and custom features.",
      },
      {
        q: "Will I own my website, domain, and design files?",
        a: "Yes, 100 percent. Everything is set up inside accounts you control, and you get full Figma files, code repositories, and admin logins at launch.",
      },
    ],
    ctaHeadline: "Ready for a Website That Wins Calls?",
    ctaDescription:
      "Send your current website link or tell us what you want to launch. We reply within 24 hours with a clear platform recommendation and written quote.",
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Design & Development",
    shortTitle: "Mobile Apps",
    breadcrumbLabel: "Mobile Apps",
    metaTitle: "Mobile App Design & Development (iOS & Android)",
    metaDescription:
      "iPhone and Android app UI/UX prototypes and full cross-platform mobile development. Test a clickable prototype first, then launch to App Store and Google Play.",
    headlineLine1: "iPhone & Android Apps",
    headlineLine2: "Designed First, Built to Ship.",
    lead: "People delete confusing apps in under a minute. Skipping design straight into code is also the fastest way to burn a startup budget.",
    body: "We pair mobile UI/UX design with cross-platform iOS and Android engineering. Test a clickable prototype on your own phone first, then let our engineers build one clean codebase and launch it to the Apple App Store and Google Play.",
    heroProofPoints: [
      "Clickable phone prototype before coding",
      "One codebase for iPhone & Android",
      "100% source code & store ownership",
    ],
    primaryCtaLabel: "Plan My Mobile App",
    secondaryCtaLabel: "See App Screens",
    ctaRiskReversal:
      "Free 15-minute scope call. Written MVP roadmap & quote in 24 hours.",
    priceKey: "service-mobile-app-design",
    priceSuffix: "+",
    timeline: "2 to 8 weeks",
    deliverableSummary: "Phone prototype, iOS & Android app + store launch",
    ownershipSummary: "100% code repo, database & store ownership",
    proposalPackage: "MVP Mobile App Build ($2,000)",
    packagesHref: "/packages",
    tracksSection: {
      heading: "Start With a Prototype, or Build End-to-End",
      intro:
        "You never have to commit a full engineering budget on day one. Pick the stage that matches where your app idea sits right now.",
      tracks: [
        {
          id: "apps-prototype",
          badge: "Stage 01 · Validate First",
          title: "App UI/UX & Clickable Prototype",
          subtitle:
            "See and tap through every screen on a real phone before paying for development.",
          timeline: "2 to 3 weeks",
          priceKey: "service-mobile-app-design",
          priceSuffix: "+",
          bestFor:
            "Founders validating an idea with early users, pitching investors, or handing clean specs to engineers",
          points: [
            "Core user flows covering onboarding, main actions, and empty states",
            "Clean iOS and Android UI sized for comfortable one-thumb use",
            "Clickable Figma prototype testable directly on your smartphone",
            "Organized component kit ready for any mobile developer",
          ],
          proposalPackage: "App UI/UX Design Sprint ($700)",
          ctaLabel: "Book a Prototype Sprint",
          emphasis: "light",
        },
        {
          id: "apps-build",
          badge: "Stage 02 · Ship to Stores",
          title: "Full iOS & Android Development",
          subtitle:
            "Complete cross-platform app build with accounts, APIs, weekly phone tests, and store release.",
          timeline: "5 to 8 weeks",
          priceKey: "service-mobile-app-development",
          priceSuffix: "+",
          bestFor:
            "Startups and businesses ready to launch a real v1 app on Apple App Store and Google Play",
          points: [
            "Single React Native or Flutter codebase for both iPhone and Android",
            "User logins, database, push notifications, payments, and admin tools",
            "Weekly TestFlight (iOS) and APK (Android) builds sent to your phone",
            "Full App Store and Google Play submission under your own accounts",
          ],
          proposalPackage: "MVP Mobile App Build ($2,000)",
          ctaLabel: "Plan Full App Build",
          emphasis: "forest",
        },
      ],
      flexibilityLabel: "Already have Figma screens or starting from rough notes?",
      flexibilityNote:
        "Bring rough notes and we start with Stage 01. Everything designed in the prototype sprint carries straight into Stage 02 with zero rework. Already have finished Figma screens? We jump straight into Stage 02 engineering.",
    },
    whatYouGetHeading: "What Makes Our Mobile Builds Practical",
    whatYouGetIntro:
      "Focused scope, real device testing every week, and zero bloated features that delay launch.",
    deliverables: [
      {
        num: "01",
        title: "Lean V1 Scope That Ships on Time",
        description:
          "We trim nice-to-have clutter out of version one so you get a clean, reliable app into real users' hands faster and protect your upfront budget.",
      },
      {
        num: "02",
        title: "One Codebase, Both App Stores",
        description:
          "Building cross-platform in React Native or Flutter gives you smooth native feel on iPhone and Android without paying twice for two separate codebases.",
      },
      {
        num: "03",
        title: "Weekly Builds on Your Own Phone",
        description:
          "Instead of waiting two months for a surprise reveal, you install real test builds on your own phone every week and give direct feedback.",
      },
      {
        num: "04",
        title: "Store Approval & Complete Handover",
        description:
          "We guide your Apple Developer and Google Play Console setup, handle store review fixes, and hand over 100 percent of your repository and backend.",
      },
    ],
    processHeading: "How Your Mobile App Gets Built",
    processIntro:
      "Clear weekly checkpoints from rough idea to live download in both app stores.",
    steps: [
      {
        num: "01",
        shortTitle: "Prototype",
        title: "Map Screens & Tap Through Prototype",
        description:
          "We lock in your core features, design every screen for iOS and Android, and share a clickable phone prototype for sign-off.",
      },
      {
        num: "02",
        shortTitle: "Build Sprints",
        title: "Weekly iOS & Android Test Builds",
        description:
          "Our mobile engineers build screens and backend features in weekly sprints and push real TestFlight and APK updates straight to your phone.",
      },
      {
        num: "03",
        shortTitle: "Store Launch",
        title: "Device QA & Store Release",
        description:
          "We test across real screen sizes, submit your builds to Apple App Store and Google Play, and hand over all code and server access.",
      },
    ],
    workHeading: "Mobile App Screens & Builds",
    workIntro:
      "Curated screens from mobile applications designed and built in our studio. Click any screen to inspect full detail.",
    workItems: [
      {
        id: "app-ludo-lobby",
        title: "Ludo Safari: Lobby & Mode Flow",
        tag: "Multiplayer Mobile UI",
        summary:
          "Clear game mode selection, player avatars, and high-contrast controls laid out for quick thumb taps.",
        image: "/portfolio/apps/ludo-safari/screen-01.webp",
        width: 720,
        height: 1280,
        alt: "Ludo Safari mobile app lobby interface",
        aspect: "portrait",
      },
      {
        id: "app-ludo-match",
        title: "Ludo Safari: Live Match Room",
        tag: "Real-Time Gameplay UI",
        summary:
          "Readable board state, turn cues, and quick in-match controls kept clear on compact smartphone screens.",
        image: "/portfolio/apps/ludo-safari/screen-05.webp",
        width: 720,
        height: 1280,
        alt: "Ludo Safari mobile live game room screen",
        aspect: "portrait",
      },
      {
        id: "app-testmaster-quiz",
        title: "Test Master: Guided Quiz Flow",
        tag: "Android · Education App",
        summary:
          "Focused student exam interface keeping questions, timer, and answer choices uncluttered during timed practice.",
        image: "/portfolio/apps/test-master/screen-01.webp",
        width: 720,
        height: 1280,
        alt: "Test Master Android quiz app question screen",
        aspect: "portrait",
      },
      {
        id: "app-testmaster-score",
        title: "Test Master: Score Breakdown",
        tag: "Android · Progress Review",
        summary:
          "Clear instant score cards and answer explanations helping students spot weak topics right after finishing a test.",
        image: "/portfolio/apps/test-master/screen-03.webp",
        width: 720,
        height: 1280,
        alt: "Test Master Android score breakdown screen",
        aspect: "portrait",
      },
    ],
    companionPrompt: "Need a matching launch website or web admin portal?",
    companionTitle: "Website Design & Development",
    companionReason:
      "Give App Store visitors a fast marketing website, landing page, or web dashboard that matches your mobile app look for look.",
    companionHref: "/services/websites",
    companionCta: "Explore Websites",
    faqs: [
      {
        q: "Can I start with just the clickable prototype before paying for full development?",
        a: "Yes, and many founders do. A 2-to-3 week prototype sprint lets you test the real flow on your phone with users or pitch investors before funding full engineering.",
      },
      {
        q: "Will my app work on both iPhone and Android?",
        a: "Yes. We build with React Native or Flutter so one clean codebase powers both your Apple iOS and Google Android apps.",
      },
      {
        q: "Do you handle Apple App Store and Google Play submission?",
        a: "Yes. We help you set up your own developer accounts, prepare store listings and screenshots, and resolve any store review feedback through approval.",
      },
      {
        q: "Do I own 100 percent of the app source code and backend?",
        a: "Yes. You own the complete Git repository, Figma design system, backend database, and store listings with zero agency lock-in.",
      },
    ],
    ctaHeadline: "Ready to See Your App on a Real Phone?",
    ctaDescription:
      "Share your rough notes or Figma link. We will send back a clear v1 screen plan, realistic timeline, and written quote within 24 hours.",
  },
  {
    slug: "seo",
    title: "SEO & AI Search (GEO)",
    shortTitle: "SEO & AI Search",
    breadcrumbLabel: "SEO & AI Search (GEO)",
    metaTitle: "SEO & AI Search Optimization (GEO) for Google, ChatGPT & Copilot",
    metaDescription:
      "Rank on Google Search and local maps while earning citations in ChatGPT, Perplexity, Microsoft Copilot, and Google AI Overviews. Verified results and month-to-month terms.",
    headlineLine1: "Show Up Where Buyers",
    headlineLine2: "Search: Google & AI Answers.",
    lead: "Paid ads stop the minute you pause your card. Today, buyers search Google, check local maps, and ask ChatGPT, Perplexity, or Copilot who to hire.",
    body: "We combine proven technical and local Google SEO with AI Search Optimization (GEO). One fast, clearly structured website earns page-one Google clicks and gets cited directly inside AI answers, backed by live numbers inside your own Search Console.",
    heroProofPoints: [
      "3.6K AI citations earned (Exode20)",
      "11.7K Google clicks scaled 4x (Baba Even)",
      "Month-to-month terms, zero lock-in",
    ],
    primaryCtaLabel: "Get My Free Search & AI Audit",
    secondaryCtaLabel: "See Verified Results",
    ctaRiskReversal:
      "Free 15-minute review of your site's Google & AI search gaps. No 12-month contracts.",
    priceKey: "service-seo-services",
    priceSuffix: "/mo",
    timeline: "Monthly compounding growth",
    deliverableSummary: "Google SEO + AI Search (GEO) + live reporting",
    ownershipSummary: "Your own Search Console, Bing & GA4 accounts",
    proposalPackage: "Growth SEO Retainer ($750/mo)",
    packagesHref: "/packages",
    tracksSection: {
      heading: "Two Search Channels, One Clean Foundation",
      intro:
        "Google Search still drives the majority of buyer clicks, while AI answer engines are rapidly becoming the new shortlist. Our monthly work builds both together.",
      tracks: [
        {
          id: "seo-google",
          badge: "Channel 01 · Google & Local Maps",
          title: "Google Search & Local SEO",
          subtitle:
            "Fix the technical blockers holding your pages back and rank for the exact service searches buyers type when ready to call.",
          timeline: "Early lift in 3 to 6 weeks",
          priceKey: "service-seo-services",
          priceSuffix: "/mo",
          bestFor:
            "Local businesses, e-commerce catalogs, B2B agencies, and new websites launching clean",
          points: [
            "Technical crawl, sitemap, mobile speed, and redirect cleanup",
            "Dedicated service and location pages built around real buyer queries",
            "Google Business Profile optimization and local map authority signals",
            "Direct tracking inside your own Google Search Console and GA4",
          ],
          proposalPackage: "Local SEO Foundation ($350/mo)",
          ctaLabel: "Grow Google Rankings",
          emphasis: "light",
        },
        {
          id: "seo-geo",
          badge: "Channel 02 · AI Search (GEO)",
          title: "AI Search & Citation Optimization (GEO)",
          subtitle:
            "Structure your pages and brand proof so ChatGPT, Perplexity, Microsoft Copilot, and Google AI Overviews cite and recommend you.",
          timeline: "Built into every monthly sprint",
          priceKey: "pkg-seo-growth",
          priceSuffix: "/mo",
          bestFor:
            "Brands wanting visibility inside ChatGPT, Perplexity, Copilot, and Google AI Overviews",
          points: [
            "Clear, answer-first copy and concrete proof blocks AI engines can extract cleanly",
            "Google and Bing index alignment (critical for ChatGPT, Copilot, and AI Overviews)",
            "Server-rendered HTML, clean schema, and proper search-bot access (no hidden JS text)",
            "Consistent brand facts across your site, profiles, and Bing Webmaster AI reports",
          ],
          proposalPackage: "Growth SEO Retainer ($750/mo)",
          ctaLabel: "Plan Google + AI Search (GEO)",
          emphasis: "forest",
        },
      ],
      flexibilityLabel: "How AI SEO (GEO) stays honest and penalty-safe",
      flexibilityNote:
        "We never create separate spammy pages written only for robots or stuff keywords into your copy. Strong Google rankings, fast server-rendered pages, and plain, factual human answers win both Google Search and AI citations together.",
    },
    whatYouGetHeading: "What Happens Every Month",
    whatYouGetIntro:
      "Practical work you can verify directly inside your own Google Search Console and Bing Webmaster Tools.",
    deliverables: [
      {
        num: "01",
        title: "Technical & Crawler Health Cleanup",
        description:
          "We fix indexing blocks, slow mobile pages, messy internal links, and robots settings so Google, Bing, and AI search crawlers read every key page cleanly.",
      },
      {
        num: "02",
        title: "Buyer-Intent Service & Local Pages",
        description:
          "We write and refine pages around the exact questions and service terms buyers search right before booking a call or asking for a quote.",
      },
      {
        num: "03",
        title: "AI-Extractable Proof & GEO Structure",
        description:
          "Direct answer openings, crisp comparison tables, real numbers, and clear brand entity facts make your pages easy for Google AI Overviews, Copilot, ChatGPT, and Perplexity to cite.",
      },
      {
        num: "04",
        title: "Plain-English Monthly Progress Reports",
        description:
          "No 40-page vanity PDFs. Every month you see real clicks, impressions, local map calls, and AI citation movement straight from your own analytics.",
      },
    ],
    processHeading: "How Our SEO & GEO Work Runs",
    processIntro:
      "Clear monthly priorities with zero mystery tasks or long lock-in contracts.",
    steps: [
      {
        num: "01",
        shortTitle: "Audit",
        title: "Audit Google, Bing & AI Gaps",
        description:
          "We inspect your site speed, indexing health, competitor rankings, and where your brand currently appears (or goes missing) in Google and AI answers.",
      },
      {
        num: "02",
        shortTitle: "Fix & Structure",
        title: "Repair Tech & Upgrade Key Pages",
        description:
          "We clear technical issues, sharpen headings and internal links, and publish plain, verifiable service and answer pages built for buyers and AI retrieval.",
      },
      {
        num: "03",
        shortTitle: "Compound",
        title: "Build Authority & Track Real Clicks",
        description:
          "We strengthen local and brand authority month by month and review Search Console, Bing AI citations, and lead trends with you clearly.",
      },
    ],
    workHeading: "Verified Google & AI Search Proof",
    workIntro:
      "Real screenshots from Google Search Console, Bing Webmaster AI Citations, Semrush, and Ahrefs. Click any chart to inspect full detail.",
    workItems: [
      {
        id: "seo-exode20",
        title: "Exode20",
        tag: "AI Search (GEO) · 3.7x Bing Lift",
        metricBadge: "3.6K AI Citations · 45% Top Share",
        summary:
          "Structured bilingual content earning 3.6K citations across Microsoft Copilot and partner AI answers while lifting Bing impressions 3.7x in eight weeks.",
        image: "/portfolio/seo/case-studies/exode20/ai-citations.webp",
        width: 1400,
        height: 760,
        alt: "Exode20 Bing Webmaster AI citations chart showing 3.6K citations",
        liveUrl: "https://exode20.com/",
      },
      {
        id: "seo-babaeven",
        title: "Baba Even",
        tag: "Google Search · 4x Click Growth",
        metricBadge: "11.7K Clicks · 681K Impressions",
        summary:
          "Scaled monthly Google clicks 4x to a 1,381/mo peak and secured page-one positions across core garden product searches.",
        image: "/portfolio/seo/case-studies/babaeven/gsc-performance.webp",
        width: 1400,
        height: 760,
        alt: "Baba Even Google Search Console chart showing 11.7K clicks and 681K impressions",
        liveUrl: "https://babaeven.co.il/",
      },
      {
        id: "seo-tesvotech",
        title: "TesvoTech",
        tag: "New Domain Launch SEO",
        metricBadge: "First Impression in 3 Days · 48 Pages",
        summary:
          "Clean technical launch architecture indexing 48 pages for high-intent B2B software buyer searches within the first six weeks live.",
        image: "/portfolio/seo/case-studies/tesvotech/gsc-indexing.webp",
        width: 1400,
        height: 760,
        alt: "TesvoTech Google Search Console chart showing 2.32K early impressions",
        liveUrl: "https://tesvotech.com/",
      },
      {
        id: "seo-veteran",
        title: "Veteran Garage Door",
        tag: "Local SEO · North Texas",
        metricBadge: "Authority 2 to 38 · 25.9K Visits/Mo",
        summary:
          "Local SEO authority campaign lifting Semrush Authority Score from 2 to 38 and ranking top 4 across Dallas, Garland, Frisco, and Plano.",
        image: "/portfolio/seo/case-studies/veteran-garage-door/after.webp",
        width: 1200,
        height: 675,
        alt: "Veteran Garage Door Semrush snapshot showing 25.9K monthly organic visits",
        liveUrl: "https://veterangaragedoor.com/",
      },
    ],
    companionPrompt: "Need a faster website so your search clicks turn into calls?",
    companionTitle: "Website Design & Development",
    companionReason:
      "Fast mobile loading, clean server-rendered HTML, and clear booking flows help pages rank higher and convert more of the traffic SEO brings in.",
    companionHref: "/services/websites",
    companionCta: "Explore Websites",
    faqs: [
      {
        q: "What is AI SEO (GEO), and do I need separate pages written for AI?",
        a: "GEO stands for Generative Engine Optimization: making your business easy for AI tools like ChatGPT, Perplexity, Microsoft Copilot, and Google AI Overviews to read, trust, and cite. You do not need separate AI-only pages. One fast, plain-English site with clear answers, verified proof, and clean Google plus Bing indexing wins both.",
      },
      {
        q: "How long does SEO take to show real movement?",
        a: "Technical fixes and clean indexing often show early impression lift within 3 to 6 weeks, as seen on our TesvoTech launch. Stronger page-one rankings, AI citations, and steady buyer inquiries compound over 3 to 6 months.",
      },
      {
        q: "Can you run SEO & GEO on my existing WordPress, Shopify, or Wix site?",
        a: "Yes. We work directly inside WordPress, Shopify, Wix, Webflow, and custom-coded websites without pushing a rebuild unless your current site is technically broken.",
      },
      {
        q: "How do I verify that the work is actually working?",
        a: "Everything runs inside your own Google Search Console, Google Analytics, and Bing Webmaster Tools accounts so you can inspect clicks, impressions, and AI citations anytime.",
      },
      {
        q: "Do you lock clients into 12-month SEO contracts?",
        a: "No. We work month to month with clear written deliverables so you stay because the progress makes sense for your business.",
      },
    ],
    ctaHeadline: "Want Buyers Finding You on Google & AI?",
    ctaDescription:
      "Send us your website URL and target market. We will review your current Google and AI search gaps and reply within 24 hours.",
  },
];

export function getCoreServiceBySlug(
  slug: string
): CoreServiceConfig | undefined {
  return CORE_SERVICES_PAGES.find((s) => s.slug === slug);
}

import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { TooltipProvider } from "@/components/ui/tooltip";
import Link from "next/link";
import { SOCIAL_URLS } from "@/lib/socials";
import { CurrencyProvider } from "@/src/context/CurrencyContext";
import { MotionProvider, ScrollProgressBar } from "@/components/MotionPrimitives";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#003c33",
  width: "device-width",
  initialScale: 1,
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Creative Realm Designs | Custom Websites, CMS (WordPress, Shopify, Wix) & Mobile Apps",
    template: "%s | Creative Realm Designs",
  },
  description: "We design and build custom high-speed websites, CMS sites (WordPress, Shopify, Wix, Webflow & more), mobile app UI/UX & iOS/Android apps, and Google SEO systems.",
  keywords: [
    "custom website design",
    "WordPress website design",
    "Shopify store design",
    "Wix Studio web design",
    "CMS website development",
    "mobile app UI UX design",
    "mobile app development",
    "high speed web development",
    "Google SEO agency",
    "Figma design studio"
  ],
  authors: [{ name: "Creative Realm Designs", url: baseUrl }],
  creator: "Creative Realm Designs",
  publisher: "Creative Realm Designs",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Creative Realm Designs | Custom Fast Websites & Google SEO",
    description: "We build custom, high-speed websites and Google SEO systems that turn visitors into booked client inquiries. Sub-second load times and 100% code ownership.",
    url: baseUrl,
    siteName: "Creative Realm Designs",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/clean-design.png",
        width: 1200,
        height: 630,
        alt: "Creative Realm Designs - Custom High-Speed Websites and Google SEO Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativeRealm_",
    creator: "@creativeRealm_",
    title: "Creative Realm Designs | Custom Fast Websites & Google SEO",
    description: "We build custom, high-speed websites and Google SEO systems that turn visitors into booked client inquiries. Sub-second load times and 100% code ownership.",
    images: ["/clean-design.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const agencySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "DigitalAgency"],
      "@id": `${baseUrl}/#agency`,
      "name": "Creative Realm Designs",
      "url": baseUrl,
      "logo": `${baseUrl}/brand/creative-realm-logo.svg`,
      "image": `${baseUrl}/clean-design.png`,
      "description": "We design and build custom high-speed websites, CMS platforms (WordPress, Shopify, Wix, Webflow & more), iOS & Android mobile apps, and Google SEO systems.",
      "email": "hello@creativerealmdesigns.com",
      "sameAs": SOCIAL_URLS,
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "hello@creativerealmdesigns.com",
        "availableLanguage": ["English"]
      },
      "priceRange": "$300 - $4,000+",
      "currenciesAccepted": "USD, PKR, AED, CAD, GBP, EUR, SAR, AUD, INR",
      "paymentAccepted": "Bank Transfer, Credit Card",
      "areaServed": [
        { "@type": "Country", "name": "United Kingdom" },
        { "@type": "Country", "name": "United States" },
        { "@type": "Country", "name": "Canada" },
        { "@type": "Country", "name": "Australia" }
      ],
      "knowsAbout": [
        "Custom Website Design",
        "WordPress Website Design & Development",
        "Shopify E-Commerce Store Design",
        "Wix & Wix Studio Website Design",
        "Webflow, Squarespace & Headless CMS",
        "Mobile App UI/UX Design",
        "iOS & Android Mobile App Development",
        "High-Speed Web Development",
        "Google Search Engine Optimization",
        "Figma UI/UX Design Systems",
        "AI Chatbot Integration",
        "AI Agent Development",
        "Business Workflow Automation"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Website, CMS & Mobile App Packages",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "CMS Launch (WordPress, Wix, Squarespace, Webflow)",
              "description": "Custom 5-page branded CMS website with easy self-editing, mobile speed optimization, and on-page Google SEO."
            },
            "price": "300",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Shopify & Growth CMS Storefront",
              "description": "Custom Shopify store or multi-page WordPress / Webflow build with conversion-focused checkout and technical SEO."
            },
            "price": "1200",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Starter Custom Website Package",
              "description": "Custom 5-page hand-coded website designed to load under 800ms on mobile and convert visitors into qualified inquiries."
            },
            "price": "300",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Growth Engine Custom Website Package",
              "description": "Flagship 10-page custom website build with regional Google search optimization and interactive lead capture."
            },
            "price": "1200",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mobile App UI/UX Design Sprint",
              "description": "Complete iOS and Android UI/UX design in Figma with interactive clickable phone prototype and developer-ready design system."
            },
            "price": "700",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "MVP Mobile App Build (iOS & Android)",
              "description": "End-to-end iOS and Android mobile app design, React Native / Flutter engineering, backend APIs, and App Store & Google Play launch."
            },
            "price": "2000",
            "priceCurrency": "USD"
          }
        ]
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Complete Studio Context" />
        <link rel="alternate" type="text/markdown" href="/pricing.md" title="Pricing Specification" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} font-sans bg-white text-[#212121] min-h-screen flex flex-col relative antialiased selection:bg-[#17171c] selection:text-white`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:px-6 focus:py-3 focus:bg-[#17171c] focus:text-white focus:font-medium focus:rounded-full">
          Skip to main content
        </a>

        {/* Global Announcement Bar: 36px Cohere Black (#000000) */}
        <aside className="announcement-bar px-3 sm:px-4 text-center z-50 text-[11px] sm:text-xs text-white bg-[#000000] border-b border-[#17171c]" aria-label="Announcement">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
            <span className="sm:hidden">Web, CMS &amp; Mobile App slots open.</span>
            <span className="hidden sm:inline">Now accepting select custom web, CMS (WordPress, Shopify, Wix) &amp; mobile app projects.</span>
            <Link href="/contact" className="underline underline-offset-2 hover:text-[#ff7759] transition-colors font-medium shrink-0">
              <span className="sm:hidden">Book a free call &rarr;</span>
              <span className="hidden sm:inline">Book a free call &rarr;</span>
            </Link>
          </p>
        </aside>

        <MotionProvider>
          <ScrollProgressBar />
          <CustomCursor />
          <CurrencyProvider>
            <TooltipProvider>
              <Navbar />
              <main id="main-content" className="flex-grow pt-20">
                {children}
              </main>
              <Footer />
            </TooltipProvider>
          </CurrencyProvider>
        </MotionProvider>
      </body>
    </html>
  );
}

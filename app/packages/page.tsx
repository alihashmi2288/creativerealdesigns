import type { Metadata } from "next";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Gauge,
  Lock,
} from "lucide-react";
import {
  getAllOfferPackages,
  parseBasePrice,
  addOnServices,
  packagesFaqs,
  type PackageCategoryId,
} from "@/lib/packages";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ProposalDialog from "@/components/ProposalDialog";
import PackagesShowcase from "@/components/PackagesShowcase";
import PreFooterCta from "@/components/PreFooterCta";
import { HeroEntrance } from "@/components/MotionPrimitives";
import { RegionalPrice, LocalizedPriceText } from "@/components/RegionalPrice";
import { ADDON_NAME_TO_PRICE_KEY } from "@/src/config/regionalPricing";

export const metadata: Metadata = {
  title: "Web, CMS, Mobile App & Google SEO Packages",
  description:
    "Starting estimate packages for custom websites, WordPress, Shopify & Wix builds, iOS & Android mobile apps, and Google SEO & organic growth retainers.",
  alternates: {
    canonical: "/packages",
  },
  openGraph: {
    title: "Web, CMS, Mobile App & Google SEO Packages | Creative Realm Designs",
    description:
      "Starting estimate packages for custom websites, WordPress, Shopify & Wix builds, iOS & Android mobile apps, and Google SEO & organic growth retainers.",
    url: "/packages",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web, CMS, Mobile App & Google SEO Packages | Creative Realm Designs",
    description:
      "Starting estimate packages for custom websites, WordPress, Shopify & Wix builds, iOS & Android mobile apps, and Google SEO & organic growth retainers.",
  },
};

function resolveInitialCategory(param?: string): PackageCategoryId {
  if (
    param === "cms" ||
    param === "mobile" ||
    param === "seo" ||
    param === "custom-web"
  ) {
    return param;
  }
  return "custom-web";
}

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = resolveInitialCategory(params?.category);

  const allOffers = getAllOfferPackages();

  const offerCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Creative Realm Designs Packages",
    description:
      "Custom website design, CMS websites (WordPress, Shopify, Wix & more), mobile app UI/UX design, mobile app development, and Google SEO packages.",
    itemListElement: allOffers.map((pkg, idx) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: pkg.name,
        description: pkg.description,
      },
      price: parseBasePrice(pkg.price),
      priceCurrency: "USD",
      position: idx + 1,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: packagesFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([offerCatalogSchema, faqSchema]),
        }}
      />

      <div className="bg-white">
        <div className="py-20 px-4 sm:px-12 md:px-24">
          <div className="max-w-7xl mx-auto">
            <header className="mb-14 text-center">
              <HeroEntrance delay={0} y={10}>
                <span className="mono-label text-[#ff7759] mb-3 block">
                  Guideline Ranges · Not Fixed Prices
                </span>
              </HeroEntrance>
              <HeroEntrance delay={0.05} y={14}>
                <h1 className="product-display text-[2.25rem] sm:text-6xl md:text-[4.5rem] text-[#212121] mb-6">
                  Web, CMS, Apps &amp; SEO <br className="hidden sm:inline" />
                  <span className="text-[#ff7759]">Growth Packages</span>
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={0.1} y={12}>
                <p className="text-[#616161] max-w-2xl mx-auto text-base sm:text-lg font-sans mb-6 leading-relaxed">
                  Published figures are guidelines only, not fixed prices,
                  displayed in your local currency across Custom Websites,
                  WordPress, Shopify &amp; Wix, Mobile Apps, and Google SEO
                  &amp; Growth. Final scope and quote are tailored around your
                  business goals.
                </p>
              </HeroEntrance>

              <p className="font-mono text-xs uppercase tracking-[0.02em] text-[#616161]">
                Currently onboarding select web, CMS, mobile app, and SEO
                projects for this quarter
              </p>
            </header>

            {/* Interactive Tabbed Packages + Synced Side-by-Side Comparison Table */}
            <section
              aria-label="Investment tiers and feature comparison"
              className="mb-20"
            >
              <PackagesShowcase
                initialCategory={initialCategory}
                showComparison={true}
                compactDeliverables={false}
              />
            </section>

            {/* Triple Contractual Guarantee Strip — Soft Stone (#eeece7) 22px Band */}
            <section
              className="mb-20 p-6 sm:p-12 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd]"
              aria-labelledby="guarantees-heading"
            >
              <div className="text-center mb-10">
                <span className="mono-label text-[#ff7759] mb-1.5 block">
                  Guaranteed Standards
                </span>
                <h2
                  id="guarantees-heading"
                  className="card-heading text-2xl sm:text-4xl text-[#212121]"
                >
                  Our Triple Contractual Standards
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="flex items-start gap-4">
                  <div
                    className="size-12 rounded-[8px] bg-white border border-[#d9d9dd] flex items-center justify-center text-[#003c33] flex-shrink-0"
                    aria-hidden="true"
                  >
                    <Gauge size={22} />
                  </div>
                  <div>
                    <h3 className="text-[#212121] font-medium font-sans text-base mb-1.5">
                      Performance-First Engineering
                    </h3>
                    <p className="text-[#616161] text-sm font-sans leading-relaxed">
                      Load times under 0.8s on custom builds, lean optimized themes on
                      WordPress, Shopify &amp; Wix, and smooth 60fps interactions
                      on every iOS and Android app.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="size-12 rounded-[8px] bg-white border border-[#d9d9dd] flex items-center justify-center text-[#003c33] flex-shrink-0"
                    aria-hidden="true"
                  >
                    <Lock size={22} />
                  </div>
                  <div>
                    <h3 className="text-[#212121] font-medium font-sans text-base mb-1.5">
                      100% Code, Account &amp; Design Ownership
                    </h3>
                    <p className="text-[#616161] text-sm font-sans leading-relaxed">
                      You hold complete legal ownership of your Figma files,
                      website or mobile source code, and full admin control of
                      your WordPress, Shopify, Wix, and app store accounts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="size-12 rounded-[8px] bg-white border border-[#d9d9dd] flex items-center justify-center text-[#003c33] flex-shrink-0"
                    aria-hidden="true"
                  >
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <h3 className="text-[#212121] font-medium font-sans text-base mb-1.5">
                      Guaranteed Turnaround &amp; Clear Milestones
                    </h3>
                    <p className="text-[#616161] text-sm font-sans leading-relaxed">
                      Firm delivery deadlines and transparent stage payments tied
                      to agreed milestones. You test and approve your website or
                      mobile app before final launch.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Add-on Services */}
            <section className="mb-20" aria-labelledby="addons-heading">
              <div className="text-center mb-12">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Modular Capabilities
                </span>
                <h2
                  id="addons-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#212121]"
                >
                  Strategic{" "}
                  <span className="whitespace-nowrap">Add-Ons</span>{" "}
                  &amp; Retainers
                </h2>
                <p className="text-[#616161] font-sans text-sm sm:text-base max-w-xl mx-auto mt-3">
                  Enhance your web, CMS, or mobile build with ongoing care, a
                  speed overhaul or platform migration, or targeted Google search
                  sprints.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {addOnServices.map((addon) => (
                  <div
                    key={addon.name}
                    className="p-6 sm:p-8 min-w-0 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] flex flex-col justify-between hover:border-[#17171c] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-baseline gap-1.5 lg:gap-4 mb-3">
                        <h3 className="feature-heading text-2xl text-[#212121]">
                          {addon.name}
                        </h3>
                        <div className="lg:text-right lg:shrink-0 tabular-nums">
                          <span className="text-xl sm:text-2xl font-normal font-display text-[#212121]">
                            {ADDON_NAME_TO_PRICE_KEY[addon.name] ? (
                              <RegionalPrice priceKey={ADDON_NAME_TO_PRICE_KEY[addon.name]} />
                            ) : (
                              addon.price
                            )}
                          </span>
                          <span className="text-xs text-[#616161] font-mono ml-1">
                            {addon.cadence}
                          </span>
                        </div>
                      </div>
                      <p className="text-[#616161] text-sm font-sans leading-relaxed mb-6">
                        {addon.description}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {addon.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#212121] font-sans"
                          >
                            <CheckCircle2
                              size={14}
                              className="text-[#003c33] flex-shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ProposalDialog defaultPackage={addon.name}>
                      <button
                        type="button"
                        className="btn-pill-outline bg-white justify-between w-full min-h-[44px] py-2.5 px-5 text-xs font-medium cursor-pointer"
                      >
                        <span>
                          Ask about this<span className="sr-only">: {addon.name}</span>
                        </span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </ProposalDialog>
                  </div>
                ))}
              </div>
            </section>

            {/* Pricing & Billing FAQs Accordion (Standardized + icon rotating to ×) */}
            <section
              className="max-w-4xl mx-auto"
              aria-labelledby="packages-faq-heading"
            >
              <div className="text-center mb-12">
                <span className="mono-label text-[#ff7759] mb-2 block">
                  Common Inquiries
                </span>
                <h2
                  id="packages-faq-heading"
                  className="section-heading text-3xl sm:text-5xl text-[#212121]"
                >
                  Pricing &amp; Billing FAQs
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-3.5">
                {packagesFaqs.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`item-${idx}`}
                    className="rounded-[8px] border border-[#d9d9dd] px-5 sm:px-6 py-1.5 bg-white data-[state=open]:border-[#17171c] transition-colors mb-0"
                  >
                    <AccordionTrigger className="text-[#212121] hover:text-[#003c33] font-medium font-sans text-base sm:text-lg text-left py-4 hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-[#616161] text-sm font-sans leading-relaxed border-t border-[#d9d9dd] pt-4 pb-4">
                      <LocalizedPriceText text={faq.answer} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </div>
        </div>

        {/* Unified Deep Green Pre-Footer CTA */}
        <PreFooterCta
          headingId="packages-cta-heading"
          eyebrow="Start Your Project"
          headlineStart="Ready to Scope Your "
          headlineAccent="Website or Mobile App?"
          description="Book a free strategy call with our lead designer and engineer. We will evaluate your business goals and deliver a clear, tailored proposal."
          secondaryHref="/services"
          secondaryLabel="View Service Details"
        />
      </div>
    </>
  );
}

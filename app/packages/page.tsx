import type { Metadata } from "next";
import Link from "next/link";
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
import { RegionalPrice, LocalizedPriceText } from "@/components/RegionalPrice";
import { ADDON_NAME_TO_PRICE_KEY } from "@/src/config/regionalPricing";

export const metadata: Metadata = {
  title: "Web, CMS & Mobile App Packages & Pricing",
  description:
    "Transparent baseline packages for custom websites and CMS websites (WordPress, Shopify, Wix from $500 to $3,000+), and mobile app design & development (from $700 to $4,000+). Flexible scopes & 100% ownership.",
  alternates: {
    canonical: "/packages",
  },
  openGraph: {
    title: "Web, CMS & Mobile App Packages & Pricing | Creative Realm Designs",
    description:
      "Transparent baseline packages for custom websites and CMS websites (WordPress, Shopify, Wix from $500 to $3,000+), and mobile app design & development (from $700 to $4,000+).",
    url: "/packages",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web, CMS & Mobile App Packages & Pricing | Creative Realm Designs",
    description:
      "Transparent baseline packages for custom websites and CMS websites (WordPress, Shopify, Wix from $500 to $3,000+), and mobile app design & development (from $700 to $4,000+).",
  },
};

function resolveInitialCategory(param?: string): PackageCategoryId {
  if (param === "cms" || param === "mobile" || param === "custom-web") {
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

      <div className="py-12 sm:py-20 md:py-24 px-4 sm:px-12 md:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16 sm:mb-20 text-center">
            <span className="mono-label text-xs text-[#003c33] mb-3 block">
              Transparent Pricing · Flexible Scopes
            </span>
            <h1 className="product-display text-[2.25rem] sm:text-6xl md:text-[4.5rem] text-[#17171c] mb-6">
              Web, CMS &amp; Mobile App <br className="hidden sm:inline" />
              <span className="text-[#003c33]">Growth Packages</span>
            </h1>
            <p className="text-[#616161] max-w-2xl mx-auto text-base sm:text-lg font-sans mb-6 leading-relaxed">
              Clear baseline packages automatically displayed in your local
              currency across Custom Websites, CMS Platforms (WordPress,
              Shopify, Wix &amp; more), and Mobile App Design &amp; Development.
              Our prices are flexible guidelines—we can discuss and tailor scope
              together to fit your exact goals.
            </p>

            <p className="mono-label text-xs text-[#75758a]">
              Currently onboarding select web, CMS, and mobile projects for this
              quarter
            </p>
          </header>

          {/* Interactive Tabbed Packages + Synced Side-by-Side Comparison Table */}
          <section
            aria-label="Investment tiers and feature comparison"
            className="mb-16 sm:mb-24"
          >
            <PackagesShowcase
              initialCategory={initialCategory}
              showComparison={true}
              compactDeliverables={false}
            />
          </section>

          {/* Triple Contractual Guarantee Strip */}
          <section
            className="mb-16 sm:mb-24 md:mb-32 p-6 sm:p-12 rounded-[22px] bg-[#eeece7] border border-[#d9d9dd]"
            aria-labelledby="guarantees-heading"
          >
            <div className="text-center mb-10">
              <span className="mono-label text-xs text-[#003c33] mb-1.5 block">
                Guaranteed Standards
              </span>
              <h2
                id="guarantees-heading"
                className="card-heading text-2xl sm:text-4xl text-[#17171c]"
              >
                Our Triple Contractual Standards
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div
                  className="size-12 rounded-[4px] bg-white border border-[#d9d9dd] flex items-center justify-center text-[#17171c] flex-shrink-0"
                  aria-hidden="true"
                >
                  <Gauge size={22} />
                </div>
                <div>
                  <h3 className="text-[#17171c] font-medium font-sans text-base mb-1.5">
                    Performance-First Engineering
                  </h3>
                  <p className="text-[#616161] text-sm font-sans leading-relaxed">
                    Sub-800ms speeds on custom builds, lean optimized themes on
                    WordPress, Shopify &amp; Wix, and smooth 60fps interactions
                    on every iOS and Android app.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="size-12 rounded-[4px] bg-white border border-[#d9d9dd] flex items-center justify-center text-[#17171c] flex-shrink-0"
                  aria-hidden="true"
                >
                  <Lock size={22} />
                </div>
                <div>
                  <h3 className="text-[#17171c] font-medium font-sans text-base mb-1.5">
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
                  className="size-12 rounded-[4px] bg-white border border-[#d9d9dd] flex items-center justify-center text-[#17171c] flex-shrink-0"
                  aria-hidden="true"
                >
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 className="text-[#17171c] font-medium font-sans text-base mb-1.5">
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
          <section className="mb-20 sm:mb-28" aria-labelledby="addons-heading">
            <div className="text-center mb-14">
              <span className="mono-label text-xs text-[#003c33] mb-2 block">
                Modular Capabilities
              </span>
              <h2
                id="addons-heading"
                className="section-heading text-3xl sm:text-5xl text-[#17171c]"
              >
                Strategic Add-Ons &amp; Retainers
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
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1.5 sm:gap-4 mb-3">
                      <h3 className="feature-heading text-2xl text-[#17171c]">
                        {addon.name}
                      </h3>
                      <div className="sm:text-right sm:shrink-0 tabular-nums">
                        <span className="text-xl sm:text-2xl font-normal font-display text-[#17171c]">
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
                      <span>Inquire About {addon.name}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </ProposalDialog>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing & Billing FAQs Accordion */}
          <section
            className="max-w-4xl mx-auto mb-20 sm:mb-28"
            aria-labelledby="packages-faq-heading"
          >
            <div className="text-center mb-14">
              <span className="mono-label text-xs text-[#003c33] mb-2 block">
                Common Inquiries
              </span>
              <h2
                id="packages-faq-heading"
                className="section-heading text-3xl sm:text-5xl text-[#17171c]"
              >
                Pricing &amp; Billing FAQs
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {packagesFaqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="rounded-[8px] border border-[#d9d9dd] px-6 py-2 bg-white data-[state=open]:border-[#17171c] transition-colors"
                >
                  <AccordionTrigger className="text-[#17171c] hover:text-[#003c33] font-normal font-sans text-base sm:text-lg text-left py-4 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#616161] text-sm font-sans leading-relaxed border-t border-[#f2f2f2] pt-4 pb-4">
                    <LocalizedPriceText text={faq.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* High-Contrast Flat Final Proposal CTA */}
          <section
            className="p-8 sm:p-16 rounded-[22px] text-center relative overflow-hidden bg-[#003c33] text-white cv-auto"
            aria-labelledby="packages-cta-heading"
          >
            <div className="max-w-3xl mx-auto relative z-10">
              <span className="mono-label text-xs text-[#edfce9] mb-3 block">
                Start Your Project
              </span>
              <h2
                id="packages-cta-heading"
                className="section-heading text-3xl sm:text-5xl text-white mb-6"
              >
                Ready to Scope Your Website or Mobile App?
              </h2>
              <p className="text-[#d9d9dd] text-base font-sans leading-relaxed mb-8 max-w-xl mx-auto">
                Book a 20-minute strategy call with our lead designer and
                engineer. We will evaluate your business goals and deliver a
                clear, tailored proposal.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5">
                <ProposalDialog>
                  <button
                    type="button"
                    className="btn-white-pill py-3.5 px-8 text-sm font-medium cursor-pointer"
                    aria-label="Book a 20-minute strategy call: Free consultation with Creative Realm"
                  >
                    Book a 20-Minute Strategy Call
                  </button>
                </ProposalDialog>
                <Link
                  href="/services"
                  className="text-white hover:text-[#edfce9] text-sm underline underline-offset-4 transition-colors font-normal inline-flex items-center gap-1 px-2 py-2"
                >
                  <span>View Service Details</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

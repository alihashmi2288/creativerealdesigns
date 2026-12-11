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

      <div className="py-12 sm:py-20 md:py-24 px-6 sm:px-12 md:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16 sm:mb-20 text-center">
            <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
              Transparent Pricing · Flexible Scopes
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal font-display text-[#17171c] tracking-tight mb-6">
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

            <p className="text-xs font-mono text-[#616161]">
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
            className="mb-16 sm:mb-24 md:mb-32 p-8 sm:p-12 rounded-[22px] bg-[#eeece7] border border-[#e5e7eb]"
            aria-labelledby="guarantees-heading"
          >
            <div className="text-center mb-8">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-1 block font-semibold">
                Guaranteed Standards
              </span>
              <h2
                id="guarantees-heading"
                className="text-2xl sm:text-3xl font-bold font-display text-[#17171c] tracking-tight"
              >
                Our Triple Contractual Standards
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div
                  className="size-12 rounded-[8px] bg-white border border-[#e5e7eb] flex items-center justify-center text-[#17171c] flex-shrink-0"
                  aria-hidden="true"
                >
                  <Gauge size={22} />
                </div>
                <div>
                  <h3 className="text-[#17171c] font-bold font-display text-sm tracking-tight mb-1">
                    Performance-First Engineering
                  </h3>
                  <p className="text-[#616161] text-xs sm:text-sm font-sans leading-relaxed">
                    Sub-800ms speeds on custom builds, lean optimized themes on
                    WordPress, Shopify &amp; Wix, and smooth 60fps interactions
                    on every iOS and Android app.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="size-12 rounded-[8px] bg-white border border-[#e5e7eb] flex items-center justify-center text-[#17171c] flex-shrink-0"
                  aria-hidden="true"
                >
                  <Lock size={22} />
                </div>
                <div>
                  <h3 className="text-[#17171c] font-bold font-display text-sm tracking-tight mb-1">
                    100% Code, Account &amp; Design Ownership
                  </h3>
                  <p className="text-[#616161] text-xs sm:text-sm font-sans leading-relaxed">
                    You hold complete legal ownership of your Figma files,
                    website or mobile source code, and full admin control of
                    your WordPress, Shopify, Wix, and app store accounts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="size-12 rounded-[8px] bg-white border border-[#e5e7eb] flex items-center justify-center text-[#17171c] flex-shrink-0"
                  aria-hidden="true"
                >
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 className="text-[#17171c] font-bold font-display text-sm tracking-tight mb-1">
                    Guaranteed Turnaround &amp; Clear Milestones
                  </h3>
                  <p className="text-[#616161] text-xs sm:text-sm font-sans leading-relaxed">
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
            <div className="text-center mb-16">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                Modular Capabilities
              </span>
              <h2
                id="addons-heading"
                className="text-3xl sm:text-5xl font-normal font-display text-[#17171c] tracking-tight"
              >
                Strategic Add-Ons &amp; Retainers
              </h2>
              <p className="text-[#616161] font-sans text-sm sm:text-base max-w-xl mx-auto mt-2">
                Enhance your web, CMS, or mobile build with ongoing care, a
                speed overhaul or platform migration, or targeted Google search
                sprints.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {addOnServices.map((addon) => (
                <div
                  key={addon.name}
                  className="p-8 rounded-[16px] bg-[#eeece7] border border-[#e5e7eb] flex flex-col justify-between hover:border-[#d9d9dd] transition-all"
                >
                  <div>
                    <div className="flex justify-between items-baseline gap-4 mb-3">
                      <h3 className="text-xl font-bold font-display text-[#17171c] tracking-tight">
                        {addon.name}
                      </h3>
                      <div className="text-right shrink-0 tabular-nums">
                        <span className="text-2xl font-bold font-display text-[#17171c]">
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
                    <p className="text-[#616161] text-xs sm:text-sm font-sans leading-relaxed mb-6">
                      {addon.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {addon.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#212121] font-sans"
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
                      className="inline-flex items-center justify-between w-full min-h-[44px] py-3 px-6 rounded-full bg-white border border-[#d9d9dd] hover:border-[#17171c] text-[#17171c] font-sans text-xs font-medium transition-all cursor-pointer"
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
            <div className="text-center mb-16">
              <span className="text-[#003c33] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold">
                Common Inquiries
              </span>
              <h2
                id="packages-faq-heading"
                className="text-3xl sm:text-5xl font-normal font-display text-[#17171c] tracking-tight"
              >
                Pricing &amp; Billing FAQs
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {packagesFaqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="rounded-[12px] border border-[#e5e7eb] px-6 py-2 bg-white data-[state=open]:border-[#17171c] transition-colors"
                >
                  <AccordionTrigger className="text-[#17171c] hover:text-[#003c33] font-bold font-display text-sm sm:text-base tracking-tight text-left py-4 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#616161] text-sm font-sans leading-relaxed border-t border-[#f0f0f0] pt-4 pb-4">
                    <LocalizedPriceText text={faq.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* High-Contrast Final Proposal CTA */}
          <section
            className="p-10 sm:p-16 rounded-[22px] text-center relative overflow-hidden bg-[#003c33] text-white shadow-xl cv-auto"
            aria-labelledby="packages-cta-heading"
          >
            <div className="max-w-3xl mx-auto relative z-10">
              <span className="text-[#edfce9] font-mono text-xs uppercase tracking-widest mb-3 block font-semibold">
                Start Your Project
              </span>
              <h2
                id="packages-cta-heading"
                className="text-3xl sm:text-5xl font-normal font-display text-white tracking-tight mb-6"
              >
                Ready to Scope Your Website or Mobile App?
              </h2>
              <p className="text-[#d9d9dd] text-sm sm:text-base font-sans leading-relaxed mb-8 max-w-xl mx-auto">
                Book a 20-minute strategy call with our lead designer and
                engineer. We will evaluate your business goals and deliver a
                clear, tailored proposal.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <ProposalDialog>
                  <button
                    type="button"
                    className="btn-white-pill py-3.5 px-8 text-xs font-medium cursor-pointer"
                    aria-label="Book a 20-minute strategy call: Free consultation with Creative Realm"
                  >
                    Book a 20-Minute Strategy Call
                  </button>
                </ProposalDialog>
                <ProposalDialog>
                  <button
                    type="button"
                    className="btn-secondary py-3.5 px-7 text-xs font-medium cursor-pointer border border-white/20 bg-transparent text-white hover:bg-white/10"
                    aria-label="Request a Project Proposal"
                  >
                    Request a Proposal
                  </button>
                </ProposalDialog>
                <Link
                  href="/services"
                  className="text-white hover:text-[#edfce9] text-xs sm:text-sm underline underline-offset-4 transition-colors font-medium ml-2 inline-flex items-center gap-1"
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

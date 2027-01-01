import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import AgentDemo from "@/components/ai/AgentDemo";
import ProductExplorer from "@/components/ai/ProductExplorer";
import ServiceTiles from "@/components/ai/ServiceTiles";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import InteractiveButton from "@/components/InteractiveButton";
import { HeroEntrance, MagneticWrap, ScrollReveal, SplitHeadlineReveal } from "@/components/MotionPrimitives";
import PreFooterCta from "@/components/PreFooterCta";
import ProposalDialog from "@/components/ProposalDialog";
import { AI_FAQS, AI_OWNED, AI_PAGE_HREF, AI_PRICE_STEPS, AI_PRODUCTS, AI_SERVICES, aiProductDemo } from "@/lib/ai-services";

const title = "AI Chatbots, AI Agents & 12 Business Software Products";
const description =
  "AI chatbots for your website and WhatsApp, AI agents, workflow automation, and 12 live products like CRM, ERP and HRM that you can try now and own.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: AI_PAGE_HREF },
  openGraph: { title: `${title} | Creative Realm Designs`, description, url: AI_PAGE_HREF, type: "website" },
  twitter: { card: "summary_large_image", title: `${title} | Creative Realm Designs`, description },
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";
const SECTION = "px-4 sm:px-10 md:px-20";
const FACTS = [
  { label: "Products to try", value: "12, all live with sample data" },
  { label: "First prototype", value: "5 working days" },
  { label: "Ownership", value: "Your code, data and cloud account" },
];

export default function AiServicesPage() {
  const provider = { "@type": "Organization", name: "Creative Realm Designs", url: baseUrl };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...AI_SERVICES.map((s) => ({
        "@type": "Service",
        "@id": `${baseUrl}${AI_PAGE_HREF}#${s.id}`,
        name: s.title,
        description: s.text,
        provider,
        areaServed: "Worldwide",
      })),
      {
        "@type": "ItemList",
        name: "Business software products",
        itemListElement: AI_PRODUCTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "SoftwareApplication", name: p.name, description: p.line, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: aiProductDemo(p.slug) },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: AI_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className={`pt-8 pb-14 sm:pt-12 sm:pb-20 ${SECTION}`} aria-labelledby="ai-hero-heading">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-[#616161] sm:mb-10">
            <Link href="/services" prefetch={false} className="transition-colors hover:text-[#17171c]">
              Services
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-[#17171c]">
              AI Services
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
            <div>
              <SplitHeadlineReveal
                as="h1"
                id="ai-hero-heading"
                className="product-display mb-6 !text-[clamp(2.4rem,4.3vw,3.9rem)] !leading-[1.05] text-[#17171c]"
                lines={[{ text: "AI that does the job" }, { text: "and asks you first.", className: "text-[#003c33]" }]}
              />
              <HeroEntrance delay={0.14} y={10}>
                <p className="mb-8 max-w-[46ch] text-base leading-relaxed text-[#616161] sm:text-lg">
                  We add chatbots and AI agents to your website, WhatsApp and daily tools. We also have 12 finished business
                  products you can try now and make your own.
                </p>
              </HeroEntrance>
              <HeroEntrance delay={0.22} y={12} className="flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
                <MagneticWrap className="w-full sm:w-auto">
                  <ProposalDialog defaultPackage="AI Services: not sure yet">
                    <InteractiveButton effect="roll" variant="primary" size="lg" fullWidth className="sm:w-auto">
                      Book a free call
                    </InteractiveButton>
                  </ProposalDialog>
                </MagneticWrap>
                <InteractiveButton href="#products" effect="sweep" variant="outline" size="lg" fullWidth className="sm:w-auto">
                  Try the 12 products
                </InteractiveButton>
              </HeroEntrance>
            </div>

            <HeroEntrance delay={0.18} y={14} className="min-w-0">
              <AgentDemo />
            </HeroEntrance>
          </div>

          <dl className="mt-14 grid grid-cols-1 border-t border-[#d9d9dd] sm:mt-20 sm:grid-cols-3">
            {FACTS.map((row) => (
              <div key={row.label} className="border-b border-[#d9d9dd] py-5 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
                <dt className="text-xs text-[#616161]">{row.label}</dt>
                <dd className="mt-1.5 font-display text-lg leading-snug text-[#17171c]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Products */}
      <section id="products" className={`scroll-mt-24 border-y border-[#d9d9dd] bg-[#eeece7] py-16 sm:py-24 ${SECTION}`} aria-labelledby="ai-products-heading">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-9 grid grid-cols-1 items-end gap-4 sm:mb-12 lg:grid-cols-12 lg:gap-10">
            <h2 id="ai-products-heading" className="section-display text-3xl text-[#17171c] sm:text-5xl lg:col-span-7">
              12 products you can open right now
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#55555e] sm:text-base lg:col-span-5 lg:ml-auto">
              Open a demo, pick a role and click around. Everything inside is sample data. When one is close to what you need, we
              put your brand on it and fit it to your work.
            </p>
          </ScrollReveal>
          <ProductExplorer />
        </div>
      </section>

      {/* Services */}
      <section id="ai-services" className={`scroll-mt-24 py-16 sm:py-24 ${SECTION}`} aria-labelledby="ai-services-heading">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-9 grid grid-cols-1 items-end gap-4 sm:mb-12 lg:grid-cols-12 lg:gap-10">
            <h2 id="ai-services-heading" className="section-display text-3xl text-[#17171c] sm:text-5xl lg:col-span-7">
              Or add AI to the tools you already use
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#616161] sm:text-base lg:col-span-5 lg:ml-auto">
              Every build is tested on your real cases, gets only the access it needs and keeps a record of each action.
            </p>
          </ScrollReveal>
          <ServiceTiles />
        </div>
      </section>

      {/* Steps and prices */}
      <section id="ai-pricing" className={`scroll-mt-24 pb-16 sm:pb-24 ${SECTION}`} aria-labelledby="ai-pricing-heading">
        <div className="mx-auto max-w-7xl rounded-[22px] bg-[#003c33] px-5 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
          <div className="mb-10 grid grid-cols-1 items-end gap-4 sm:mb-14 lg:grid-cols-12 lg:gap-10">
            <h2 id="ai-pricing-heading" className="section-heading !text-white lg:col-span-7">
              See it work before you pay for all of it
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#d9ebe6] sm:text-base lg:col-span-5 lg:ml-auto">
              Starting prices in US dollars. After a call you get the scope and a fixed price for the first step, in writing.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0">
            {AI_PRICE_STEPS.map((step) => (
              <li key={step.title} className="flex flex-col border-t border-[#2b6f63] pt-6 lg:border-l lg:border-t-0 lg:px-8 lg:pt-0 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
                <h3 className="text-base font-medium !text-white">{step.title}</h3>
                <p className="mt-3 font-display text-[2.75rem] leading-none tracking-[-0.03em] tabular-nums sm:text-[3.25rem]">{step.price}</p>
                <p className="mt-2 text-sm text-[#ffad9b]">{step.unit}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-[#d9ebe6]">{step.text}</p>
                <ul className="mt-5 grid gap-2 text-[15px] leading-snug">
                  {step.gets.map((g) => (
                    <li key={g} className="border-t border-[#195d52] pt-2">
                      {g}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-6 text-sm text-[#d9ebe6]">
                  <span className="block text-white">{step.when}</span>
                  {step.decide}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ownership */}
      <section className={`pb-16 sm:pb-24 cv-auto ${SECTION}`} aria-labelledby="ai-owned-heading">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="ai-owned-heading" className="section-heading mb-5 text-[#17171c]">
              At the end, it all belongs to you
            </h2>
            <p className="max-w-[44ch] text-sm leading-relaxed text-[#616161] sm:text-base">
              There is no fee per user, so the bill doesn&apos;t grow each time you hire. If you stop working with us, your system
              keeps running.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {AI_OWNED.map((item) => (
              <div key={item.title} className="border-t border-[#d9d9dd] pb-8 pt-5">
                <dt className="font-display text-xl leading-snug text-[#17171c]">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#616161] sm:text-[15px]">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className={`border-t border-[#d9d9dd] py-16 sm:py-24 cv-auto ${SECTION}`} aria-labelledby="ai-faq-heading">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 id="ai-faq-heading" className="section-heading text-[#17171c] lg:sticky lg:top-28 lg:col-span-4">
            Questions people ask first
          </h2>
          <div className="lg:col-span-8">
            <AnimatedFaqList items={AI_FAQS} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      <PreFooterCta
        headingId="ai-cta-heading"
        eyebrow="AI services"
        headlineStart="Which job would you "
        headlineAccent="hand over first?"
        description="Tell us about one job your team repeats every week. On a free call we look at it together and tell you whether AI is worth the cost."
        secondaryHref="/services"
        secondaryLabel="See all services"
        defaultPackage="AI Services: not sure yet"
      />
    </div>
  );
}

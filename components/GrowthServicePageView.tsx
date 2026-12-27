"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import ImageLightbox, { type LightboxItem } from "@/components/ImageLightbox";
import InteractiveButton from "@/components/InteractiveButton";
import ProposalDialog from "@/components/ProposalDialog";
import HeroVisual from "@/components/growth/HeroVisuals";
import ProcessTimeline from "@/components/growth/ProcessTimeline";
import Showcase from "@/components/growth/Showcases";
import { FOCUS_RING } from "@/components/growth/shared";
import {
  HeroEntrance,
  MagneticWrap,
  ScrollReveal,
  ScrollScaleBand,
  SplitHeadlineReveal,
} from "@/components/MotionPrimitives";
import {
  getEnabledGrowthServices,
  type GrowthServiceConfig,
} from "@/lib/growth-services";
import { playNavTap } from "@/lib/book-sounds";

const SECTION = "px-4 sm:px-10 md:px-20";

export default function GrowthServicePageView({
  service,
}: {
  service: GrowthServiceConfig;
}) {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const facts = service.scopeSummaryPoints.filter((row) => row.label !== "Pricing");
  const otherServices = getEnabledGrowthServices().filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section
        className={`pt-8 pb-14 sm:pt-12 sm:pb-20 ${SECTION}`}
        aria-labelledby="growth-hero-heading"
      >
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-[#616161] sm:mb-10"
          >
            <Link href="/services" prefetch={false} onClick={() => playNavTap()} className="transition-colors hover:text-[#17171c]">
              Services
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link href="/#growth-services" prefetch={false} onClick={() => playNavTap()} className="transition-colors hover:text-[#17171c]">
              Growth Services
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-[#17171c]">
              {service.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SplitHeadlineReveal
                as="h1"
                id="growth-hero-heading"
                className="product-display mb-6 !text-[clamp(2.4rem,4.3vw,3.9rem)] !leading-[1.05] text-[#17171c]"
                lines={[
                  { text: service.heroHeadlineLine1 },
                  { text: service.heroHeadlineLine2, className: "text-[#003c33]" },
                ]}
              />

              <HeroEntrance delay={0.14} y={10}>
                <p className="mb-8 max-w-[46ch] text-base leading-relaxed text-[#616161] sm:text-lg">
                  {service.whatItIsLead}
                </p>
              </HeroEntrance>

              <HeroEntrance
                delay={0.22}
                y={12}
                className="flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center"
              >
                <MagneticWrap className="w-full sm:w-auto">
                  <ProposalDialog defaultPackage={service.title}>
                    <InteractiveButton effect="roll" variant="primary" size="lg" fullWidth className="sm:w-auto">
                      Get a quote
                    </InteractiveButton>
                  </ProposalDialog>
                </MagneticWrap>
                <InteractiveButton href="#sample-work" effect="sweep" variant="outline" size="lg" fullWidth className="sm:w-auto">
                  See the work
                </InteractiveButton>
              </HeroEntrance>
            </div>

            <HeroEntrance delay={0.18} y={14} className="min-w-0">
              <HeroVisual service={service} onOpen={setLightboxItem} />
            </HeroEntrance>
          </div>

          <dl className="mt-14 grid grid-cols-1 border-t border-[#d9d9dd] sm:mt-20 sm:grid-cols-3">
            {facts.map((row) => (
              <div
                key={row.label}
                className="border-b border-[#d9d9dd] py-5 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
              >
                <dt className="text-xs text-[#616161]">{row.label}</dt>
                <dd className="mt-1.5 font-display text-lg leading-snug text-[#17171c]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Work first: proof before process */}
      {service.sampleWork.length > 0 && (
        <section
          id="sample-work"
          className={`scroll-mt-24 border-y border-[#d9d9dd] bg-[#eeece7] py-20 sm:py-24 cv-auto ${SECTION}`}
          aria-labelledby="sample-work-heading"
        >
          <div className="mx-auto max-w-7xl">
            <ScrollReveal className="mb-10 grid grid-cols-1 items-end gap-4 sm:mb-14 lg:grid-cols-12 lg:gap-10">
              <h2 id="sample-work-heading" className="section-display text-3xl sm:text-5xl text-[#17171c] lg:col-span-7">
                {service.sampleWorkHeading}
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#616161] sm:text-base lg:col-span-5 lg:ml-auto">
                {service.sampleWorkSubtitle}
              </p>
            </ScrollReveal>

            <Showcase service={service} onOpen={setLightboxItem} />

            {service.sampleWorkNote && (
              <p className="mt-8 max-w-2xl text-xs leading-relaxed text-[#616161] sm:text-[13px]">
                {service.sampleWorkNote}
              </p>
            )}
          </div>
        </section>
      )}

      {/* What you get */}
      {service.included.length > 0 && (
        <section id="what-is-included" className={`py-20 sm:py-28 cv-auto ${SECTION}`} aria-labelledby="included-heading">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <h2 id="included-heading" className="section-heading mb-5 text-[#17171c]">
                What you get
              </h2>
              <p className="max-w-[48ch] text-sm leading-relaxed text-[#616161] sm:text-base">
                {service.whatItIsBody}
              </p>
              <p className="mt-6 border-t border-[#d9d9dd] pt-5 text-sm leading-relaxed text-[#616161]">
                <span className="block font-medium text-[#17171c]">{service.priceLabel}</span>
                Tell us the scope and we reply with a written quote within 24 hours.
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {service.included.map((item) => (
                <li key={item.num} className="border-t border-[#d9d9dd] pb-10 pt-6">
                  <h3 className="font-display text-xl leading-snug text-[#17171c]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#616161] sm:text-[15px]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Process */}
      {service.processSteps.length > 0 && (
        <section id="how-it-works" className={`pb-20 sm:pb-24 ${SECTION}`} aria-labelledby="growth-process-heading">
          <div className="mx-auto max-w-7xl rounded-[22px] bg-[#003c33] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
            <div className="mb-12 grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-10">
              <h2 id="growth-process-heading" className="section-heading !text-white lg:col-span-6">
                How it works
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#d9ebe6] sm:text-base lg:col-span-6 lg:ml-auto">
                {service.processIntro}
              </p>
            </div>
            <ProcessTimeline steps={service.processSteps} />
          </div>
        </section>
      )}

      {/* Core services this pairs with */}
      <section className={`pb-20 sm:pb-24 cv-auto ${SECTION}`} aria-labelledby="related-core-heading">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-8 max-w-2xl">
            <h2 id="related-core-heading" className="section-heading mb-3 text-[#17171c]">
              Works best alongside
            </h2>
            <p className="text-sm leading-relaxed text-[#616161] sm:text-base">{service.relatedCoreIntro}</p>
          </ScrollReveal>

          <div className="border-t border-[#d9d9dd]">
            {service.relatedCoreServices.map((core) => (
              <Link
                key={core.title}
                href={core.href}
                prefetch={false}
                onClick={() => playNavTap()}
                className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-8 gap-y-2 border-b border-[#d9d9dd] py-7 transition-colors duration-200 hover:bg-[#faf9f7] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:px-4 ${FOCUS_RING}`}
              >
                <h3 className="font-display text-2xl text-[#17171c] sm:text-[1.75rem]">{core.title}</h3>
                <p className="order-3 col-span-2 text-sm leading-relaxed text-[#616161] md:order-2 md:col-span-1">
                  {core.reason}
                </p>
                <span className="order-2 flex size-11 items-center justify-center rounded-full border border-[#d9d9dd] text-[#17171c] transition-colors duration-200 group-hover:border-[#003c33] group-hover:bg-[#003c33] group-hover:text-white md:order-3">
                  <ArrowUpRight size={17} aria-hidden="true" />
                  <span className="sr-only">{core.cta}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faqs.length > 0 && (
        <section id="faq" className={`border-t border-[#d9d9dd] py-20 sm:py-24 cv-auto ${SECTION}`} aria-labelledby="growth-faq-heading">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <h2 id="growth-faq-heading" className="section-heading text-[#17171c] lg:sticky lg:top-28 lg:col-span-4">
              Questions people ask first
            </h2>
            <div className="lg:col-span-8">
              <AnimatedFaqList items={service.faqs} defaultOpenIndex={0} />
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA and the other growth services */}
      <section className={`pb-20 sm:pb-24 cv-auto ${SECTION}`} aria-labelledby="growth-cta-heading">
        <div className="mx-auto max-w-7xl">
          <ScrollScaleBand>
            <div className="rounded-[22px] bg-[#003c33] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
              <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h2 id="growth-cta-heading" className="section-display text-3xl sm:text-5xl mb-4 max-w-2xl !text-white">
                    {service.ctaHeadline}
                  </h2>
                  <p className="max-w-xl text-sm leading-relaxed text-[#d9ebe6] sm:text-base">
                    {service.ctaDescription}
                  </p>
                </div>
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <MagneticWrap>
                    <ProposalDialog defaultPackage={service.title}>
                      <InteractiveButton effect="roll" variant="light" size="lg">
                        Get a quote
                      </InteractiveButton>
                    </ProposalDialog>
                  </MagneticWrap>
                </div>
              </div>

              <nav aria-label="Other growth services" className="mt-12 grid grid-cols-1 border-t border-[#195d52] sm:grid-cols-3">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    prefetch={false}
                    onClick={() => playNavTap()}
                    className="group flex items-center justify-between gap-3 border-b border-[#195d52] py-4 text-sm text-[#e4f2ee] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] sm:border-b-0 sm:border-l sm:px-5 sm:pt-6 sm:first:border-l-0 sm:first:pl-0"
                  >
                    {other.title}
                    <ArrowRight size={14} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                ))}
              </nav>
            </div>
          </ScrollScaleBand>
        </div>
      </section>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}

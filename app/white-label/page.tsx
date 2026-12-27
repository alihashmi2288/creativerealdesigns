import type { Metadata } from "next";
import {
  ArrowDown,
  Building2,
  CheckCircle2,
  Lock,
  Layers,
  ShieldCheck,
} from "lucide-react";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import InteractiveButton from "@/components/InteractiveButton";
import {
  HeroEntrance,
  MagneticWrap,
  ScrollReveal,
  ScrollScaleBand,
  SplitHeadlineReveal,
} from "@/components/MotionPrimitives";
import {
  WhiteLabelEmailCopy,
  WhiteLabelProcessSteps,
  WhiteLabelReasonsList,
  WhiteLabelServicesMatrix,
  type WhiteLabelReason,
  type WhiteLabelServiceCategory,
  type WhiteLabelStep,
} from "@/components/WhiteLabelShowcase";

export const metadata: Metadata = {
  title: "White-Label Web Development for Marketing Agencies",
  description:
    "Partner with Creative Realm Designs for reliable, fully white-label WordPress, Shopify, CMS, LMS, and custom web development at wholesale agency rates.",
  alternates: {
    canonical: "/white-label",
  },
  openGraph: {
    title: "White-Label Web Development for Marketing Agencies",
    description:
      "Your clients. Your brand. Our development team. Expand your agency's web development capacity with wholesale pricing and NDA-protected delivery.",
    url: "/white-label",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "White-Label Web Development for Marketing Agencies",
    description:
      "Your clients. Your brand. Our development team. Expand your agency's web development capacity with wholesale pricing and NDA-protected delivery.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

const PARTNER_REASONS: WhiteLabelReason[] = [
  {
    num: "01",
    title: "Fully White-Label Development",
    description:
      "Your clients remain your clients. We work behind the scenes under your agency's brand, without promoting our own services to your customers or contacting them directly unless authorised.",
  },
  {
    num: "02",
    title: "Competitive Wholesale Pricing",
    description:
      "Access agency-exclusive development rates that leave room for your own margins. Take on more projects without the expense of recruiting and maintaining an in-house development department.",
  },
  {
    num: "03",
    title: "No In-House Hiring Required",
    description:
      "Avoid the recruitment process, fixed salaries and additional operational costs associated with expanding your development team. Access technical support when you need it.",
  },
  {
    num: "04",
    title: "Confidentiality and Client Protection",
    description:
      "We respect your agency's relationships and business information. NDAs and confidentiality agreements can be arranged to protect your projects, processes and client details.",
  },
  {
    num: "05",
    title: "Dedicated Project Coordination",
    description:
      "Work with a consistent point of contact for project requirements, progress updates, feedback and delivery. No unnecessary communication gaps or confusion.",
  },
  {
    num: "06",
    title: "Reliable Project Delivery",
    description:
      "We agree on project scope, milestones and delivery timelines before development begins. Our process is designed around clear expectations, regular updates and quality checks.",
  },
];

const DEVELOPMENT_SERVICES: WhiteLabelServiceCategory[] = [
  {
    id: "wordpress",
    shortLabel: "WordPress",
    title: "WordPress Development",
    icon: "wordpress",
    items: [
      "Business and corporate websites",
      "Custom WordPress themes",
      "Elementor and page-builder development",
      "Landing pages",
      "Website redesigns",
      "Performance optimisation",
    ],
  },
  {
    id: "shopify",
    shortLabel: "Shopify",
    title: "Shopify Development",
    icon: "shopify",
    items: [
      "Shopify store development",
      "Theme customisation",
      "Custom Liquid development",
      "Product and collection layouts",
      "Third-party integrations",
      "Store improvements and optimisation",
    ],
  },
  {
    id: "cms-lms",
    shortLabel: "CMS & LMS",
    title: "CMS and LMS Development",
    icon: "cms-lms",
    items: [
      "Custom content management systems",
      "Learning management platforms",
      "Course websites",
      "Student dashboards",
      "Membership platforms",
      "Custom functionality and integrations",
    ],
  },
  {
    id: "custom-web",
    shortLabel: "Custom Web",
    title: "Custom Web Development",
    icon: "custom",
    items: [
      "Tailored web applications",
      "Custom business platforms",
      "API integrations",
      "Advanced website functionality",
      "Bespoke digital solutions",
    ],
  },
];

const PARTNERSHIP_STEPS: WhiteLabelStep[] = [
  {
    num: "01",
    shortTitle: "Requirements",
    title: "Share Your Requirements",
    description:
      "Send us your project brief, design files, references, functionality requirements and expected timeline.",
  },
  {
    num: "02",
    shortTitle: "Wholesale Quote",
    mobileTitle: "Quote",
    title: "Receive Your Wholesale Quote",
    description:
      "We'll review the scope, confirm feasibility, provide a project quote and agree on the delivery schedule.",
  },
  {
    num: "03",
    shortTitle: "Development",
    title: "We Handle Development",
    description:
      "Our development process begins. You'll receive progress updates and have a dedicated point of contact throughout the project.",
  },
  {
    num: "04",
    shortTitle: "Review",
    title: "Review and Feedback",
    description:
      "Review the completed work, consolidate feedback and request revisions within the agreed project scope.",
  },
  {
    num: "05",
    shortTitle: "Final Delivery",
    title: "Final Delivery",
    description:
      "Once approved, we deliver the completed project and hand over the relevant files, access and documentation according to the agreed arrangement.",
  },
];

const WHITE_LABEL_FAQS = [
  {
    q: "Will you contact our clients directly?",
    a: "No. We work behind the scenes and communicate through your agency. Direct client communication only happens when you explicitly authorise it.",
  },
  {
    q: "Will our clients know you're involved?",
    a: "Our standard partnership model is fully white-label. We don't represent ourselves as your client's development provider.",
  },
  {
    q: "Can we sign an NDA?",
    a: "Yes. We can arrange an NDA and agree on confidentiality and client-protection terms before starting a partnership.",
  },
  {
    q: "Do you accept individual projects?",
    a: "Yes. You can outsource individual projects without committing to a monthly arrangement.",
  },
  {
    q: "Can we send multiple projects every month?",
    a: "Absolutely. We can discuss planned monthly capacity and scheduling based on your requirements and our confirmed production availability.",
  },
  {
    q: "How do you determine delivery times?",
    a: "Every project is assessed individually. We'll agree on milestones and a realistic delivery timeline before development starts.",
  },
  {
    q: "Do you provide revisions?",
    a: "Yes. Revisions are handled according to the agreed project scope and revision allowance.",
  },
  {
    q: "Where is Creative Realm Designs based?",
    a: "We're based in Pakistan and work with agencies internationally, including UK-based partners.",
  },
];

const whiteLabelSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${baseUrl}/white-label/#service`,
      name: "White-Label Web Development for Marketing Agencies",
      serviceType: "White-Label Website & Platform Development",
      provider: {
        "@type": "Organization",
        name: "Creative Realm Designs",
        url: baseUrl,
        email: "hello@creativerealmdesigns.com",
      },
      areaServed: ["United Kingdom", "United States", "Canada", "Australia", "Worldwide"],
      description:
        "Fully white-label WordPress, Shopify, CMS, LMS, and custom web development at wholesale rates for marketing, creative, and digital agencies.",
    },
    {
      "@type": "FAQPage",
      mainEntity: WHITE_LABEL_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function WhiteLabelPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(whiteLabelSchema) }}
      />

      <div className="bg-white">
        {/* ================================================================= */}
        {/* 1. EDITORIAL SPLIT HERO                                           */}
        {/* ================================================================= */}
        <section
          className="pt-14 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-10 md:px-20 border-b border-[#eeece7]"
          aria-labelledby="white-label-hero-heading"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Main Partnership Declaration */}
            <div className="lg:col-span-7">
              <HeroEntrance delay={0} y={8}>
                <p className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.06em] text-[#ff7759] mb-4">
                  White-Label Web Development for Marketing Agencies
                </p>
              </HeroEntrance>

              <SplitHeadlineReveal
                as="h1"
                id="white-label-hero-heading"
                className="product-display text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] leading-[1.06] text-[#17171c] mb-6"
                lines={[
                  { text: "Your Clients. Your Brand." },
                  { text: "Our Development Team.", className: "text-[#003c33]" },
                ]}
              />

              <HeroEntrance delay={0.14} y={10}>
                <p className="text-lg sm:text-xl text-[#17171c] font-sans leading-[1.45] mb-4 max-w-[62ch]">
                  Expand your agency&apos;s web development capabilities without
                  the cost of hiring an in-house team.
                </p>
                <p className="text-sm sm:text-base text-[#616161] font-sans leading-relaxed mb-6 max-w-[64ch]">
                  Creative Realm Designs partners with marketing, creative and
                  digital agencies to provide reliable, high-quality white-label
                  website development. From WordPress and Shopify to custom CMS
                  and LMS solutions, we work behind the scenes to help your
                  agency take on more projects, meet deadlines and grow
                  profitably.
                </p>

                <p className="text-sm sm:text-[15px] font-medium text-[#17171c] font-sans py-3 px-4 rounded-[12px] bg-[#eeece7] border border-[#d9d9dd] inline-block mb-8">
                  Your agency manages the client relationship. We take care of
                  the development.
                </p>
              </HeroEntrance>

              <HeroEntrance
                delay={0.22}
                y={12}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
              >
                <MagneticWrap className="w-full sm:w-auto">
                  <InteractiveButton
                    href="/contact"
                    effect="roll"
                    variant="primary"
                    size="lg"
                    fullWidth
                    className="sm:w-auto"
                  >
                    Discuss a Partnership
                  </InteractiveButton>
                </MagneticWrap>

                <InteractiveButton
                  href="#wholesale-pricing"
                  effect="sweep"
                  variant="outline"
                  size="lg"
                  fullWidth
                  className="sm:w-auto"
                >
                  Request Wholesale Pricing
                </InteractiveButton>
              </HeroEntrance>
            </div>

            {/* Right: Architectural White-Label Operating Diagram Card */}
            <div className="lg:col-span-5">
              <HeroEntrance delay={0.18} y={14}>
                <div className="rounded-[22px] bg-[#003c33] border border-[#195d52] p-6 sm:p-8 text-white">
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#195d52]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#ffad9b]">
                      White-Label Operating Model
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#064a40] border border-[#195d52] font-mono text-[11px] text-[#e4f2ee] whitespace-nowrap">
                      <Lock size={11} aria-hidden="true" className="text-[#ffad9b]" />
                      NDA Protected
                    </span>
                  </div>

                  {/* Client-Facing Layer: Your Agency */}
                  <div className="rounded-[14px] bg-white text-[#17171c] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-[8px] bg-[#eeece7] text-[#17171c] flex items-center justify-center shrink-0">
                          <Building2 size={15} aria-hidden="true" />
                        </span>
                        <span className="font-display text-base font-medium text-[#17171c]">
                          Your Agency
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#003c33] bg-[#eeece7] px-2 py-0.5 rounded-full whitespace-nowrap">
                        100% Your Brand
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#616161] font-sans leading-relaxed">
                      Client relationship, strategy, creative direction, billing
                      and agency margin stay completely under your roof.
                    </p>
                  </div>

                  {/* Connector */}
                  <div className="my-3.5 flex items-center justify-center gap-2 text-[11px] font-mono text-[#ffad9b]">
                    <span className="h-[1px] flex-1 bg-[#195d52]" />
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#064a40] border border-[#195d52] text-[#d9ebe6]">
                      <ArrowDown size={11} aria-hidden="true" className="text-[#ff7759]" />
                      One dedicated coordinator
                    </span>
                    <span className="h-[1px] flex-1 bg-[#195d52]" />
                  </div>

                  {/* Production Layer: Creative Realm Designs */}
                  <div className="rounded-[14px] bg-[#064a40] border border-[#195d52] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-[8px] bg-[#003c33] border border-[#195d52] text-[#ffad9b] flex items-center justify-center shrink-0">
                          <Layers size={15} aria-hidden="true" />
                        </span>
                        <span className="font-display text-base font-normal text-white">
                          Creative Realm (Behind the Scenes)
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {[
                        "WordPress",
                        "Shopify",
                        "Custom CMS",
                        "LMS Platforms",
                        "Custom Web Apps",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[#003c33] border border-[#195d52] text-[11.5px] font-sans text-[#e4f2ee]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-[#c7ded7] font-sans leading-relaxed">
                      Clean execution, milestone check-ins, QA checks, and full
                      handover ready to launch under your agency&apos;s name.
                    </p>
                  </div>

                  {/* Compact Bottom Assurance Bar */}
                  <div className="mt-5 pt-4 border-t border-[#195d52] grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="font-display text-sm sm:text-base text-white">
                        White-Label
                      </div>
                      <div className="text-[11px] text-[#bdd5ce]">
                        Zero branding
                      </div>
                    </div>
                    <div className="border-l border-[#195d52]">
                      <div className="font-display text-sm sm:text-base text-white">
                        Wholesale
                      </div>
                      <div className="text-[11px] text-[#bdd5ce]">
                        Agency margins
                      </div>
                    </div>
                    <div className="border-l border-[#195d52]">
                      <div className="font-display text-sm sm:text-base text-white">
                        UK &amp; Global
                      </div>
                      <div className="text-[11px] text-[#bdd5ce]">
                        Remote partners
                      </div>
                    </div>
                  </div>
                </div>
              </HeroEntrance>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. BEHIND THE SCENES + WHY PARTNER (ASYMMETRIC EDITORIAL SPLIT)   */}
        {/* ================================================================= */}
        <section
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20"
          aria-labelledby="behind-the-scenes-heading"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Editorial Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <ScrollReveal>
                <h2
                  id="behind-the-scenes-heading"
                  className="section-heading text-3xl sm:text-[2.35rem] leading-[1.14] text-[#17171c] mb-6"
                >
                  Your Development Partner Behind the Scenes
                </h2>

                <div className="space-y-4 text-sm sm:text-[15.5px] text-[#616161] font-sans leading-relaxed mb-8">
                  <p className="text-[#212121]">
                    Taking on more website projects shouldn&apos;t mean
                    increasing your overhead or stretching your existing team.
                  </p>
                  <p>
                    Whether you need support with a single project or a reliable
                    development partner for ongoing work, we provide the
                    technical expertise and production support your agency
                    needs.
                  </p>
                  <p>
                    We operate as an extension of your team, delivering projects
                    under your agency&apos;s brand while you maintain ownership
                    of the client relationship.
                  </p>
                </div>

                <div className="rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] p-5">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#17171c] mb-1.5">
                    <ShieldCheck
                      size={16}
                      aria-hidden="true"
                      className="text-[#003c33] shrink-0"
                    />
                    <span>Strict Client Protection</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#616161] leading-relaxed mb-3.5">
                    NDAs and non-solicitation commitments available before your
                    first project brief.
                  </p>
                  <InteractiveButton
                    href="#partnership-models"
                    effect="editorial"
                    variant="forest"
                    size="sm"
                  >
                    View partnership models
                  </InteractiveButton>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: 01–06 Architectural Reasons Index */}
            <div className="lg:col-span-8">
              <ScrollReveal>
                <h2 className="card-heading text-2xl sm:text-[2rem] text-[#17171c] mb-6">
                  Why Partner With Creative Realm Designs?
                </h2>
              </ScrollReveal>

              <WhiteLabelReasonsList reasons={PARTNER_REASONS} />
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. DEVELOPMENT SERVICES WE PROVIDE (MINERAL STONE BAND)           */}
        {/* ================================================================= */}
        <section
          id="development-services"
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd]"
          aria-labelledby="dev-services-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
              <h2
                id="dev-services-heading"
                className="section-display text-3xl sm:text-5xl text-[#17171c] mb-4"
              >
                Development Services We Provide
              </h2>
              <p className="text-sm sm:text-base text-[#616161] font-sans leading-relaxed">
                From straightforward business websites to more advanced digital
                platforms, we support a wide range of agency development
                requirements.
              </p>
            </ScrollReveal>

            <WhiteLabelServicesMatrix categories={DEVELOPMENT_SERVICES} />
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. HOW OUR PARTNERSHIP WORKS (DEEP FOREST GREEN 5-STEP BAND)      */}
        {/* ================================================================= */}
        <section
          id="partnership-process"
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20"
          aria-labelledby="partnership-process-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollScaleBand>
              <WhiteLabelProcessSteps steps={PARTNERSHIP_STEPS} />
            </ScrollScaleBand>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. FLEXIBLE PARTNERSHIP MODELS (TWO-TRACK COMPARISON)             */}
        {/* ================================================================= */}
        <section
          id="partnership-models"
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20 border-t border-[#eeece7]"
          aria-labelledby="partnership-models-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollReveal className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
              <h2
                id="partnership-models-heading"
                className="section-display text-3xl sm:text-5xl text-[#17171c] mb-4"
              >
                Flexible Partnership Models
              </h2>
              <p className="text-sm sm:text-base text-[#616161] font-sans leading-relaxed">
                We understand that every agency operates differently.
                That&apos;s why we offer flexible arrangements based on your
                workload.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
              {/* Model 1: Project-Based Partnership */}
              <ScrollReveal className="h-full">
                <div className="h-full rounded-[20px] bg-white border border-[#d9d9dd] p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#eeece7] text-[#17171c] font-mono text-xs mb-5">
                      On-Demand Support
                    </div>

                    <h3 className="card-heading text-2xl sm:text-[1.85rem] text-[#17171c] mb-3">
                      Project-Based Partnership
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#616161] font-sans leading-relaxed pb-6 mb-6 border-b border-[#eeece7]">
                      Ideal for agencies that need development support on
                      individual client projects.
                    </p>

                    <ul className="space-y-3.5 text-sm sm:text-[15px] text-[#212121] font-sans mb-9">
                      {[
                        "Pay per project",
                        "Wholesale agency pricing",
                        "No monthly commitment",
                        "Flexible project volume",
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <CheckCircle2
                            size={17}
                            strokeWidth={2}
                            aria-hidden="true"
                            className="text-[#003c33] shrink-0 mt-0.5"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <InteractiveButton
                    href="/contact"
                    effect="sweep"
                    variant="outline"
                    size="md"
                    fullWidth
                  >
                    Discuss a Project-Based Build
                  </InteractiveButton>
                </div>
              </ScrollReveal>

              {/* Model 2: Ongoing Development Partnership */}
              <ScrollReveal delay={0.06} className="h-full">
                <div className="h-full rounded-[20px] bg-[#003c33] border border-[#195d52] p-7 sm:p-10 text-white flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#064a40] border border-[#195d52] text-[#ffad9b] font-mono text-xs mb-5">
                      Dedicated Monthly Capacity
                    </div>

                    <h3 className="card-heading text-2xl sm:text-[1.85rem] text-white mb-3">
                      Ongoing Development Partnership
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#d4e6e1] font-sans leading-relaxed pb-6 mb-6 border-b border-[#195d52]">
                      For agencies that regularly outsource website development.
                    </p>

                    <ul className="space-y-3.5 text-sm sm:text-[15px] text-[#eef6f4] font-sans mb-9">
                      {[
                        "Consistent development support",
                        "Priority project coordination",
                        "Agreed wholesale pricing",
                        "Planned monthly capacity",
                        "Long-term collaboration",
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <CheckCircle2
                            size={17}
                            strokeWidth={2}
                            aria-hidden="true"
                            className="text-[#ff7759] shrink-0 mt-0.5"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <InteractiveButton
                    href="/contact"
                    effect="sweep"
                    variant="light"
                    size="md"
                    fullWidth
                  >
                    Set Up Ongoing Capacity
                  </InteractiveButton>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. WHOLESALE PRICING FOR AGENCY PARTNERS (MINERAL STONE SPLIT)    */}
        {/* ================================================================= */}
        <section
          id="wholesale-pricing"
          className="py-16 sm:py-20 px-4 sm:px-10 md:px-20 scroll-mt-24"
          aria-labelledby="wholesale-pricing-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="rounded-[22px] bg-[#eeece7] border border-[#d9d9dd] p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <h2
                    id="wholesale-pricing-heading"
                    className="section-heading text-3xl sm:text-[2.6rem] leading-[1.12] text-[#17171c] mb-5"
                  >
                    Wholesale Pricing for Agency Partners
                  </h2>

                  <div className="space-y-4 text-sm sm:text-base text-[#4a4a52] font-sans leading-relaxed max-w-[60ch]">
                    <p className="text-[#17171c] text-base sm:text-lg">
                      Get access to competitive development rates designed
                      specifically for agency collaborations.
                    </p>
                    <p>
                      Our pricing depends on project scope, design complexity,
                      functionality and delivery requirements.
                    </p>
                    <p>
                      Whether you need a simple business website or a more
                      advanced Shopify or CMS project, we&apos;ll provide a
                      transparent quote before work begins.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-[16px] bg-white border border-[#d9d9dd] p-6 sm:p-8">
                    <p className="font-display text-xl sm:text-2xl text-[#17171c] leading-snug mb-5">
                      Looking for a reliable development partner at wholesale
                      rates?
                    </p>

                    <div className="grid grid-cols-2 gap-2.5 mb-7 text-xs sm:text-[13px] text-[#616161] font-sans">
                      {[
                        "Project scope",
                        "Design complexity",
                        "Functionality",
                        "Delivery timeline",
                      ].map((factor) => (
                        <div
                          key={factor}
                          className="flex items-center gap-2 py-2 px-3 rounded-[10px] bg-[#eeece7]/70 text-[#212121]"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-[#ff7759] shrink-0"
                          />
                          <span>{factor}</span>
                        </div>
                      ))}
                    </div>

                    <InteractiveButton
                      href="/contact"
                      effect="roll"
                      variant="primary"
                      size="lg"
                      fullWidth
                    >
                      Request Your Agency Pricing
                    </InteractiveButton>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. FREQUENTLY ASKED QUESTIONS                                     */}
        {/* ================================================================= */}
        <section
          id="faq"
          className="py-20 sm:py-24 px-4 sm:px-10 md:px-20"
          aria-labelledby="white-label-faq-heading"
        >
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-12">
              <h2
                id="white-label-faq-heading"
                className="section-display text-3xl sm:text-5xl text-[#17171c]"
              >
                Frequently Asked Questions
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <AnimatedFaqList items={WHITE_LABEL_FAQS} defaultOpenIndex={0} />
            </ScrollReveal>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. CLOSING AGENCY PARTNERSHIP CTA BAND                            */}
        {/* ================================================================= */}
        <section
          className="px-4 sm:px-10 md:px-20 pb-20 sm:pb-24"
          aria-labelledby="partner-cta-heading"
        >
          <div className="max-w-7xl mx-auto">
            <ScrollScaleBand>
              <div className="bg-[#003c33] border border-[#195d52] rounded-[22px] px-6 sm:px-12 lg:px-16 py-14 sm:py-16 lg:py-20 text-center text-white">
                <h2
                  id="partner-cta-heading"
                  className="section-display text-3xl sm:text-5xl lg:text-[3.5rem] text-white mb-5 max-w-3xl mx-auto"
                >
                  Let&apos;s Build Something Together.
                </h2>

                <div className="space-y-3 max-w-2xl mx-auto text-sm sm:text-base text-[#d9ebe6] font-sans leading-relaxed mb-8">
                  <p>
                    Your agency focuses on strategy, marketing and client
                    relationships. We&apos;ll help you deliver the websites and
                    digital solutions your clients need.
                  </p>
                  <p className="text-white font-medium">
                    Take on more projects. Reduce development overhead. Grow
                    without expanding your in-house team.
                  </p>
                  <p>Let&apos;s discuss how we can work together.</p>
                </div>

                <div className="flex justify-center">
                  <MagneticWrap>
                    <InteractiveButton
                      href="/contact"
                      effect="roll"
                      variant="light"
                      size="lg"
                    >
                      Become a Partner
                    </InteractiveButton>
                  </MagneticWrap>
                </div>

                <WhiteLabelEmailCopy email="hello@creativerealmdesigns.com" />
              </div>
            </ScrollScaleBand>
          </div>
        </section>
      </div>
    </>
  );
}

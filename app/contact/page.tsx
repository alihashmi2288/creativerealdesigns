import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ContactDirectCard from "@/components/ContactDirectCard";
import AnimatedFaqList from "@/components/AnimatedFaqList";
import { SOCIAL_URLS } from "@/lib/socials";
import {
  HeroEntrance,
  ScrollReveal,
  SplitHeadlineReveal,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Free Strategy Call",
  description:
    "Book a free 15-minute call with Creative Realm Designs. Discuss your website, online store, mobile app, or Google SEO and receive a clear written quote within 24 hours.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Free Strategy Call | Creative Realm Designs",
    description:
      "Book a free 15-minute call with Creative Realm Designs. Discuss your website, online store, mobile app, or Google SEO and receive a clear written quote within 24 hours.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Free Strategy Call | Creative Realm Designs",
    description:
      "Book a free 15-minute call with Creative Realm Designs. Discuss your website, online store, mobile app, or Google SEO and receive a clear written quote within 24 hours.",
  },
};

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

const contactFaqs = [
  {
    q: "What happens during the free 15-minute call?",
    a: "We look at your goals or your current website, answer your questions honestly, and suggest the cleanest way to build it. Within 24 hours, you receive a clear written quote and timeline with zero pressure.",
  },
  {
    q: "Do I need to prepare anything before reaching out?",
    a: "Nothing formal. Sharing a link to your current website (if you have one), one or two sites you like, and roughly when you hope to launch is plenty to get started.",
  },
  {
    q: "Can we sign an NDA before sharing private ideas?",
    a: "Yes. If you are building a new app or private business platform, we are happy to sign a standard mutual NDA before reviewing your details.",
  },
  {
    q: "How fast will I hear back after submitting the form?",
    a: "You will receive a personal written reply within 24 hours, Monday through Friday, straight from the designer and developer who would work on your project.",
  },
];

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${baseUrl}/contact/#webpage`,
      url: `${baseUrl}/contact`,
      name: "Contact Creative Realm Designs",
      description:
        "Book a free 15-minute strategy call with Creative Realm Designs.",
      mainEntity: {
        "@type": "Organization",
        name: "Creative Realm Designs",
        url: baseUrl,
        email: "hello@creativerealmdesigns.com",
        sameAs: SOCIAL_URLS,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: contactFaqs.map((faq) => ({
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

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <div className="bg-white">
        {/* 1. Clean Editorial Hero */}
        <section className="pt-16 pb-12 sm:pt-20 sm:pb-14 px-4 sm:px-10 md:px-20">
          <div className="max-w-3xl mx-auto text-center">
            <HeroEntrance delay={0} y={10}>
              <span className="mono-label text-coral-ink mb-3 block">
                Start a Conversation
              </span>
            </HeroEntrance>

            <SplitHeadlineReveal
              as="h1"
              className="product-display text-[2.25rem] sm:text-6xl text-[#17171c] mb-5"
              lines={[
                { text: "Book a free" },
                { text: "strategy call", className: "text-[#ff7759]" },
              ]}
            />

            <HeroEntrance delay={0.14} y={12}>
              <p className="text-[#616161] text-base sm:text-lg font-sans leading-relaxed max-w-xl mx-auto">
                Tell us what you want to build. We will walk through your
                options on a quick call and send a clear written quote within 24
                hours.
              </p>
            </HeroEntrance>
          </div>
        </section>

        {/* 2. Balanced 2-Column Studio Direct + Interactive Form Band */}
        <section
          className="py-12 sm:py-16 px-4 sm:px-10 md:px-20 bg-[#eeece7] border-y border-[#d9d9dd]"
          aria-label="Direct contact and inquiry form"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5">
              <ContactDirectCard />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* 3. Spring-Animated Pre-Booking FAQs */}
        <section
          className="py-20 px-4 sm:px-10 md:px-20 bg-white cv-auto"
          aria-labelledby="contact-faq-heading"
        >
          <div className="max-w-4xl mx-auto">
            <ScrollReveal className="text-center mb-10 sm:mb-12">
              <span className="mono-label text-coral-ink mb-2 block">
                Before You Reach Out
              </span>
              <h2
                id="contact-faq-heading"
                className="section-heading text-3xl sm:text-5xl text-[#17171c]"
              >
                Common questions before booking
              </h2>
            </ScrollReveal>

            <AnimatedFaqList items={contactFaqs} defaultOpenIndex={0} />
          </div>
        </section>
      </div>
    </>
  );
}

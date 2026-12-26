import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoreServicePageView from "@/components/CoreServicePageView";
import GrowthServicePageView from "@/components/GrowthServicePageView";
import {
  CORE_SERVICES_PAGES,
  getCoreServiceBySlug,
} from "@/lib/core-services";
import {
  getEnabledGrowthServices,
  getGrowthServiceBySlug,
} from "@/lib/growth-services";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export function generateStaticParams() {
  return [
    ...CORE_SERVICES_PAGES.map((s) => ({ slug: s.slug })),
    ...getEnabledGrowthServices().map((s) => ({ slug: s.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const core = getCoreServiceBySlug(slug);
  if (core) {
    return {
      title: `${core.metaTitle} | Creative Realm Designs`,
      description: core.metaDescription,
      alternates: { canonical: `/services/${core.slug}` },
      openGraph: {
        title: `${core.metaTitle} | Creative Realm Designs`,
        description: core.metaDescription,
        url: `/services/${core.slug}`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: `${core.metaTitle} | Creative Realm Designs`,
        description: core.metaDescription,
      },
    };
  }

  const growth = getGrowthServiceBySlug(slug);
  if (growth) {
    return {
      title: `${growth.title} — Growth Service`,
      description: growth.cardSummary,
      alternates: { canonical: `/services/${growth.slug}` },
      openGraph: {
        title: `${growth.title} | Creative Realm Designs`,
        description: growth.cardSummary,
        url: `/services/${growth.slug}`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: `${growth.title} | Creative Realm Designs`,
        description: growth.cardSummary,
      },
    };
  }

  return {};
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const core = getCoreServiceBySlug(slug);
  if (core) {
    const coreSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${baseUrl}/services/${core.slug}/#service`,
          name: core.title,
          description: `${core.lead} ${core.body}`,
          provider: {
            "@type": "Organization",
            name: "Creative Realm Designs",
            url: baseUrl,
          },
          areaServed: "Worldwide",
        },
        {
          "@type": "FAQPage",
          mainEntity: core.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(coreSchema) }}
        />
        <CoreServicePageView service={core} />
      </>
    );
  }

  const growth = getGrowthServiceBySlug(slug);
  if (!growth) {
    notFound();
  }

  const growthSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${baseUrl}/services/${growth.slug}/#service`,
        name: growth.title,
        serviceType: growth.cardTagline,
        description: growth.cardSummary,
        provider: {
          "@type": "Organization",
          name: "Creative Realm Designs",
          url: baseUrl,
        },
        areaServed: "Worldwide",
      },
      ...(growth.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: growth.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(growthSchema) }}
      />
      <GrowthServicePageView service={growth} />
    </>
  );
}

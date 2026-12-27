import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PreFooterCta from "@/components/PreFooterCta";
import SoundNavLink from "@/components/SoundNavLink";
import UiConceptViewer from "@/components/UiConceptViewer";
import {
  getUiConcept,
  uiConceptHref,
  uiConceptScreenImage,
  uiConcepts,
} from "@/lib/ui-concepts";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return uiConcepts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concept = getUiConcept(slug);
  if (!concept) return { title: "Design not found" };

  const title = `${concept.title}: ${concept.business} UI/UX Design Concept`;
  const image = `/portfolio/ui-ux/${slug}/share.jpg`;
  return {
    title,
    description: concept.summary,
    alternates: { canonical: uiConceptHref(concept) },
    openGraph: {
      title,
      description: concept.summary,
      images: [{ url: image, width: 1200, height: 630 }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: concept.summary,
      images: [image],
    },
  };
}

export default async function UiConceptPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = uiConcepts.findIndex((c) => c.slug === slug);
  const concept = uiConcepts[index];
  if (!concept) notFound();
  const next = uiConcepts[(index + 1) % uiConcepts.length];
  const nextHero = uiConceptScreenImage(next, 0);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${concept.title} home page design concept`,
    description: concept.idea,
    image: `${baseUrl}/portfolio/ui-ux/${slug}/share.jpg`,
    url: `${baseUrl}${uiConceptHref(concept)}`,
    genre: "UI/UX design concept",
    creator: { "@type": "Organization", name: "Creative Realm Designs", url: baseUrl },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="bg-white">
        <header className="px-4 pt-12 pb-12 sm:px-10 sm:pt-20 sm:pb-16 md:px-20">
          <div className="mx-auto max-w-7xl">
            <SoundNavLink
              href="/portfolio#ui-design"
              className="btn-pill-outline mb-10 inline-flex min-h-11 items-center gap-2 text-xs font-medium"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>All UI/UX designs</span>
            </SoundNavLink>

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h1 className="product-display text-[#212121]">{concept.title}</h1>
                <p className="body-large mt-5 max-w-[56ch] text-[#616161]">{concept.idea}</p>
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 self-end font-sans text-sm lg:col-span-5">
                <div>
                  <dt className="text-[#616161]">Designed for</dt>
                  <dd className="mt-1 text-[#17171c]">{concept.business}</dd>
                </div>
                <div>
                  <dt className="text-[#616161]">Project type</dt>
                  <dd className="mt-1 text-[#17171c]">Studio concept, made-up business</dd>
                </div>
                <div>
                  <dt className="text-[#616161]">Typeface</dt>
                  <dd className="mt-1 text-[#17171c]">{concept.typeface}</dd>
                </div>
                <div>
                  <dt className="text-[#616161]">Colors</dt>
                  <dd className="mt-2">
                    <ul className="flex">
                      {concept.palette.map((color) => (
                        <li
                          key={color.hex}
                          title={`${color.name} ${color.hex}`}
                          style={{ backgroundColor: color.hex }}
                          className="-ml-1.5 size-8 rounded-full border border-[#d9d9dd] first:ml-0"
                        >
                          <span className="sr-only">{color.name}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <UiConceptViewer concept={concept} />

        <SoundNavLink
          href={uiConceptHref(next)}
          style={{ backgroundColor: next.stage, color: next.ink }}
          className="group block px-4 py-12 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#ff7759] sm:px-10 sm:py-16 md:px-20"
        >
          <span className="mx-auto grid max-w-7xl items-center gap-8 sm:grid-cols-2 lg:gap-12">
            <span>
              <span className="block font-sans text-base">Next design</span>
              <span className="mt-2 flex items-center gap-4 font-display text-4xl leading-tight sm:text-5xl">
                {next.title}
                <ArrowRight
                  size={30}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-1.5"
                />
              </span>
              <span className="mt-2 block font-sans text-base">{next.business}</span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={nextHero.src}
              alt=""
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-[8px] shadow-[0_18px_40px_rgba(23,23,28,0.2)] sm:rounded-[12px]"
            />
          </span>
        </SoundNavLink>

        <PreFooterCta
          headingId="ui-concept-cta-heading"
          eyebrow="Start your project"
          headlineStart="Want a design like this "
          headlineAccent="for your business?"
          description="Book a free 15-minute call. We'll talk through your goals and send a clear, tailored quote within 24 hours."
          secondaryHref="/services/websites"
          secondaryLabel="Website design service"
        />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { SOCIAL_URLS } from "@/lib/socials";
import { SocialIconButtonRow } from "@/components/SocialIcons";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  const title = `${project.title} Case Study`;
  const description = project.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/portfolio/${slug}`,
    },
    openGraph: {
      title: `${project.title} Case Study | Creative Realm Designs`,
      description,
      images: [project.image],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} Case Study | Creative Realm Designs`,
      description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `${project.title} Case Study`,
    "description": project.description,
    "image": `${baseUrl}${project.image}`,
    "author": {
      "@type": "Organization",
      "name": "Creative Realm Designs",
      "url": baseUrl,
      "sameAs": SOCIAL_URLS,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Creative Realm Designs",
      "url": baseUrl,
      "sameAs": SOCIAL_URLS,
    },
    "mainEntityOfPage": `${baseUrl}/portfolio/${project.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
      <div className="py-12 sm:py-20 md:py-24 px-4 sm:px-12 md:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <Link 
            href="/portfolio" 
            className="btn-pill-outline mb-12 text-xs font-medium inline-flex items-center gap-2"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>
          
          <header className="mb-16 sm:mb-20">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-[#edfce9] border border-[#ffad9b] text-[#003c33] font-mono text-xs uppercase tracking-wider">
                {project.category}
              </span>
              <span className="text-[#737373] text-xs" aria-hidden="true">•</span>
              <span className="mono-label text-[#616161]">
                {project.clientIndustry}
              </span>
            </div>
            <h1 className="product-display text-[#212121] mb-8">
              {project.title}
            </h1>
            <p className="body-large text-[#616161] max-w-3xl">
              {project.description}
            </p>
          </header>

          {/* Hero Photo Card */}
          <div className="p-3 rounded-[22px] overflow-hidden mb-16 sm:mb-20 bg-[#eeece7] border border-[#d9d9dd]">
            <div className="relative aspect-video rounded-[16px] overflow-hidden">
              <Image 
                src={project.image} 
                alt={`Detailed case study preview for ${project.title}`} 
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 space-y-8">
              <section aria-labelledby="challenge-heading" className="p-6 sm:p-10 rounded-[12px] bg-white border border-[#d9d9dd]">
                <span className="mono-label text-xs text-[#ff7759] block mb-2">01 / The Challenge</span>
                <h2 id="challenge-heading" className="card-heading text-[#212121] mb-4">
                  Identifying the Commercial Problem
                </h2>
                <p className="text-[#616161] text-base md:text-lg font-sans leading-relaxed">
                  {project.challenge}
                </p>
              </section>

              <section aria-labelledby="solution-heading" className="p-6 sm:p-10 rounded-[12px] bg-white border border-[#d9d9dd]">
                <span className="mono-label text-xs text-[#ff7759] block mb-2">02 / Strategic Solution</span>
                <h2 id="solution-heading" className="card-heading text-[#212121] mb-4">
                  Custom Strategy &amp; Execution
                </h2>
                <p className="text-[#616161] text-base md:text-lg font-sans leading-relaxed">
                  {project.solution}
                </p>
              </section>

              <section aria-labelledby="deliverables-heading" className="p-6 sm:p-10 rounded-[12px] bg-white border border-[#d9d9dd]">
                <span className="mono-label text-xs text-[#ff7759] block mb-2">03 / Scope Delivered</span>
                <h2 id="deliverables-heading" className="card-heading text-[#212121] mb-6">
                  Delivered Capabilities
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3 p-4 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] font-sans text-sm text-[#212121]">
                      <CheckCircle2 className="text-[#ff7759] w-4 h-4 flex-shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            
            <aside className="lg:col-span-4 space-y-6" aria-label="Project statistics and outcomes">
              <div className="p-8 rounded-[12px] bg-[#eeece7] border border-[#d9d9dd]">
                <h3 className="feature-heading text-[#212121] mb-6">
                  Verified Outcomes
                </h3>
                <ul className="space-y-6">
                  {project.metrics.map((m) => (
                    <li key={m.label} className="border-b border-[#d9d9dd] pb-4 last:border-b-0 last:pb-0">
                      <div className="text-4xl font-normal font-display tracking-tight text-[#ff7759] mb-1 tabular-nums">{m.value}</div>
                      <div className="mono-label text-[#616161] text-xs">{m.label}</div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 rounded-[12px] bg-[#003c33] border border-[#195d52] text-white text-center space-y-5">
                <h3 className="feature-heading text-white">
                  Want Similar Results for Your Business?
                </h3>
                <p className="text-[#D6E2DF] text-xs sm:text-sm font-sans leading-relaxed">
                  Let&apos;s discuss how a custom redesign, faster load speeds, or Google SEO can generate more qualified inquiries for your company.
                </p>
                <Link 
                  href="/contact" 
                  className="btn-white-pill w-full text-xs font-medium py-3 inline-flex items-center justify-center gap-2"
                >
                  <span>Book a Free Strategy Call</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>

              <div className="p-6 rounded-[12px] bg-[#eeece7] border border-[#d9d9dd] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-label text-[#ff7759] text-xs">
                    Follow Studio Drops
                  </span>
                  <span className="text-xs text-[#616161] font-sans">Live UI &amp; Insights</span>
                </div>
                <p className="text-[#616161] text-xs font-sans leading-relaxed">
                  We publish ongoing case study breakdowns, UI animations, and design assets across our official profiles:
                </p>
                <SocialIconButtonRow 
                  className="flex gap-2.5 pt-1"
                  buttonClassName="size-10 min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#d9d9dd] flex items-center justify-center text-[#212121] hover:border-[#ff7759] hover:text-[#ff7759] transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

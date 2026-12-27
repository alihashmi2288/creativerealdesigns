import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { projects } from "@/lib/projects";
import { SOCIAL_URLS } from "@/lib/socials";
import { SocialIconButtonRow } from "@/components/SocialIcons";
import SoundNavLink from "@/components/SoundNavLink";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creativerealmdesigns.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Portfolio`,
    description: project.description,
    alternates: {
      canonical: `/portfolio/${slug}`,
    },
    openGraph: {
      title: `${project.title} | Creative Realm Designs`,
      description: project.description,
      images: [project.image],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Creative Realm Designs`,
      description: project.description,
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
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) {
    notFound();
  }

  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: `${baseUrl}${project.image}`,
    url: project.liveUrl,
    author: {
      "@type": "Organization",
      name: "Creative Realm Designs",
      url: baseUrl,
      sameAs: SOCIAL_URLS,
    },
    mainEntityOfPage: `${baseUrl}/portfolio/${project.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="py-12 sm:py-20 px-4 sm:px-10 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <SoundNavLink
            href="/portfolio"
            className="btn-pill-outline mb-10 text-xs font-medium inline-flex items-center gap-2"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </SoundNavLink>

          <header className="mb-12 sm:mb-16">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="px-3 py-1 rounded-full bg-[#003c33] text-white font-mono text-[11px] uppercase tracking-[0.04em]">
                {project.badge}
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#d9d9dd] text-[#003c33] font-mono text-[11px] uppercase tracking-[0.04em]">
                {project.category}
              </span>
              <span className="max-sm:hidden text-[#93939f] text-xs" aria-hidden="true">
                •
              </span>
              <span className="mono-label text-[#616161]">
                {project.clientIndustry}
              </span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <h1 className="product-display text-[#212121] mb-5">
                  {project.title}
                </h1>
                <p className="body-large text-[#616161]">
                  {project.description}
                </p>
              </div>
              <SoundNavLink
                href={project.liveUrl}
                external
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm px-6 py-3.5 min-h-[48px] inline-flex items-center gap-2 shrink-0 self-start lg:self-auto"
              >
                <span>Visit {project.displayDomain}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </SoundNavLink>
            </div>
          </header>

          {/* Real Desktop Hero Screenshot */}
          <div className="rounded-[18px] overflow-hidden mb-10 bg-[#eeece7] border border-[#d9d9dd]">
            <div className="h-9 px-4 bg-[#f8f7f5] border-b border-[#d9d9dd] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-2.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-2.5 rounded-full bg-[#d9d9dd]" />
              </div>
              <span className="font-mono text-xs text-[#616161] truncate">
                {project.liveUrl}
              </span>
              <span className="w-8" aria-hidden="true" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} desktop homepage screenshot`}
              className="w-full h-auto max-h-[680px] object-cover object-top block bg-white"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-8">
              <section
                aria-labelledby="highlights-heading"
                className="p-6 sm:p-9 rounded-[14px] bg-white border border-[#d9d9dd]"
              >
                <span className="mono-label text-xs text-[#ff7759] block mb-2">
                  Key Highlights
                </span>
                <h2
                  id="highlights-heading"
                  className="card-heading text-[#212121] mb-6"
                >
                  What Was Built
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-4 rounded-[10px] bg-[#eeece7] border border-[#d9d9dd] font-sans text-sm text-[#212121]"
                    >
                      <CheckCircle2
                        className="text-[#003c33] w-4 h-4 mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {project.footerImage && (
                <section
                  aria-labelledby="footer-preview-heading"
                  className="p-6 sm:p-9 rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] space-y-4"
                >
                  <div>
                    <span className="mono-label text-xs text-[#ff7759] block mb-1">
                      Lower Page &amp; Footer View
                    </span>
                    <h2
                      id="footer-preview-heading"
                      className="card-heading text-[#212121] text-xl sm:text-2xl"
                    >
                      Complete Brand Finish
                    </h2>
                  </div>
                  <div className="rounded-[12px] overflow-hidden border border-[#d9d9dd] bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.footerImage}
                      alt={`${project.title} footer preview`}
                      loading="lazy"
                      className="w-full h-auto object-cover object-top block"
                    />
                  </div>
                </section>
              )}
            </div>

            <aside
              className="lg:col-span-4 space-y-6"
              aria-label="Project details and mobile preview"
            >
              {project.mobileImage && (
                <div className="rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] p-6 flex flex-col items-center">
                  <span className="mono-label text-[11px] text-[#616161] mb-4">
                    Mobile Experience
                  </span>
                  <div className="w-[220px] rounded-[26px] bg-[#17171c] p-2.5 border border-[#2d2d36] shadow-[0_18px_36px_rgba(23,23,28,0.22)]">
                    <div
                      className="w-12 h-1 rounded-full bg-white/25 mx-auto mb-2"
                      aria-hidden="true"
                    />
                    <div className="rounded-[16px] overflow-hidden bg-white aspect-[9/19]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.mobileImage}
                        alt={`${project.title} mobile screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="p-6 rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] space-y-4">
                <h3 className="feature-heading text-[#212121] text-base">
                  Tech Stack &amp; Focus
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white border border-[#d9d9dd] font-mono text-xs text-[#212121]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-7 rounded-[14px] bg-[#003c33] border border-[#195d52] text-white text-center space-y-4">
                <h3 className="feature-heading text-white">
                  Need a Website Built Like This?
                </h3>
                <p className="text-[#D6E2DF] text-xs sm:text-sm font-sans leading-relaxed">
                  Book a quick free call and get a tailored scope and guideline
                  quote within 24 hours.
                </p>
                <SoundNavLink
                  href="/contact"
                  className="btn-white-pill w-full text-xs font-medium py-3 inline-flex items-center justify-center gap-2"
                >
                  <span>Book a Free Strategy Call</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </SoundNavLink>
              </div>

              <div className="p-6 rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] space-y-3">
                <span className="mono-label text-[#ff7759] text-xs block">
                  Follow Studio Updates
                </span>
                <SocialIconButtonRow
                  className="flex gap-2.5"
                  buttonClassName="size-10 min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#d9d9dd] flex items-center justify-center text-[#212121] hover:border-[#ff7759] hover:text-[#ff7759] transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                />
              </div>
            </aside>
          </div>

          {/* Prev / Next Project Navigation */}
          <nav
            aria-label="Browse other portfolio projects"
            className="mt-16 pt-8 border-t border-[#d9d9dd] flex flex-col sm:flex-row justify-between gap-4"
          >
            <SoundNavLink
              href={`/portfolio/${prevProject.slug}`}
              className="group p-4 rounded-[12px] border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors flex items-center gap-3"
            >
              <ArrowLeft
                size={16}
                className="text-[#616161] group-hover:text-[#17171c] shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#616161] block">
                  Previous Project
                </span>
                <span className="font-display text-base font-medium text-[#17171c]">
                  {prevProject.title}
                </span>
              </div>
            </SoundNavLink>
            <SoundNavLink
              href={`/portfolio/${nextProject.slug}`}
              className="group p-4 rounded-[12px] border border-[#d9d9dd] hover:border-[#17171c] bg-white transition-colors flex items-center justify-between sm:justify-end gap-3 text-left sm:text-right"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#616161] block">
                  Next Project
                </span>
                <span className="font-display text-base font-medium text-[#17171c]">
                  {nextProject.title}
                </span>
              </div>
              <ArrowRight
                size={16}
                className="text-[#616161] group-hover:text-[#17171c] shrink-0"
                aria-hidden="true"
              />
            </SoundNavLink>
          </nav>
        </div>
      </div>
    </>
  );
}

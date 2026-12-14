"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import CaseStudyMockup from "@/components/CaseStudyMockup";

interface PortfolioFilterProps {
  projects: Project[];
  categories: readonly string[];
}

export default function PortfolioFilter({ projects, categories }: PortfolioFilterProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Category Filter Pills (rounded-full matching global pill buttons) */}
      <div className="flex flex-wrap gap-2.5 mb-12 sm:mb-16 max-w-full" aria-label="Filter case studies by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`min-h-[44px] px-5 py-2 rounded-full border text-sm font-sans transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
              activeCategory === cat
                ? "bg-[#17171c] border-[#17171c] text-white font-medium"
                : "bg-white border-[#d9d9dd] text-[#212121] hover:border-[#17171c] hover:bg-[#eeece7]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 px-6 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] max-w-xl mx-auto my-12 animate-in fade-in-0 zoom-in-95 duration-250 ease-[var(--ease-out)]">
          <h3 className="card-heading text-2xl text-[#17171c] mb-3">
            No Projects in &ldquo;{activeCategory}&rdquo;
          </h3>
          <p className="text-[#616161] font-sans text-sm mb-6 leading-relaxed">
            We have not published a public case study under this filter yet. Explore our other client deliverables or view all projects.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className="btn-primary min-h-[44px] text-xs px-6 py-2.5 cursor-pointer"
          >
            Reset to All Projects
          </button>
        </div>
      ) : (
        <div id="portfolio-grid" className="grid grid-cols-1 gap-14 sm:gap-20 md:gap-24">
          {filteredProjects.map((project: Project) => (
            <article
              key={project.id}
              className="group transition-opacity duration-250 ease-[var(--ease-out)] animate-in fade-in-0"
              aria-labelledby={`project-title-${project.id}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 overflow-hidden rounded-[22px] relative aspect-[16/10] bg-[#eeece7] border border-[#d9d9dd]">
                  <div className="relative w-full h-full">
                    <CaseStudyMockup variant={project.mockupVariant} />
                    <Link
                      href={`/portfolio/${project.slug}`}
                      aria-label={`View ${project.title} case study and performance breakdown`}
                      className="absolute inset-0 bg-[#17171c]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-250 ease-[var(--ease-out)] flex items-center justify-center rounded-[22px]"
                    >
                      <div className="w-14 h-14 rounded-full bg-white text-[#17171c] flex items-center justify-center scale-90 group-hover:scale-100 transition-transform duration-250 ease-[var(--ease-out)] border border-[#d9d9dd]" aria-hidden="true">
                        <ArrowUpRight size={26} />
                      </div>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="px-2.5 py-0.5 rounded-[8px] bg-white border border-[#ffad9b] text-[#212121] font-mono text-xs uppercase tracking-[0.02em]">
                      {project.category}
                    </span>
                    <span className="text-[#93939f] text-xs" aria-hidden="true">•</span>
                    <span className="font-mono text-xs uppercase tracking-[0.02em] text-[#616161]">{project.clientIndustry}</span>
                  </div>

                  <h3 id={`project-title-${project.id}`} className="section-heading text-3xl md:text-5xl text-[#212121] mb-4 group-hover:text-[#003c33] transition-colors">
                    <Link href={`/portfolio/${project.slug}`} className="hover:underline">
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-[#616161] text-base md:text-lg mb-6 leading-relaxed font-sans">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8 p-5 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd]">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <div className="text-2xl font-normal font-display text-[#212121] tabular-nums">{m.value}</div>
                        <div className="font-mono text-xs uppercase tracking-[0.02em] text-[#616161]">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-[8px] bg-white border border-[#d9d9dd] text-[#212121] text-xs font-mono">{tag}</span>
                    ))}
                  </div>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    aria-label={`Read full case study for ${project.title}`}
                    className="btn-primary text-xs inline-flex items-center gap-2 font-medium"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

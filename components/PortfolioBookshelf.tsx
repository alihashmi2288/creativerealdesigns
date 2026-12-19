"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Project } from "@/lib/projects";
import { EASE_OUT_QUINT, SPRING_APPLE } from "@/components/MotionPrimitives";

interface BookTheme {
  spineBg: string;
  spineFg: string;
  spineMuted: string;
  accentBar: string;
  coverBg: string;
  coverFg: string;
  coverMuted: string;
  coverBorder: string;
  pageEdge: string;
}

const BOOK_THEMES: BookTheme[] = [
  {
    spineBg: "#17171c",
    spineFg: "#ffffff",
    spineMuted: "#b4b4be",
    accentBar: "#ff7759",
    coverBg: "#17171c",
    coverFg: "#ffffff",
    coverMuted: "#c8c8d2",
    coverBorder: "#2d2d36",
    pageEdge: "#eeece7",
  },
  {
    spineBg: "#003c33",
    spineFg: "#ffffff",
    spineMuted: "#bdd5ce",
    accentBar: "#ffad9b",
    coverBg: "#003c33",
    coverFg: "#ffffff",
    coverMuted: "#d4e6e1",
    coverBorder: "#195d52",
    pageEdge: "#f2f0eb",
  },
  {
    spineBg: "#ffffff",
    spineFg: "#17171c",
    spineMuted: "#616161",
    accentBar: "#17171c",
    coverBg: "#ffffff",
    coverFg: "#17171c",
    coverMuted: "#616161",
    coverBorder: "#d9d9dd",
    pageEdge: "#e4e1d9",
  },
  {
    spineBg: "#ff7759",
    spineFg: "#17171c",
    spineMuted: "#3d1e17",
    accentBar: "#17171c",
    coverBg: "#ff7759",
    coverFg: "#17171c",
    coverMuted: "#3d1e17",
    coverBorder: "#e46246",
    pageEdge: "#f7f5f0",
  },
  {
    spineBg: "#064a40",
    spineFg: "#ffffff",
    spineMuted: "#c7dcd6",
    accentBar: "#ff7759",
    coverBg: "#064a40",
    coverFg: "#ffffff",
    coverMuted: "#d4e6e1",
    coverBorder: "#195d52",
    pageEdge: "#eeece7",
  },
];

interface PortfolioBookshelfProps {
  items: Project[];
}

export default function PortfolioBookshelf({ items }: PortfolioBookshelfProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const activeProject = items[activeIndex] || items[0];
  const activeTheme = BOOK_THEMES[activeIndex % BOOK_THEMES.length];

  return (
    <div className="rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: 3D Bookshelf Stage */}
        <div className="lg:col-span-7 flex flex-col justify-end min-w-0">
          <div className="flex items-center justify-between gap-4 mb-6 text-xs text-[#616161] font-sans">
            <span>Select a spine to pull out the project folio</span>
            <span className="font-mono tabular-nums text-[#17171c]">
              0{activeIndex + 1} / 0{items.length}
            </span>
          </div>

          <div className="cr-shelf-stage relative pt-6 pb-2">
            <div
              role="tablist"
              aria-label="Portfolio project folios"
              className="flex items-end justify-center sm:justify-start gap-2.5 sm:gap-3.5 min-h-[300px] sm:min-h-[350px] px-2 sm:px-4"
            >
              {items.map((project, idx) => {
                const isSelected = idx === activeIndex;
                const theme = BOOK_THEMES[idx % BOOK_THEMES.length];
                const volNum = `0${idx + 1}`;

                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Volume ${volNum}: ${project.title} (${project.category})`}
                    onClick={() => setActiveIndex(idx)}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : isSelected
                        ? { y: -12 }
                        : { y: 0 }
                    }
                    whileHover={
                      shouldReduceMotion || isSelected ? undefined : { y: -8 }
                    }
                    transition={SPRING_APPLE}
                    className={`relative shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[6px] transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isSelected
                        ? "w-[172px] sm:w-[228px] h-[272px] sm:h-[322px] z-20"
                        : "w-[40px] sm:w-[56px] h-[248px] sm:h-[296px] z-10"
                    }`}
                    style={{
                      transformStyle: "preserve-3d",
                      perspective: "900px",
                    }}
                  >
                    {isSelected ? (
                      /* Pulled-Out 3D Front Cover */
                      <motion.div
                        key={`cover-${project.id}`}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { rotateY: -62, opacity: 0.4, scale: 0.96 }
                        }
                        animate={{
                          rotateY: 0,
                          opacity: 1,
                          scale: 1,
                          transition: {
                            duration: shouldReduceMotion ? 0.16 : 0.42,
                            ease: EASE_OUT_QUINT,
                          },
                        }}
                        style={{
                          backgroundColor: theme.coverBg,
                          color: theme.coverFg,
                          borderColor: theme.coverBorder,
                          transformOrigin: "left center",
                          boxShadow:
                            "14px 18px 34px rgba(23,23,28,0.22), inset 10px 0 18px rgba(0,0,0,0.08)",
                        }}
                        className="relative w-full h-full rounded-r-[8px] rounded-l-[3px] border p-4 sm:p-5 flex flex-col justify-between text-left overflow-hidden"
                      >
                        {/* Book Binding Crease */}
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-black/18 via-white/10 to-transparent pointer-events-none"
                        />

                        {/* Right Page-Block Edge */}
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: theme.pageEdge }}
                          className="absolute right-0 top-1.5 bottom-1.5 w-[3px] rounded-r-[2px] opacity-80 pointer-events-none"
                        />

                        <div className="relative z-10">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span
                              style={{ color: theme.spineMuted }}
                              className="font-mono text-[11px] uppercase tracking-[0.06em]"
                            >
                              Vol. {volNum}
                            </span>
                            <span
                              style={{ backgroundColor: theme.accentBar }}
                              className="h-1.5 w-6 rounded-full"
                              aria-hidden="true"
                            />
                          </div>

                          <div
                            style={{ color: theme.coverFg }}
                            className="font-display text-lg sm:text-[22px] font-medium tracking-[-0.02em] leading-[1.12] mb-2"
                          >
                            {project.title}
                          </div>

                          <div
                            style={{ color: theme.coverMuted }}
                            className="font-sans text-[11px] sm:text-xs leading-snug line-clamp-3"
                          >
                            {project.clientIndustry}
                          </div>
                        </div>

                        <div className="relative z-10 pt-3 border-t border-current/15">
                          <div
                            style={{ color: theme.spineMuted }}
                            className="font-mono text-[11px] uppercase tracking-[0.04em] mb-1.5"
                          >
                            {project.category}
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              style={{
                                backgroundColor: theme.accentBar,
                                color:
                                  theme.accentBar === "#17171c"
                                    ? "#ffffff"
                                    : "#17171c",
                              }}
                              className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                            >
                              {project.tags[0]}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      /* Standing Vertical Book Spine */
                      <div
                        style={{
                          backgroundColor: theme.spineBg,
                          color: theme.spineFg,
                          borderColor: theme.coverBorder,
                          boxShadow:
                            "4px 8px 16px rgba(23,23,28,0.14), inset 2px 0 4px rgba(255,255,255,0.12), inset -2px 0 5px rgba(0,0,0,0.16)",
                        }}
                        className="relative w-full h-full rounded-[4px] border flex flex-col items-center justify-between py-3.5 px-1 overflow-hidden"
                      >
                        <span
                          style={{ backgroundColor: theme.accentBar }}
                          className="w-5 sm:w-7 h-1 rounded-full shrink-0"
                          aria-hidden="true"
                        />

                        <span
                          style={{ writingMode: "vertical-rl" }}
                          className="rotate-180 font-display text-xs sm:text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap truncate max-h-[168px] sm:max-h-[206px]"
                        >
                          {project.title}
                        </span>

                        <span
                          style={{ color: theme.spineMuted }}
                          className="font-mono text-[11px] tabular-nums shrink-0"
                        >
                          {volNum}
                        </span>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Crisp Architectural Obsidian Shelf Ledge */}
            <div
              aria-hidden="true"
              className="w-full h-3.5 rounded-[4px] bg-[#17171c] shadow-[0_14px_26px_rgba(23,23,28,0.2)]"
            />
          </div>
        </div>

        {/* Right: Active Portfolio Folio Details */}
        <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#d9d9dd] min-h-[260px] flex flex-col justify-between">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProject.id}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
              }
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.28, ease: EASE_OUT_QUINT },
              }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: 0.16, ease: EASE_OUT_QUINT },
              }}
            >
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.04em] px-2.5 py-1 rounded-full bg-white text-[#17171c] border border-[#d9d9dd]">
                  <span
                    className="size-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: activeTheme.accentBar }}
                    aria-hidden="true"
                  />
                  {activeProject.category}
                </span>
                <span className="font-sans text-xs text-[#616161]">
                  {activeProject.clientIndustry}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#17171c] mb-3 leading-tight">
                {activeProject.title}
              </h3>

              <p className="font-sans text-sm sm:text-[15px] text-[#616161] leading-relaxed mb-5">
                {activeProject.description}
              </p>

              <ul className="space-y-2 mb-6 pt-4 border-t border-[#d9d9dd]">
                {activeProject.deliverables.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm font-sans text-[#212121]"
                  >
                    <span
                      className="size-4 rounded-full bg-[#003c33] text-white flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/portfolio/${activeProject.slug}`}
                  prefetch={false}
                  className="btn-primary text-xs sm:text-sm px-6 py-3 min-h-[44px] inline-flex items-center gap-2"
                >
                  <span>View Portfolio Project</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

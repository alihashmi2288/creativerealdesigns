"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/lib/projects";
import {
  playBookPull,
  playBookShelve,
  playSpineHover,
} from "@/lib/book-sounds";
import {
  EASE_OUT_QUINT,
  SPRING_APPLE,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";

const SOUND_PREF_KEY = "crd_bookshelf_sound";

interface BookTheme {
  spineBg: string;
  spineFg: string;
  spineMuted: string;
  accentBar: string;
  spineBorder: string;
}

const BOOK_THEMES: BookTheme[] = [
  {
    spineBg: "#17171c",
    spineFg: "#ffffff",
    spineMuted: "#b4b4be",
    accentBar: "#ff7759",
    spineBorder: "#2d2d36",
  },
  {
    spineBg: "#003c33",
    spineFg: "#ffffff",
    spineMuted: "#bdd5ce",
    accentBar: "#ffad9b",
    spineBorder: "#195d52",
  },
  {
    spineBg: "#ffffff",
    spineFg: "#17171c",
    spineMuted: "#616161",
    accentBar: "#17171c",
    spineBorder: "#d9d9dd",
  },
  {
    spineBg: "#ff7759",
    spineFg: "#17171c",
    spineMuted: "#3d1e17",
    accentBar: "#17171c",
    spineBorder: "#e46246",
  },
  {
    spineBg: "#064a40",
    spineFg: "#ffffff",
    spineMuted: "#c7dcd6",
    accentBar: "#ff7759",
    spineBorder: "#195d52",
  },
];

interface PortfolioBookshelfProps {
  items: Project[];
}

export default function PortfolioBookshelf({ items }: PortfolioBookshelfProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const shouldReduceMotion = useHydratedReducedMotion();
  const touchStartXRef = useRef<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SOUND_PREF_KEY);
      if (saved === "off") setSoundEnabled(false);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_PREF_KEY, next ? "on" : "off");
      } catch {
        // Ignore storage errors.
      }
      if (next) playSpineHover(true);
      return next;
    });
  };

  const activeProject = items[activeIndex] || items[0];
  const activeTheme = BOOK_THEMES[activeIndex % BOOK_THEMES.length];

  const selectIndex = useCallback(
    (nextIndex: number, moveFocus = false) => {
      const clamped = (nextIndex + items.length) % items.length;
      if (clamped !== activeIndex) {
        playBookPull(soundEnabled);
        setActiveIndex(clamped);
      } else {
        playBookShelve(soundEnabled);
      }
      if (moveFocus) {
        tabRefs.current[clamped]?.focus();
      }
    },
    [activeIndex, items.length, soundEnabled]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectIndex(activeIndex + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectIndex(activeIndex - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectIndex(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectIndex(items.length - 1, true);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 40) {
      selectIndex(delta < 0 ? activeIndex + 1 : activeIndex - 1, false);
    }
  };

  if (!activeProject) return null;

  return (
    <div className="rounded-[16px] bg-[#eeece7] border border-[#d9d9dd] p-5 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Realistic 3D Hardcover Bookshelf Stage */}
        <div
          className="lg:col-span-7 flex flex-col justify-end min-w-0"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Shelf Header Controls */}
          <div className="flex items-center justify-between gap-3 mb-6 text-xs text-[#616161] font-sans">
            <span className="truncate">
              Pick a project
            </span>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundEnabled}
                aria-label={
                  soundEnabled ? "Mute bookshelf sound" : "Enable bookshelf sound"
                }
                title={soundEnabled ? "Sound on" : "Sound muted"}
                className="inline-flex items-center gap-1.5 px-3 min-h-8 rounded-full bg-white border border-[#d9d9dd] hover:border-[#17171c] text-[11px] font-mono text-[#212121] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
              >
                {soundEnabled ? (
                  <Volume2 size={12} aria-hidden="true" />
                ) : (
                  <VolumeX size={12} aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {soundEnabled ? "Sound" : "Muted"}
                </span>
              </button>
              <span className="font-mono tabular-nums text-[#17171c]">
                0{activeIndex + 1} / 0{items.length}
              </span>
            </div>
          </div>

          <div className="cr-shelf-stage @container relative pt-4 sm:pt-6 pb-2">
            <div
              role="tablist"
              aria-label="Featured portfolio project folios"
              onKeyDown={handleKeyDown}
              className="flex items-end justify-center gap-[min(13px,2cqw)] min-h-[calc(min(420px,71.4cqw)+24px)]"
            >
              {items.map((project, idx) => {
                const isSelected = idx === activeIndex;
                const theme = BOOK_THEMES[idx % BOOK_THEMES.length];
                const volNum = `0${idx + 1}`;
                const coverSrc = project.coverImage || project.image;

                return (
                  <motion.button
                    key={project.id}
                    layout={!shouldReduceMotion}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-label={`Volume ${volNum}: ${project.title} (${project.category})`}
                    onClick={() => selectIndex(idx, false)}
                    onMouseEnter={() => {
                      if (!isSelected) playSpineHover(soundEnabled);
                    }}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : isSelected
                          ? { y: -10 }
                          : { y: 0 }
                    }
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : isSelected
                          ? { y: -14 }
                          : { y: -8 }
                    }
                    transition={SPRING_APPLE}
                    className={`relative shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[6px] ${
                      isSelected
                        ? "w-[min(300px,51cqw)] h-[min(420px,71.4cqw)] z-20"
                        : "w-[min(72px,9.6cqw)] h-[min(365px,62cqw)] z-10"
                    }`}
                    style={{
                      transformStyle: "preserve-3d",
                      perspective: "1100px",
                    }}
                  >
                    {isSelected ? (
                      /* Pulled-Out Full-Bleed Hardcover Book */
                      <motion.div
                        key={`cover-${project.id}`}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { rotateY: -54, opacity: 0.5, scale: 0.96 }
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
                          transformOrigin: "left center",
                          boxShadow:
                            "18px 22px 38px rgba(23,23,28,0.26), 4px 6px 14px rgba(23,23,28,0.14)",
                        }}
                        className="relative w-full h-full rounded-r-[9px] rounded-l-[3px] overflow-hidden bg-white ring-1 ring-black/14"
                      >
                        {/* 100% Full-Bleed Portrait Website Cover Art */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={coverSrc}
                          alt={`${project.title} hardcover preview`}
                          className="absolute inset-0 w-full h-full object-cover object-top select-none"
                          draggable={false}
                          loading="eager"
                        />

                        {/* Jacket band: covers the line of text each screenshot cuts through */}
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundColor: theme.spineBg,
                            color: theme.spineFg,
                          }}
                          className="absolute inset-x-0 bottom-0 flex h-[13%] items-center pl-7 pr-4 text-left font-display text-[12px] sm:text-[14px] font-medium tracking-[-0.01em]"
                        >
                          <span className="truncate">{project.title}</span>
                        </span>

                        {/* Realistic Left Hardcover Spine Hinge & Cloth Crease */}
                        <span
                          aria-hidden="true"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(0,0,0,0.34) 0%, rgba(255,255,255,0.28) 14%, rgba(0,0,0,0.18) 28%, rgba(255,255,255,0.14) 38%, rgba(0,0,0,0.04) 55%, transparent 100%)",
                          }}
                          className="absolute left-0 top-0 bottom-0 w-5 pointer-events-none z-10"
                        />

                        {/* Subtle Matte-Satin Book Jacket Specular Sheen */}
                        <span
                          aria-hidden="true"
                          style={{
                            background:
                              "linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 34%, transparent 56%, rgba(0,0,0,0.07) 100%)",
                          }}
                          className="absolute inset-0 pointer-events-none z-10"
                        />

                        {/* Top & Bottom Subtle Board Edge Definition */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-r-[9px] rounded-l-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(0,0,0,0.18)] pointer-events-none z-20"
                        />

                        {/* Layered Right Paper Page-Block Edge */}
                        <span
                          aria-hidden="true"
                          style={{
                            background:
                              "repeating-linear-gradient(90deg, #f5f3ee 0px, #f5f3ee 1px, #dcd8cf 1px, #dcd8cf 2px)",
                            boxShadow: "inset 1px 0 2px rgba(0,0,0,0.18)",
                          }}
                          className="absolute right-0 top-[3px] bottom-[3px] w-[5px] rounded-r-[2px] pointer-events-none z-20"
                        />
                      </motion.div>
                    ) : (
                      /* Standing Vertical Hardcover Spine */
                      <div
                        style={{
                          backgroundColor: theme.spineBg,
                          color: theme.spineFg,
                          borderColor: theme.spineBorder,
                          boxShadow:
                            "5px 10px 18px rgba(23,23,28,0.16), inset 3px 0 5px rgba(255,255,255,0.14), inset -3px 0 6px rgba(0,0,0,0.18)",
                        }}
                        className="relative w-full h-full rounded-[4px] border flex flex-col items-center justify-between py-3.5 px-1 overflow-hidden"
                      >
                        <span
                          style={{ backgroundColor: theme.accentBar }}
                          className="w-4 sm:w-7 h-1 rounded-full shrink-0"
                          aria-hidden="true"
                        />

                        <span
                          style={{ writingMode: "vertical-rl" }}
                          className="rotate-180 font-display text-[11px] sm:text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap truncate max-h-[70%]"
                        >
                          {project.title.split(" / ")[0]}
                        </span>

                        <span
                          style={{ color: theme.spineMuted }}
                          className="font-mono text-[10px] sm:text-[11px] tabular-nums shrink-0"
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
              className="w-full h-3.5 rounded-[4px] bg-[#17171c] shadow-[0_14px_26px_rgba(23,23,28,0.22)]"
            />
          </div>
        </div>

        {/* Right: Active Portfolio Folio Details */}
        <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#d9d9dd] min-h-[270px] flex flex-col justify-between">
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
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.04em] px-2.5 py-1 rounded-full bg-white text-[#17171c] border border-[#d9d9dd]">
                  <span
                    className="size-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: activeTheme.accentBar }}
                    aria-hidden="true"
                  />
                  {activeProject.badge}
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

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/portfolio/${activeProject.slug}`}
                  prefetch={false}
                  className="btn-primary text-xs sm:text-sm px-6 py-3 min-h-[44px] inline-flex items-center gap-2"
                >
                  <span>View project details</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-outline text-xs sm:text-sm px-5 py-3 min-h-[44px] inline-flex items-center gap-1.5"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

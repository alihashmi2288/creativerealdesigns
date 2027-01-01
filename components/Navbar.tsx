"use client";

import { useState, useEffect, useLayoutEffect, useRef, useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  ChevronDown,
  Clapperboard,
  Globe,
  Megaphone,
  Menu,
  MessageCircle,
  Palette,
  Search,
  Share2,
  Smartphone,
  Workflow,
  Wrench,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  EASE_OUT_QUINT,
  SPRING_SNAPPY,
  useHydratedReducedMotion,
} from "@/components/MotionPrimitives";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ProposalDialog from "@/components/ProposalDialog";
import BrandLogo from "@/components/BrandLogo";
import { SocialIconButtonRow } from "@/components/SocialIcons";
import {
  CORE_SERVICES_NAV,
  GROWTH_SERVICES,
  getGrowthServiceHref,
  type GrowthServiceIconId,
} from "@/lib/growth-services";
import { AI_PAGE_HREF, AI_SERVICES, type AiService } from "@/lib/ai-services";
import {
  playMenuOpen,
  playNavTap,
  playRowHoverTick,
  playSoftDetent,
} from "@/lib/book-sounds";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Packages", href: "/packages" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About Agency", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

function CoreNavIcon({ id }: { id: string }) {
  switch (id) {
    case "websites":
      return <Globe size={15} strokeWidth={1.8} aria-hidden="true" />;
    case "mobile-apps":
      return <Smartphone size={15} strokeWidth={1.8} aria-hidden="true" />;
    case "seo":
    default:
      return <Search size={15} strokeWidth={1.8} aria-hidden="true" />;
  }
}

function GrowthNavIcon({ icon }: { icon: GrowthServiceIconId }) {
  switch (icon) {
    case "paid-ads":
      return <Megaphone size={15} strokeWidth={1.8} aria-hidden="true" />;
    case "social-media":
      return <Share2 size={15} strokeWidth={1.8} aria-hidden="true" />;
    case "animation":
      return <Clapperboard size={15} strokeWidth={1.8} aria-hidden="true" />;
    case "brand-identity":
      return <Palette size={15} strokeWidth={1.8} aria-hidden="true" />;
  }
}

const AI_ICONS: Record<AiService["id"], typeof Bot> = {
  chatbots: MessageCircle,
  agents: CalendarCheck,
  automation: Workflow,
  assistants: Bot,
  "app-repair": Wrench,
};

function AiNavIcon({ id }: { id: AiService["id"] }) {
  const Icon = AI_ICONS[id];
  return <Icon size={15} strokeWidth={1.8} aria-hidden="true" />;
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hoveredCoreId, setHoveredCoreId] = useState<string | null>(null);
  const [hoveredGrowthSlug, setHoveredGrowthSlug] = useState<string | null>(
    null
  );

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const servicesMenuId = useId();
  const coreHoverId = useId();
  const growthHoverId = useId();
  const shouldReduceMotion = useHydratedReducedMotion();

  const isServicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  // Close menus when route changes
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The three-column menu is centred on the page, not on the Services button,
  // so it never runs off the left edge on smaller laptops.
  useLayoutEffect(() => {
    if (!servicesOpen) return;
    const place = () => {
      const anchor = dropdownRef.current;
      const menu = menuRef.current;
      if (!anchor || !menu) return;
      const left =
        (document.documentElement.clientWidth - menu.offsetWidth) / 2 -
        anchor.getBoundingClientRect().left;
      menu.style.left = `${left}px`;
      menu.style.transformOrigin = `${anchor.offsetWidth / 2 - left}px top`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [servicesOpen]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!servicesOpen) {
      setHoveredCoreId(null);
      setHoveredGrowthSlug(null);
      return;
    }
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        playSoftDetent(0.88);
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!servicesOpen) {
      hoverOpenedAtRef.current = Date.now();
      setServicesOpen(true);
      playMenuOpen(true);
    }
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  return (
    <header
      className={`fixed inset-x-0 w-full z-[100] px-4 sm:px-8 pointer-events-none transition-[top] duration-200 ease-[var(--ease-out)] ${
        isScrolled ? "top-3" : "top-11"
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className={`cr-nav-shell pointer-events-auto max-w-6xl mx-auto px-5 sm:px-7 h-16 sm:h-18 flex justify-between items-center rounded-[32px] bg-white border transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] ${
          isScrolled
            ? "border-[#c8c8ce] shadow-[0_8px_28px_rgba(23,23,28,0.08)]"
            : "border-[#d9d9dd] shadow-[0_2px_10px_rgba(23,23,28,0.04)]"
        }`}
      >
        <Link
          href="/"
          prefetch={false}
          className="cr-logo-trigger flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-full px-1 py-1 transition-opacity duration-150 hover:opacity-90"
          aria-label="Creative Realm Homepage"
        >
          <BrandLogo
            variant="default"
            size="md"
            accentClassName="text-[#ff7759]"
          />
        </Link>

        {/* Desktop Links + Three-Group Services Dropdown */}
        <div className="hidden lg:flex gap-1 items-center">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.name}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls={servicesMenuId}
                    aria-haspopup="true"
                    onClick={() => {
                      if (
                        servicesOpen &&
                        Date.now() - hoverOpenedAtRef.current < 450
                      ) {
                        playMenuOpen(false);
                        return;
                      }
                      if (servicesOpen) {
                        playSoftDetent(0.88);
                        setServicesOpen(false);
                      } else {
                        playMenuOpen(false);
                        setServicesOpen(true);
                      }
                    }}
                    className={`relative px-3.5 lg:px-4 py-2 rounded-[32px] font-sans text-xs font-medium transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                      servicesOpen
                        ? "bg-[#17171c] text-white"
                        : isServicesActive
                          ? "text-[#17171c]"
                          : "text-[#616161] hover:text-[#17171c]"
                    }`}
                  >
                    {isServicesActive && !servicesOpen && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={
                          shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                        }
                        className="absolute inset-0 rounded-[32px] bg-[#eeece7] z-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                    <ChevronDown
                      size={13}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className={`relative z-10 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        servicesOpen
                          ? "rotate-180 text-[#ff7759]"
                          : "rotate-0"
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        id={servicesMenuId}
                        ref={menuRef}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -8, scale: 0.965 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -6, scale: 0.975 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0.08 : 0.18,
                          ease: EASE_OUT_QUINT,
                        }}
                        className="absolute top-full pt-3.5 z-[120]"
                      >
                        <div className="w-[980px] max-w-[calc(100vw-48px)] rounded-[22px] bg-[#17171c] border border-white/12 shadow-[0_28px_72px_rgba(10,10,14,0.38),0_8px_20px_rgba(10,10,14,0.2)] overflow-hidden">
                          {/* Subtle Architectural Top Accent Bar */}
                          <div
                            aria-hidden="true"
                            className="h-[2px] w-full grid grid-cols-3"
                          >
                            <span className="bg-[#ffad9b]/70" />
                            <span className="bg-[#ff7759]" />
                            <span className="bg-[#ffad9b]" />
                          </div>

                          <div className="grid grid-cols-3">
                            {/* Column 1: CORE SERVICES — Deep Forest Green Authority Canvas */}
                            <div
                              onMouseLeave={() => setHoveredCoreId(null)}
                              className="p-5 bg-[#003c33] border-r border-[#195d52] flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-4 px-2">
                                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#ffad9b] font-medium">
                                    Core Services
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full bg-white text-[#17171c] font-mono text-[11px] font-medium uppercase tracking-[0.05em]">
                                    Primary
                                  </span>
                                </div>

                                <ul className="space-y-1">
                                  {CORE_SERVICES_NAV.map((item, idx) => {
                                    const isHovered = hoveredCoreId === item.id;
                                    return (
                                      <li key={item.id} className="relative">
                                        {isHovered && !shouldReduceMotion && (
                                          <motion.span
                                            layoutId={`nav-core-${coreHoverId}`}
                                            transition={SPRING_SNAPPY}
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 rounded-[12px] bg-[#0a5a4e] border border-[#ffad9b]/30 z-0"
                                          />
                                        )}
                                        <Link
                                          href={item.href}
                                          prefetch={false}
                                          onMouseEnter={() => {
                                            if (hoveredCoreId !== item.id) {
                                              setHoveredCoreId(item.id);
                                              playRowHoverTick(idx);
                                            }
                                          }}
                                          onClick={() => {
                                            playNavTap();
                                            setServicesOpen(false);
                                          }}
                                          className="group relative z-10 flex items-start gap-3 px-2.5 py-2.5 rounded-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                                        >
                                          <span
                                            className={`mt-0.5 size-8 rounded-[9px] flex items-center justify-center shrink-0 border transition-colors duration-150 ${
                                              isHovered
                                                ? "bg-[#ff7759] border-[#ff7759] text-[#17171c]"
                                                : "bg-[#064a40] border-[#195d52] text-[#ffad9b]"
                                            }`}
                                          >
                                            <CoreNavIcon id={item.id} />
                                          </span>

                                          <span className="flex-1 min-w-0">
                                            <span className="flex items-center justify-between gap-2">
                                              <span className="text-[13.5px] font-medium text-white leading-tight">
                                                {item.title}
                                              </span>
                                              <ArrowUpRight
                                                size={13}
                                                aria-hidden="true"
                                                className={`shrink-0 transition-[opacity,transform] duration-150 ${
                                                  isHovered
                                                    ? "opacity-100 translate-x-0 text-[#ffad9b]"
                                                    : "opacity-0 -translate-x-1 text-[#ffad9b]"
                                                }`}
                                              />
                                            </span>
                                            <span className="block text-[11.5px] text-[#c5ded7] leading-snug mt-0.5">
                                              {item.shortDesc}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>

                              <div className="mt-4 pt-3.5 border-t border-[#195d52] px-2">
                                <Link
                                  href="/services"
                                  prefetch={false}
                                  onClick={() => {
                                    playNavTap();
                                    setServicesOpen(false);
                                  }}
                                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-[#ffad9b] transition-colors"
                                >
                                  <span>Explore all core services</span>
                                  <ArrowRight
                                    size={13}
                                    aria-hidden="true"
                                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                                  />
                                </Link>
                              </div>
                            </div>

                            {/* Column 2: GROWTH SERVICES — Deep Obsidian Canvas */}
                            <div
                              onMouseLeave={() => setHoveredGrowthSlug(null)}
                              className="p-5 bg-[#17171c] flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-4 px-2">
                                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-coral-ink font-medium">
                                    Growth Services
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full bg-white/8 border border-white/12 text-[#c8c8d2] font-mono text-[11px] uppercase tracking-[0.05em]">
                                    After Launch
                                  </span>
                                </div>

                                <ul className="space-y-1">
                                  {GROWTH_SERVICES.map((service, idx) => {
                                    const href = getGrowthServiceHref(service);
                                    const isCurrent =
                                      pathname === `/services/${service.slug}`;
                                    const isHovered =
                                      hoveredGrowthSlug === service.slug;

                                    return (
                                      <li
                                        key={service.slug}
                                        className="relative"
                                      >
                                        {(isHovered || isCurrent) &&
                                          !shouldReduceMotion && (
                                            <motion.span
                                              layoutId={`nav-growth-${growthHoverId}`}
                                              transition={SPRING_SNAPPY}
                                              aria-hidden="true"
                                              className="pointer-events-none absolute inset-0 rounded-[12px] bg-white/[0.08] border border-white/14 z-0"
                                            />
                                          )}
                                        <Link
                                          href={href}
                                          prefetch={false}
                                          onMouseEnter={() => {
                                            if (
                                              hoveredGrowthSlug !== service.slug
                                            ) {
                                              setHoveredGrowthSlug(
                                                service.slug
                                              );
                                              playRowHoverTick(idx + 2);
                                            }
                                          }}
                                          onClick={() => {
                                            playNavTap();
                                            setServicesOpen(false);
                                          }}
                                          className="group relative z-10 flex items-start gap-3 px-2.5 py-2.5 rounded-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                                        >
                                          <span
                                            className={`mt-0.5 size-8 rounded-[9px] flex items-center justify-center shrink-0 border transition-colors duration-150 ${
                                              isHovered || isCurrent
                                                ? "bg-[#ff7759] border-[#ff7759] text-[#17171c]"
                                                : "bg-[#23232a] border-white/10 text-[#ffad9b]"
                                            }`}
                                          >
                                            <GrowthNavIcon
                                              icon={service.icon}
                                            />
                                          </span>

                                          <span className="flex-1 min-w-0">
                                            <span className="flex items-center justify-between gap-2">
                                              <span className="text-[13.5px] font-medium text-white leading-tight">
                                                {service.title}
                                              </span>
                                              {service.pageReady ? (
                                                <ArrowUpRight
                                                  size={13}
                                                  aria-hidden="true"
                                                  className={`shrink-0 transition-[opacity,transform] duration-150 ${
                                                    isHovered || isCurrent
                                                      ? "opacity-100 translate-x-0 text-[#ff7759]"
                                                      : "opacity-0 -translate-x-1 text-[#ff7759]"
                                                  }`}
                                                />
                                              ) : (
                                                <span className="font-mono text-[11px] uppercase text-[#a9a9b5] bg-white/[0.06] border border-white/10 px-1.5 py-0.5 rounded-full shrink-0">
                                                  Inquire
                                                </span>
                                              )}
                                            </span>
                                            <span className="block text-[11.5px] text-[#a9a9b5] leading-snug mt-0.5">
                                              {service.navDesc}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>

                              <div className="mt-4 pt-3.5 border-t border-white/10 px-2 flex items-center justify-between gap-2">
                                <Link
                                  href="/#growth-services"
                                  prefetch={false}
                                  onClick={() => {
                                    playNavTap();
                                    setServicesOpen(false);
                                  }}
                                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#d4d4dc] hover:text-[#ff7759] transition-colors"
                                >
                                  <span>How Growth supports Core</span>
                                  <ArrowRight
                                    size={13}
                                    aria-hidden="true"
                                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                                  />
                                </Link>
                              </div>
                            </div>

                            {/* Column 3: AI SERVICES, light stone canvas */}
                            <div className="p-5 bg-[#eeece7] flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-4 px-2">
                                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#a33a24] font-medium">
                                    AI Services
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[11px] uppercase tracking-[0.05em]">
                                    Live demos
                                  </span>
                                </div>

                                <ul className="space-y-1">
                                  {AI_SERVICES.map((service, idx) => (
                                    <li key={service.id}>
                                      <Link
                                        href={`${AI_PAGE_HREF}#${service.id}`}
                                        prefetch={false}
                                        onMouseEnter={() => playRowHoverTick(idx + 4)}
                                        onClick={() => {
                                          playNavTap();
                                          setServicesOpen(false);
                                        }}
                                        className="group flex items-start gap-3 px-2.5 py-2.5 rounded-[12px] transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17171c]"
                                      >
                                        <span className="mt-0.5 size-8 rounded-[9px] flex items-center justify-center shrink-0 border border-[#d3d0c8] bg-white text-[#003c33] transition-colors duration-150 group-hover:bg-[#ff7759] group-hover:border-[#ff7759] group-hover:text-[#17171c]">
                                          <AiNavIcon id={service.id} />
                                        </span>
                                        <span className="flex-1 min-w-0">
                                          <span className="block text-[13.5px] font-medium text-[#17171c] leading-tight">
                                            {service.title}
                                          </span>
                                          <span className="block text-[11.5px] text-[#55555e] leading-snug mt-0.5">
                                            {service.navDesc}
                                          </span>
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="mt-4 pt-3.5 border-t border-[#d3d0c8] px-2">
                                <Link
                                  href={`${AI_PAGE_HREF}#products`}
                                  prefetch={false}
                                  onClick={() => {
                                    playNavTap();
                                    setServicesOpen(false);
                                  }}
                                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#17171c] hover:text-[#003c33] transition-colors"
                                >
                                  <span>Try the 12 products</span>
                                  <ArrowRight
                                    size={13}
                                    aria-hidden="true"
                                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                                  />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                prefetch={false}
                onClick={() => {
                  if (!isActive) playNavTap();
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3 lg:px-4 py-2 rounded-[32px] font-sans text-xs font-medium transition-colors duration-150 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                  isActive
                    ? "text-[#17171c]"
                    : "text-[#616161] hover:text-[#17171c]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                    }
                    className="absolute inset-0 rounded-[32px] bg-[#eeece7] z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <ProposalDialog>
            <button
              type="button"
              aria-label="Book a free call with Creative Realm"
              className="btn-primary hidden sm:inline-flex text-xs py-2.5 px-5 font-medium cursor-pointer"
            >
              <span>Book a free call</span>
            </button>
          </ProposalDialog>

          <Sheet
            open={isOpen}
            onOpenChange={(next) => {
              playNavTap();
              setIsOpen(next);
            }}
          >
            <SheetTrigger asChild>
              <button
                className="lg:hidden text-[#212121] p-2.5 size-11 min-h-[44px] min-w-[44px] rounded-full bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-95 cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="bg-white border-l border-[#d9d9dd] text-[#212121] w-full sm:max-w-md p-6 sm:p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex flex-col gap-6 pt-6">
                <SheetHeader className="text-left">
                  <SheetTitle className="sr-only">
                    Creative Realm Navigation
                  </SheetTitle>
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="inline-block py-1"
                  >
                    <BrandLogo
                      variant="default"
                      size="md"
                      accentClassName="text-[#ff7759]"
                    />
                  </Link>
                </SheetHeader>

                <nav
                  aria-label="Mobile Navigation"
                  className="flex flex-col gap-2 mt-1"
                >
                  {navLinks.map((link) => {
                    if (link.hasDropdown) {
                      return (
                        <div
                          key={link.name}
                          className="border-b border-[#d9d9dd] pb-2.5"
                        >
                          <button
                            type="button"
                            aria-expanded={mobileServicesOpen}
                            onClick={() => {
                              if (mobileServicesOpen) {
                                playSoftDetent(0.9);
                                setMobileServicesOpen(false);
                              } else {
                                playMenuOpen(false);
                                setMobileServicesOpen(true);
                              }
                            }}
                            className={`w-full flex items-center justify-between text-2xl font-normal font-display tracking-[-0.02em] py-2 cursor-pointer ${
                              isServicesActive || mobileServicesOpen
                                ? "text-[#ff7759]"
                                : "text-[#212121]"
                            }`}
                          >
                            <span>Services</span>
                            <ChevronDown
                              size={18}
                              aria-hidden="true"
                              className={`transition-transform duration-200 ${
                                mobileServicesOpen ? "rotate-180" : "rotate-0"
                              }`}
                            />
                          </button>

                          {mobileServicesOpen && (
                            <div className="mt-2.5 mb-2 space-y-3">
                              {/* Dark Deep Forest Green Core Panel */}
                              <div className="rounded-[14px] bg-[#003c33] border border-[#195d52] p-4 text-white">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ffad9b]">
                                    Core Services
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-white text-[#17171c] font-mono text-[11px] uppercase">
                                    Primary
                                  </span>
                                </div>
                                <div className="flex flex-col">
                                  {CORE_SERVICES_NAV.map((item) => (
                                    <Link
                                      key={item.id}
                                      href={item.href}
                                      prefetch={false}
                                      onClick={() => {
                                        playNavTap();
                                        setIsOpen(false);
                                      }}
                                      className="py-2 text-sm text-white/95 hover:text-[#ffad9b] font-sans flex items-center gap-2.5"
                                    >
                                      <span className="text-[#ffad9b]">
                                        <CoreNavIcon id={item.id} />
                                      </span>
                                      <span>{item.title}</span>
                                    </Link>
                                  ))}
                                  <Link
                                    href="/services"
                                    prefetch={false}
                                    onClick={() => {
                                      playNavTap();
                                      setIsOpen(false);
                                    }}
                                    className="mt-2 pt-2 border-t border-[#195d52] py-1.5 text-xs font-medium text-[#ffad9b] inline-flex items-center gap-1.5"
                                  >
                                    <span>All Core Services</span>
                                    <ArrowRight size={12} aria-hidden="true" />
                                  </Link>
                                </div>
                              </div>

                              {/* Dark Obsidian Growth Panel */}
                              <div className="rounded-[14px] bg-[#17171c] border border-white/10 p-4 text-white">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-coral-ink">
                                    Growth Services
                                  </span>
                                  <span className="font-mono text-[11px] text-[#a9a9b5]">
                                    After Launch
                                  </span>
                                </div>
                                <div className="flex flex-col">
                                  {GROWTH_SERVICES.map((service) => (
                                    <Link
                                      key={service.slug}
                                      href={getGrowthServiceHref(service)}
                                      prefetch={false}
                                      onClick={() => {
                                        playNavTap();
                                        setIsOpen(false);
                                      }}
                                      className="py-2 text-sm text-white/95 hover:text-[#ff7759] font-sans flex items-center gap-2.5"
                                    >
                                      <span className="text-[#ff7759]">
                                        <GrowthNavIcon icon={service.icon} />
                                      </span>
                                      <span>{service.title}</span>
                                    </Link>
                                  ))}
                                </div>
                              </div>

                              {/* Light AI panel */}
                              <div className="rounded-[14px] bg-[#eeece7] border border-[#d9d9dd] p-4 text-[#17171c]">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#a33a24]">
                                    AI Services
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-[#003c33] text-white font-mono text-[11px] uppercase">
                                    Live demos
                                  </span>
                                </div>
                                <div className="flex flex-col">
                                  {AI_SERVICES.map((service) => (
                                    <Link
                                      key={service.id}
                                      href={`${AI_PAGE_HREF}#${service.id}`}
                                      prefetch={false}
                                      onClick={() => {
                                        playNavTap();
                                        setIsOpen(false);
                                      }}
                                      className="py-2 text-sm hover:text-[#003c33] font-sans flex items-center gap-2.5"
                                    >
                                      <span className="text-[#003c33]">
                                        <AiNavIcon id={service.id} />
                                      </span>
                                      <span>{service.title}</span>
                                    </Link>
                                  ))}
                                  <Link
                                    href={`${AI_PAGE_HREF}#products`}
                                    prefetch={false}
                                    onClick={() => {
                                      playNavTap();
                                      setIsOpen(false);
                                    }}
                                    className="mt-2 pt-2 border-t border-[#d3d0c8] py-1.5 text-xs font-medium text-[#003c33] inline-flex items-center gap-1.5"
                                  >
                                    <span>Try the 12 products</span>
                                    <ArrowRight size={12} aria-hidden="true" />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        prefetch={false}
                        onClick={() => {
                          playNavTap();
                          setIsOpen(false);
                        }}
                        aria-current={isActive ? "page" : undefined}
                        className={`text-2xl font-normal font-display tracking-[-0.02em] transition-colors py-2 border-b border-[#d9d9dd] ${
                          isActive
                            ? "text-[#ff7759]"
                            : "text-[#212121] hover:text-[#ff7759]"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-8 mt-6 border-t border-[#d9d9dd] flex flex-col gap-4">
                <ProposalDialog triggerClassName="w-full text-center text-xs font-medium block">
                  <button
                    type="button"
                    className="btn-primary w-full min-h-[44px] text-xs font-medium cursor-pointer"
                  >
                    Book a free call
                  </button>
                </ProposalDialog>

                <div className="flex flex-wrap gap-4 text-[#616161] font-sans text-xs pt-2">
                  <a
                    href="mailto:hello@creativerealmdesigns.com"
                    className="hover:text-[#212121] min-h-[44px] flex items-center"
                  >
                    hello@creativerealmdesigns.com
                  </a>
                </div>

                <div className="pt-2">
                  <div className="font-mono text-[11px] uppercase tracking-[0.02em] text-[#616161] mb-2.5">
                    Official Studio Channels
                  </div>
                  <SocialIconButtonRow
                    className="flex gap-2.5"
                    buttonClassName="size-10 min-h-[40px] min-w-[40px] rounded-full bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center text-[#212121] hover:border-[#17171c] hover:bg-white transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

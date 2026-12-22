"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/components/MotionPrimitives";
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
import { playNavTap } from "@/lib/book-sounds";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Packages", href: "/packages" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About Agency", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          <BrandLogo variant="default" size="md" accentClassName="text-[#ff7759]" />
        </Link>
        
        <div className="hidden md:flex gap-0.5 lg:gap-1 items-center">
          {navLinks.map((link) => {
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
                    transition={SPRING_SNAPPY}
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
              aria-label="Start a Project: Inquire with Creative Realm"
              className="btn-primary hidden sm:inline-flex text-xs py-2.5 px-5 font-medium cursor-pointer"
            >
              <span>Start a Project</span>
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
                className="md:hidden text-[#212121] p-2.5 size-11 min-h-[44px] min-w-[44px] rounded-full bg-[#eeece7] border border-[#d9d9dd] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-95 cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="bg-white border-l border-[#d9d9dd] text-[#212121] w-full sm:max-w-md p-8 flex flex-col justify-between">
              <div className="flex flex-col gap-8 pt-8">
                <SheetHeader className="text-left">
                  <SheetTitle className="sr-only">
                    Creative Realm Navigation
                  </SheetTitle>
                  <Link href="/" onClick={() => setIsOpen(false)} className="inline-block py-1">
                    <BrandLogo variant="default" size="md" accentClassName="text-[#ff7759]" />
                  </Link>
                </SheetHeader>

                <nav aria-label="Mobile Navigation" className="flex flex-col gap-3 mt-2">
                  {navLinks.map((link) => {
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
                          isActive ? "text-[#ff7759]" : "text-[#212121] hover:text-[#ff7759]"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-8 border-t border-[#d9d9dd] flex flex-col gap-4">
                <ProposalDialog triggerClassName="w-full text-center text-xs font-medium block">
                  <button 
                    type="button" 
                    className="btn-primary w-full min-h-[44px] text-xs font-medium cursor-pointer"
                  >
                    Start a Project
                  </button>
                </ProposalDialog>

                <div className="flex flex-wrap gap-4 text-[#616161] font-sans text-xs pt-2">
                  <a href="mailto:hello@creativerealmdesigns.com" className="hover:text-[#212121] min-h-[44px] flex items-center">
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

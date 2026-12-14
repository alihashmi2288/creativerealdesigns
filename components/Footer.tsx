import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import BrandLogo from "@/components/BrandLogo";
import { SocialIconButtonRow } from "@/components/SocialIcons";

export default function Footer() {
  return (
    <footer
      className="border-t border-[#2b2b33] bg-[#17171c] text-white py-20 relative overflow-hidden"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-14 sm:mb-16">
          <div className="lg:col-span-4">
            <div className="mono-label text-xs text-[#ff7759] mb-3">
              Creative Realm Designs
            </div>
            <Link
              href="/"
              prefetch={false}
              className="inline-block mb-4 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] rounded-[4px]"
              aria-label="Creative Realm Homepage"
            >
              <BrandLogo variant="inverted" size="lg" />
            </Link>
            <p className="text-[#93939f] text-sm leading-relaxed mb-6 max-w-sm">
              We design, build, and optimize custom websites, CMS platforms
              (WordPress, Shopify, Wix &amp; more), iOS &amp; Android mobile
              apps, and organic Google SEO.
            </p>
            <SocialIconButtonRow />
          </div>

          <div className="lg:col-span-2 lg:ml-auto">
            <h3 className="text-white text-xs font-medium uppercase tracking-[0.04em] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#93939f]">
              <li>
                <Link
                  href="/"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  About Agency
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Packages &amp; Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Get in Touch
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  prefetch={false}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <a
                  href="/brand/brand-book.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ff7759] transition-colors focus-visible:outline-none focus-visible:underline flex items-center gap-1"
                >
                  Brand Kit &amp; Specs{" "}
                  <span className="text-xs text-[#ff7759]">↗</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-white text-xs font-medium uppercase tracking-[0.04em] mb-5">
              Core Capabilities
            </h3>
            <ul className="space-y-3 text-sm text-[#93939f]">
              <li>
                <Link
                  href="/services#cms-platforms"
                  prefetch={false}
                  className="hover:text-white transition-colors"
                >
                  CMS Websites (WordPress · Shopify · Wix)
                </Link>
              </li>
              <li>
                <Link
                  href="/services#mobile-apps"
                  prefetch={false}
                  className="hover:text-white transition-colors"
                >
                  Mobile App UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services#mobile-apps"
                  prefetch={false}
                  className="hover:text-white transition-colors"
                >
                  Mobile App Development (iOS &amp; Android)
                </Link>
              </li>
              <li>
                <Link
                  href="/services#comparison"
                  prefetch={false}
                  className="hover:text-white transition-colors"
                >
                  Custom High-Speed Websites
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  prefetch={false}
                  className="hover:text-white transition-colors"
                >
                  SEO &amp; Google Visibility
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="mono-label text-xs text-[#ff7759] mb-2">
              STRATEGY BRIEFING
            </div>
            <h3 className="text-white text-lg font-display font-normal mb-2">
              Stay Ahead in Digital
            </h3>
            <p className="text-[#93939f] text-xs leading-relaxed mb-4">
              Get monthly actionable insights on website conversions, speed
              optimization, and search rankings.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="pt-8 border-t border-[#2b2b33] flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-[#93939f]">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5 text-center lg:text-left">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} Creative Realm Designs. All rights
              reserved.
            </p>
            <span className="hidden sm:inline text-[#616161]" aria-hidden="true">
              •
            </span>
            <p>Engineered for Speed &amp; Conversions.</p>
            <span className="hidden sm:inline text-[#616161]" aria-hidden="true">
              •
            </span>
            <Link
              href="/privacy-policy"
              prefetch={false}
              className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline whitespace-nowrap"
            >
              Privacy Policy
            </Link>
            <span className="hidden sm:inline text-[#616161]" aria-hidden="true">
              •
            </span>
            <Link
              href="/terms-and-conditions"
              prefetch={false}
              className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline whitespace-nowrap"
            >
              Terms &amp; Conditions
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:shrink-0">
            <Link
              href="/contact"
              prefetch={false}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Start a Project
            </Link>
            <Link
              href="/packages"
              prefetch={false}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Packages
            </Link>
            <Link
              href="/portfolio"
              prefetch={false}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Case Studies
            </Link>
            <Link
              href="/services"
              prefetch={false}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Services
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

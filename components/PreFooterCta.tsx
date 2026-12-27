import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProposalDialog from "@/components/ProposalDialog";
import { ScrollScaleBand, MagneticWrap } from "@/components/MotionPrimitives";

interface PreFooterCtaProps {
  eyebrow?: string;
  headlineStart?: string;
  headlineAccent?: string;
  headlineEnd?: string;
  description?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  defaultPackage?: string;
  headingId?: string;
}

export default function PreFooterCta({
  eyebrow = "Ready to Launch",
  headlineStart = "Let's build something ",
  headlineAccent = "your customers trust.",
  headlineEnd = "",
  description = "Tell us about your business goals. You will speak directly with the senior designer and developer building your website, CMS store, mobile app, or SEO roadmap, with a clear, tailored quote in 24 hours.",
  secondaryHref = "/packages",
  secondaryLabel = "Compare packages",
  defaultPackage,
  headingId = "pre-footer-cta-heading",
}: PreFooterCtaProps) {
  return (
    <section
      className="w-full px-4 sm:px-10 md:px-20 py-14 sm:py-20"
      aria-labelledby={headingId}
    >
      <ScrollScaleBand className="max-w-7xl mx-auto">
        <div className="bg-[#003c33] border border-[#195d52] rounded-[22px] px-6 sm:px-12 lg:px-16 py-12 sm:py-20 text-center text-white">
        <span className="mono-label text-xs sm:text-[14px] text-[#ffad9b] mb-4 block">
          {eyebrow}
        </span>

        <h2
          id={headingId}
          className="section-display text-3xl sm:text-5xl text-white mb-5 max-w-3xl mx-auto"
        >
          {headlineStart}
          <span className="text-[#ff7759]">{headlineAccent}</span>
          {headlineEnd}
        </h2>

        <p className="text-[#d9ebe6] font-sans text-base sm:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
          <MagneticWrap className="w-full sm:w-auto">
            <ProposalDialog defaultPackage={defaultPackage}>
              <button
                type="button"
                className="btn-white-pill min-h-[48px] px-8 text-sm font-medium w-full sm:w-auto cursor-pointer"
              >
                <span>Book a free call</span>
              </button>
            </ProposalDialog>
          </MagneticWrap>

          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              prefetch={false}
              className="group inline-flex items-center justify-center gap-2 text-sm font-medium text-white rounded-full border border-white/45 bg-white/10 hover:bg-white/20 hover:border-white transition-colors duration-150 min-h-[48px] px-6 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
            >
              <span>{secondaryLabel}</span>
              <ArrowRight size={14} className="cr-arrow-nudge" aria-hidden="true" />
            </Link>
          )}
        </div>
        </div>
      </ScrollScaleBand>
    </section>
  );
}

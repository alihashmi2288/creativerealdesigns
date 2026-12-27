"use client";

import { useState } from "react";
import { Check, Clock, Copy, Globe, Mail, ShieldCheck } from "lucide-react";
import { SocialIconButtonRow } from "@/components/SocialIcons";
import { playSoftDetent, playSuccessChime } from "@/lib/book-sounds";

const CALL_STEPS = [
  {
    number: "01",
    title: "Look at your goals",
    desc: "We review what you want to build or what is holding back your current website.",
  },
  {
    number: "02",
    title: "Get honest advice",
    desc: "We recommend the cleanest fit: custom site, WordPress, Shopify, Wix, mobile app, or SEO.",
  },
  {
    number: "03",
    title: "Written quote in 24 hours",
    desc: "You leave with a clear scope, timeline, and budget range so you can decide at your own pace.",
  },
];

const STUDIO_EMAIL = "hello@creativerealmdesigns.com";

export default function ContactDirectCard() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      playSuccessChime();
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      playSoftDetent(1.0);
    }
  };

  return (
    <aside
      aria-label="What happens on your call and direct studio contact"
      className="h-full rounded-[22px] bg-[#003c33] border border-[#195d52] p-6 sm:p-8 text-white flex flex-col justify-between gap-6"
    >
      {/* Top Header */}
      <div>
        <span className="mono-label text-[#ffad9b] mb-2 block">
          What happens next
        </span>
        <h2 className="card-heading text-2xl sm:text-3xl text-white mb-2">
          Your free 15-minute call
        </h2>
        <p className="font-sans text-sm text-[#d9ebe6] leading-relaxed">
          You talk directly with the designer and developer who will build your
          project.
        </p>
      </div>

      {/* 3 Structured Call Steps (Fills Vertical Rhythm Evenly) */}
      <ol className="space-y-3 flex-1 flex flex-col justify-center">
        {CALL_STEPS.map((step) => (
          <li
            key={step.number}
            className="rounded-[12px] bg-[#064a40] border border-[#195d52] p-4 flex items-start gap-3.5"
          >
            <span className="size-8 rounded-full bg-[#003c33] border border-[#195d52] text-[#ff7759] font-mono text-xs font-medium inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
              {step.number}
            </span>
            <div>
              <h3 className="font-sans text-sm font-medium text-white mb-1">
                {step.title}
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-[#c7ddd7] leading-relaxed">
                {step.desc}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Compact 3-Metric Studio Promise Bar */}
      <div className="rounded-[12px] bg-[#064a40]/70 border border-[#195d52] px-3 py-3.5 grid grid-cols-3 divide-x divide-[#195d52] text-center">
        <div className="px-1.5">
          <div className="font-display text-base sm:text-lg text-white tabular-nums leading-none">
            Under 1s
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#bdd5ce] mt-1">
            Phone Speed
          </div>
        </div>
        <div className="px-1.5">
          <div className="font-display text-base sm:text-lg text-[#ffad9b] tabular-nums leading-none">
            24 Hours
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#bdd5ce] mt-1">
            Written Quote
          </div>
        </div>
        <div className="px-1.5">
          <div className="font-display text-base sm:text-lg text-white tabular-nums leading-none">
            100%
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#bdd5ce] mt-1">
            Ownership
          </div>
        </div>
      </div>

      {/* Direct Email (Full Unclipped Address) + Trust + Channels */}
      <div className="pt-5 border-t border-[#195d52] space-y-4">
        <div className="rounded-[12px] bg-[#064a40] border border-[#195d52] p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#bdd5ce]">
              <Mail size={13} className="text-[#ff7759]" aria-hidden="true" />
              <span>Direct Email</span>
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? "Email address copied" : "Copy email address"}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium font-sans shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                copied
                  ? "bg-[#ff7759] text-[#17171c]"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {copied ? (
                <>
                  <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={11} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <a
            href={`mailto:${STUDIO_EMAIL}`}
            className="font-sans text-xs sm:text-sm font-medium text-white hover:text-[#ffad9b] transition-colors break-all block"
          >
            {STUDIO_EMAIL}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans text-[#d9ebe6]">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} className="text-[#ff7759]" aria-hidden="true" />
            <span>Mon–Fri replies</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[#ff7759]" aria-hidden="true" />
            <span>NDA ready</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Globe size={13} className="text-[#ff7759]" aria-hidden="true" />
            <span>Worldwide clients</span>
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#bdd5ce]">
            Official Channels
          </span>
          <SocialIconButtonRow
            className="flex items-center gap-2"
            buttonClassName="size-9 rounded-full bg-[#064a40] border border-[#195d52] text-white hover:bg-[#ff7759] hover:border-[#ff7759] hover:text-[#17171c] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
          />
        </div>
      </div>
    </aside>
  );
}

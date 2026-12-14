"use client";

import { useState } from "react";
import { Pause, Play, Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  metric: string;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Marcus Vance",
    role: "Founder",
    company: "Aura Timepieces",
    metric: "+42% Mobile Checkout Rate",
    text: "Creative Realm redesigned our store from the ground up. The speed boost was immediate and our mobile conversion rate surged within the first month.",
  },
  {
    name: "Elena Rostova",
    role: "VP Marketing",
    company: "Apex Horizon",
    metric: "Sub-0.8s Global Load",
    text: "Our previous site took four seconds to load and leaked enterprise leads. The rebuild cut our bounce rate in half and doubled qualified demo requests.",
  },
  {
    name: "Julian Thorne",
    role: "Principal",
    company: "Verve Architecture",
    metric: "+185% Organic Visibility",
    text: "We were invisible on Google for high-intent local searches. With Creative Realm's SEO restructure, we earned 48+ top rankings within six months.",
  },
  {
    name: "Sarah Lin",
    role: "Co-Founder & COO",
    company: "Stratos Cloud",
    metric: "100/100 Core Web Vitals",
    text: "Bespoke design, clean architecture, and instant page transitions. Creative Realm hit every single milestone on schedule without a single surprise.",
  },
  {
    name: "Devon Reed",
    role: "Director of Growth",
    company: "Kuro Studio",
    metric: "+64% Inbound Leads",
    text: "The clean, refined aesthetic sets us completely apart from cookie-cutter competitors. Prospects regularly mention our website on intro calls.",
  },
  {
    name: "Hannah Weiss",
    role: "Managing Partner",
    company: "Beacon Capital",
    metric: "4.8x Lead Velocity",
    text: "Their discipline with typography, contrast, and speed is second to none. Our investors and partners praise the experience on both desktop and mobile.",
  },
];

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="w-[290px] sm:w-[360px] shrink-0 rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] hover:border-[#17171c] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200">
      <div>
        {/* 5 Deep Green Stars */}
        <div
          role="img"
          aria-label="5 out of 5 stars"
          className="flex items-center gap-1 mb-4 text-[#003c33]"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-current"
              aria-hidden="true"
            />
          ))}
        </div>

        {/* Quote */}
        <p className="text-[#212121] text-sm sm:text-[15px] font-sans leading-relaxed mb-6">
          &ldquo;{item.text}&rdquo;
        </p>
      </div>

      {/* Client Name, Role & Subtle Flat Metric Pill */}
      <div className="pt-4 border-t border-[#d9d9dd] flex flex-col gap-3">
        <div>
          <div className="text-[#212121] font-medium text-sm tracking-tight">
            {item.name}
          </div>
          <div className="text-[#616161] text-xs">
            {item.role}, {item.company}
          </div>
        </div>
        <div>
          <span className="inline-flex items-center text-xs font-mono py-1 px-2.5 rounded-[8px] bg-white text-[#212121] border border-[#d9d9dd]">
            {item.metric}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      {/* Running Marquee Viewport */}
      <div className="cr-marquee-viewport relative w-full overflow-hidden py-1">
        {/* Soft white edge fades for clean horizontal glide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-16 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-16 bg-gradient-to-l from-white to-transparent"
        />

        <div
          className="cr-marquee-track"
          data-paused={isPaused ? "true" : "false"}
          data-testid="testimonial-marquee-track"
        >
          {/* Primary set of 6 testimonials (verbatim copy) */}
          <div className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0">
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </div>

          {/* Seamless duplicate set for continuous infinite loop */}
          <div
            aria-hidden="true"
            className="cr-marquee-duplicate flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
          >
            {testimonials.map((item) => (
              <TestimonialCard key={`dup-${item.name}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Pause / Resume Control + Hover Hint */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          className="btn-pill-outline text-xs py-2 px-4 min-h-[38px]"
        >
          {isPaused ? (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume Reviews</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pause Reviews</span>
            </>
          )}
        </button>
        <span className="hidden sm:inline font-mono text-xs text-[#616161] uppercase tracking-[0.02em]">
          Hover any review to read
        </span>
      </div>
    </div>
  );
}

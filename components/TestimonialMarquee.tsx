import { Star } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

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

export default function TestimonialMarquee() {
  return (
    <div
      className="w-full"
      role="region"
      aria-label="Client testimonials"
    >
      <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((item) => (
          <StaggerItem key={item.name} className="flex">
          <article
            className="w-full rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] hover:border-[#17171c] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150"
          >
            <div>
              {/* 5 Coral Stars (#ff7759) */}
              <div
                role="img"
                aria-label="5 out of 5 stars"
                className="flex items-center gap-1 mb-4 text-[#ff7759]"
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
          </StaggerItem>
        ))}
      </StaggerGrid>
    </div>
  );
}

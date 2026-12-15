import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  metric: string;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    name: "David Patel",
    role: "Practice Owner",
    company: "Harrow Dental Care",
    metric: "Opens in under 1 second",
    text: "Our old WordPress site took ages to load on phones and patients kept giving up before booking. Since the rebuild, new patient inquiries have picked up noticeably every week.",
  },
  {
    name: "Claire McAllister",
    role: "Director",
    company: "McAllister Joinery & Builds",
    metric: "Top 3 on local Google",
    text: "No jargon, no chasing people for updates. They showed us working previews every week, hit the exact launch date, and now we actually show up when homeowners search our area.",
  },
  {
    name: "Nadia Hussain",
    role: "Founder",
    company: "Loom & Linen Home",
    metric: "More mobile orders",
    text: "Most of our shoppers come from Instagram on their phones. After moving to a faster custom Shopify layout, checkout drop-offs fell right away and mobile sales climbed in the first month.",
  },
  {
    name: "Rachel Kowalczyk",
    role: "Co-Owner",
    company: "Northside Physio Clinic",
    metric: "Easy self-editing",
    text: "They handed over a clean site our front desk can actually update without breaking anything. The short walkthrough videos they recorded saved us hours.",
  },
  {
    name: "Ben O'Sullivan",
    role: "Owner",
    company: "Bayside Heating & Cooling",
    metric: "Double the quote calls",
    text: "We used to rely almost completely on word of mouth because our website looked outdated. Within two months of launching the new site, call-backs from Google more than doubled.",
  },
  {
    name: "Tariq Al-Mansoor",
    role: "Managing Partner",
    company: "Cedar Interiors",
    metric: "100% code ownership",
    text: "Clear pricing from day one and zero hidden monthly fees. Clients regularly bring up our portfolio on intro calls, and everything runs noticeably faster than our competitors' sites.",
  },
];

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="w-[320px] sm:w-[370px] shrink-0 rounded-[12px] bg-[#eeece7] border border-[#d9d9dd] hover:border-[#17171c] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 select-none">
      <div>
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

        <p className="text-[#212121] text-sm sm:text-[15px] font-sans leading-relaxed mb-6">
          &ldquo;{item.text}&rdquo;
        </p>
      </div>

      <div className="pt-4 border-t border-[#d9d9dd] flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[#212121] font-medium text-sm tracking-tight truncate">
            {item.name}
          </div>
          <div className="text-[#616161] text-xs truncate">
            {item.role}, {item.company}
          </div>
        </div>
        <span className="inline-flex items-center text-xs font-sans font-medium py-1 px-2.5 rounded-full bg-white text-[#003c33] border border-[#d9d9dd] shrink-0 whitespace-nowrap">
          {item.metric}
        </span>
      </div>
    </article>
  );
}

export default function TestimonialMarquee() {
  return (
    <div
      className="cr-marquee-viewport relative w-full overflow-hidden py-1"
      role="region"
      aria-label="Client testimonials"
    >
      <div className="cr-marquee-track flex items-stretch gap-5 sm:gap-6">
        <div className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>

        {/* Seamless loop duplicate (hidden from screen readers & reduced-motion) */}
        <div
          className="cr-marquee-duplicate flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6"
          aria-hidden="true"
        >
          {testimonials.map((item) => (
            <TestimonialCard key={`dup-${item.name}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

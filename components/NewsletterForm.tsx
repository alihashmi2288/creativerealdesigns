"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  if (subscribed) {
    return (
      <div className="bg-[#212128] border border-[#2f2f38] p-3 rounded-[8px] w-full flex items-center justify-center gap-2 text-xs text-white font-normal animate-in fade-in-0 zoom-in-95 duration-200 ease-[var(--ease-out)]">
        <Check size={14} className="text-[#ff7759]" aria-hidden="true" />
        <span>Thank you! You are subscribed.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubscribed(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address for agency newsletter
      </label>
      <div className="relative flex items-center">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="your.email@company.com"
          className="w-full h-[46px] bg-[#212128] border border-[#2f2f38] rounded-[8px] pl-4 pr-14 text-xs text-white placeholder-[#93939f] focus:outline-none focus:border-[#ff7759] transition-colors duration-150 ease-[var(--ease-out)]"
        />
        <button
          type="submit"
          aria-label="Join: Subscribe to newsletter"
          className="absolute right-1.5 top-1.5 bottom-1.5 w-9 bg-white text-[#17171c] hover:bg-[#eeece7] rounded-[6px] text-xs font-medium transition-colors duration-150 ease-[var(--ease-out)] cursor-pointer flex items-center justify-center"
        >
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

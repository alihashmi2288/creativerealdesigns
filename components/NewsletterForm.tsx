"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  if (subscribed) {
    return (
      <div className="bg-white/[0.06] border border-white/15 p-3 rounded-[4px] w-full flex items-center justify-center gap-2 text-xs text-[#edfce9] font-normal animate-in fade-in-0 zoom-in-95 duration-200 ease-[var(--ease-out)]">
        <Check size={14} className="text-[#edfce9]" aria-hidden="true" />
        <span>Thank you! You are subscribed.</span>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}>
      <label htmlFor="newsletter-email" className="sr-only">Email address for agency newsletter</label>
      <div className="relative flex items-center">
        <input 
          id="newsletter-email"
          name="email"
          type="email" 
          required
          autoComplete="email"
          placeholder="your.email@company.com" 
          className="w-full h-[48px] bg-white/[0.06] border border-white/15 rounded-[4px] pl-4 pr-14 text-xs text-white placeholder-[#93939f] focus:outline-none focus:border-[#9b60aa] focus:ring-1 focus:ring-[#9b60aa] transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out)]" 
        />
        <button 
          type="submit" 
          aria-label="Join: Subscribe to newsletter"
          className="absolute right-1 top-1 bottom-1 w-10 min-h-[40px] bg-white text-[#17171c] hover:bg-[#eeece7] rounded-[4px] text-xs font-medium transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-95 cursor-pointer flex items-center justify-center"
        >
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

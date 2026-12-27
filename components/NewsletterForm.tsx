"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { playSuccessChime } from "@/lib/book-sounds";
import { Honeypot } from "@/components/LeadFormParts";
import { sendLead, STUDIO_EMAIL } from "@/lib/send-lead";

interface NewsletterFormProps {
  variant?: "light" | "dark";
}

export default function NewsletterForm({
  variant = "light",
}: NewsletterFormProps) {
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failed, setFailed] = useState(false);
  const isLight = variant === "light";

  if (subscribed) {
    return (
      <div
        className={`p-3 rounded-[8px] w-full flex items-center justify-center gap-2 text-xs font-medium animate-in fade-in-0 zoom-in-95 duration-200 ease-[var(--ease-out)] ${
          isLight
            ? "bg-white border border-[#003c33] text-[#003c33]"
            : "bg-[#212128] border border-[#2f2f38] text-white"
        }`}
      >
        <Check
          size={14}
          className={isLight ? "text-[#003c33]" : "text-[#ff7759]"}
          aria-hidden="true"
        />
        <span>Thank you! You are subscribed.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setFailed(false);
        setIsSubmitting(true);
        const sent = await sendLead({
          kind: "newsletter",
          email: String(data.get("email") ?? ""),
          company_fax: String(data.get("company_fax") ?? ""),
        });
        setIsSubmitting(false);
        if (sent) {
          playSuccessChime();
          setSubscribed(true);
        } else {
          setFailed(true);
        }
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
          placeholder="Email"
          className={`w-full h-[46px] rounded-[8px] pl-4 pr-14 text-xs focus:outline-none transition-colors duration-150 ease-[var(--ease-out)] ${
            isLight
              ? "bg-[#f7f6f3] border border-[#d9d9dd] text-[#212121] placeholder-[#75758a] focus:border-[#17171c] focus:bg-white"
              : "bg-[#212128] border border-[#2f2f38] text-white placeholder-[#93939f] focus:border-[#ff7759]"
          }`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label="Join: Subscribe to newsletter"
          className={`absolute right-1.5 top-1.5 bottom-1.5 w-9 rounded-[6px] text-xs font-medium transition-colors duration-150 ease-[var(--ease-out)] active:scale-95 cursor-pointer flex items-center justify-center ${
            isLight
              ? "bg-[#17171c] text-white hover:bg-[#ff7759]"
              : "bg-white text-[#17171c] hover:bg-[#eeece7]"
          }`}
        >
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
      <Honeypot />
      {failed && (
        <p role="alert" className={`mt-2 text-xs ${isLight ? "text-[#b30000]" : "text-[#ffad9b]"}`}>
          That didn&apos;t work. Email {STUDIO_EMAIL}{" "}
          and we&apos;ll add you.
        </p>
      )}
    </form>
  );
}

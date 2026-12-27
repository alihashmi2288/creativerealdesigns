"use client";

import { useId, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCurrency } from "@/src/context/CurrencyContext";
import InteractiveButton from "@/components/InteractiveButton";
import { Honeypot, LeadFailed } from "@/components/LeadFormParts";
import { sendLead, type Lead } from "@/lib/send-lead";
import { EASE_OUT_QUINT } from "@/components/MotionPrimitives";
import {
  playFilterSwitch,
  playSoftDetent,
  playSuccessChime,
} from "@/lib/book-sounds";

const SERVICE_OPTIONS = [
  { id: "custom-website", label: "Custom Website" },
  { id: "cms-store", label: "WordPress / Shopify / Wix" },
  { id: "mobile-app", label: "Mobile App" },
  { id: "google-seo", label: "Google SEO" },
];

export default function ContactForm() {
  const { formatPriceKey } = useCurrency();
  const shouldReduceMotion = useReducedMotion();

  const [selectedService, setSelectedService] = useState(
    SERVICE_OPTIONS[0].label
  );
  const [selectedBudget, setSelectedBudget] = useState("tier-2");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failedLead, setFailedLead] = useState<Lead | null>(null);

  const nameErrorId = useId();
  const emailErrorId = useId();
  const messageErrorId = useId();

  const budgetOptions = [
    {
      id: "tier-1",
      label: `${formatPriceKey("budget-tier-1-min")} - ${formatPriceKey("budget-tier-1-max")}`,
    },
    {
      id: "tier-2",
      label: `${formatPriceKey("budget-tier-1-max")} - ${formatPriceKey("budget-tier-2-max")}`,
    },
    {
      id: "tier-3",
      label: formatPriceKey("budget-tier-2-max", { suffix: "+" }),
    },
    {
      id: "unsure",
      label: "Not sure yet",
    },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    const lead: Lead = {
      kind: "contact",
      name: field("name"),
      email: field("email"),
      service: field("service"),
      budget: field("budget"),
      website: field("website"),
      message: field("message"),
      company_fax: field("company_fax"),
    };

    setFailedLead(null);
    setIsSubmitting(true);
    const sent = await sendLead(lead);
    setIsSubmitting(false);
    if (sent) {
      setSubmitted(true);
      playSuccessChime();
    } else {
      setFailedLead(lead);
    }
  };

  return (
    <div className="h-full rounded-[22px] border border-[#d9d9dd] bg-white p-6 sm:p-9 flex flex-col justify-between">
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="submitted"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_QUINT }}
            role="status"
            aria-live="polite"
            className="my-auto py-10 text-center flex flex-col items-center"
          >
            <div className="size-14 rounded-full bg-[#003c33] text-white flex items-center justify-center mb-5">
              <CheckCircle2 size={28} aria-hidden="true" />
            </div>
            <h2 className="card-heading text-2xl sm:text-3xl text-[#17171c] mb-3">
              Message Received
            </h2>
            <p className="text-[#616161] font-sans text-sm sm:text-base max-w-md mb-8 leading-relaxed">
              Thank you for reaching out about{" "}
              <strong className="font-medium text-[#17171c]">
                {selectedService}
              </strong>
              . Our designer and developer will review your details and reply
              within 24 hours with a few call times.
            </p>
            <InteractiveButton
              effect="sweep"
              variant="outline"
              size="md"
              onClick={() => setSubmitted(false)}
            >
              Send Another Message
            </InteractiveButton>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
            aria-label="Book a free strategy call form"
            noValidate={false}
          >
            {/* Clean Form Header */}
            <div className="pb-5 border-b border-[#eeece7]">
              <h2 className="card-heading text-2xl text-[#17171c] mb-1">
                Tell Us About Your Project
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#616161]">
                Takes under a minute. We reply personally within 24 hours.
              </p>
            </div>

            {/* 1. Interactive Service Selector Chips */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-medium text-[#17171c] font-sans">
                What do you want to build?
              </legend>
              <input type="hidden" name="service" value={selectedService} />
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((option, idx) => {
                  const active = selectedService === option.label;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        if (!active) {
                          setSelectedService(option.label);
                          playFilterSwitch(idx);
                        }
                      }}
                      className={`px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-[13px] font-sans font-medium border transition-colors duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                        active
                          ? "bg-[#17171c] border-[#17171c] text-white"
                          : "bg-[#f8f7f5] border-[#d9d9dd] text-[#212121] hover:border-[#17171c] hover:bg-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 2. Name & Work Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-field">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-[#17171c] font-sans"
                >
                  Your Name{" "}
                  <span className="text-[#ff7759]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="Sarah Ahmed"
                  aria-describedby={nameErrorId}
                  className="form-input"
                />
                <div id={nameErrorId} className="field-error" aria-live="polite">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter your name.</span>
                </div>
              </div>

              <div className="form-field">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-[#17171c] font-sans"
                >
                  Email Address{" "}
                  <span className="text-[#ff7759]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="sarah@yourcompany.com"
                  aria-describedby={emailErrorId}
                  className="form-input"
                />
                <div id={emailErrorId} className="field-error" aria-live="polite">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter a valid email address.</span>
                </div>
              </div>
            </div>

            {/* 3. Optional Website URL */}
            <div className="form-field">
              <label
                htmlFor="contact-website"
                className="text-xs font-medium text-[#17171c] font-sans"
              >
                Current Website{" "}
                <span className="text-[#616161] font-normal">(optional)</span>
              </label>
              <input
                id="contact-website"
                name="website"
                type="text"
                placeholder="yourcompany.com"
                className="form-input"
              />
            </div>

            {/* 4. Localized Budget Guideline Chips (Zero Clunky Dropdowns) */}
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-medium text-[#17171c] font-sans">
                Rough Budget Range{" "}
                <span className="text-[#616161] font-normal">
                  (guideline only)
                </span>
              </legend>
              <input
                type="hidden"
                name="budget"
                value={
                  budgetOptions.find((b) => b.id === selectedBudget)?.label ||
                  ""
                }
              />
              <div className="grid grid-cols-2 gap-2">
                {budgetOptions.map((item) => {
                  const active = selectedBudget === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        if (!active) {
                          setSelectedBudget(item.id);
                          playSoftDetent(1.06);
                        }
                      }}
                      className={`px-3.5 py-2.5 min-h-[42px] rounded-[10px] text-xs font-mono tabular-nums border text-left transition-colors duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759] ${
                        active
                          ? "bg-[#003c33] border-[#003c33] text-white font-medium"
                          : "bg-[#f8f7f5] border-[#d9d9dd] text-[#212121] hover:border-[#17171c] hover:bg-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* 5. Simple Project Summary */}
            <div className="form-field">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-[#17171c] font-sans"
              >
                How can we help?{" "}
                <span className="text-[#ff7759]" aria-hidden="true">
                  *
                </span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                placeholder="Tell us a bit about your business, what you want to build, and when you hope to launch..."
                aria-describedby={messageErrorId}
                className="form-input resize-none"
              />
              <div id={messageErrorId} className="field-error" aria-live="polite">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Please share a few words about your project.</span>
              </div>
            </div>

            {/* 6. Primary Kinetic Submit Button */}
            <Honeypot />
            {failedLead && <LeadFailed lead={failedLead} />}
            <div className="pt-1">
              <InteractiveButton
                type="submit"
                effect="roll"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending Message..." : "Book My Free Strategy Call"}
              </InteractiveButton>
              <p className="text-center text-[#616161] text-xs font-sans mt-3">
                Private and confidential. Your details are never shared.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Send } from "lucide-react";
import {
  proposalOptionGroups,
  resolveProposalOption,
} from "@/lib/proposal-options";
import { useCurrency } from "@/src/context/CurrencyContext";
import { playDialogOpen, playSuccessChime } from "@/lib/book-sounds";

interface ProposalDialogProps {
  children?: React.ReactNode;
  defaultPackage?: string;
  triggerClassName?: string;
}

export default function ProposalDialog({
  children,
  defaultPackage = "Growth Engine ($1,200)",
  triggerClassName = "",
}: ProposalDialogProps) {
  const { localizeCopy } = useCurrency();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    selectedService: resolveProposalOption(defaultPackage),
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSuccessChime();
    setSubmitted(true);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      playDialogOpen();
      setFormData((prev) => ({
        ...prev,
        selectedService: resolveProposalOption(defaultPackage),
      }));
    } else {
      setTimeout(() => setSubmitted(false), 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children ? (
          children
        ) : (
          <Button
            className={`btn-primary ${triggerClassName}`}
            aria-label="Request a proposal"
          >
            <span>Get a Proposal</span>
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-xl bg-white border border-[#d9d9dd] text-[#212121] p-6 sm:p-8 rounded-[22px]">
        <DialogHeader className="text-left space-y-2">
          <div className="mono-label text-[#ff7759]">
            Direct Proposal Request
          </div>
          <DialogTitle className="card-heading text-2xl sm:text-3xl text-[#212121] text-balance">
            Book a Free Strategy Call
          </DialogTitle>
          <DialogDescription className="text-sm text-[#616161]">
            Tell us about your website, CMS platform, or mobile app goals. You&apos;ll receive a tailored scope outline and transparent quote within 24 business hours.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div
            className="py-8 text-center flex flex-col items-center justify-center space-y-4 animate-in fade-in-0 zoom-in-95 duration-250 ease-[var(--ease-out)]"
            role="status"
            aria-live="polite"
          >
            <div className="size-14 rounded-full bg-white border border-[#003c33] flex items-center justify-center text-[#003c33] animate-in zoom-in-90 duration-300 ease-[var(--ease-out)]">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="feature-heading text-2xl text-[#212121]">
              Proposal Request Received
            </h3>
            <p className="text-sm text-[#616161] max-w-sm">
              Thank you, <strong className="font-medium text-[#212121]">{formData.name}</strong>. Our senior team will review your{" "}
              <strong className="font-medium text-[#212121]">{localizeCopy(formData.selectedService)}</strong> inquiry and follow up at{" "}
              <strong className="font-medium text-[#212121]">{formData.email}</strong>.
            </p>
            <Button
              type="button"
              onClick={() => setOpen(false)}
              className="btn-secondary min-h-[44px] px-8 text-sm mt-4"
            >
              Close Window
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5 text-left">
                <label htmlFor="proposal-name" className="text-xs font-medium text-[#212121]">
                  Your Name *
                </label>
                <input
                  id="proposal-name"
                  required
                  placeholder="Alex Wright"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="flex flex-col gap-1.5 text-left">
                <label htmlFor="proposal-email" className="text-xs font-medium text-[#212121]">
                  Work Email *
                </label>
                <input
                  id="proposal-email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-left">
              <label htmlFor="proposal-service" className="text-xs font-medium text-[#212121]">
                Service Scope
              </label>
              <select
                id="proposal-service"
                value={formData.selectedService}
                onChange={(e) =>
                  setFormData({ ...formData, selectedService: e.target.value })
                }
                className="form-input cursor-pointer"
              >
                {proposalOptionGroups.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {localizeCopy(opt.label)}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5 text-left">
              <label htmlFor="proposal-notes" className="text-xs font-medium text-[#212121]">
                Current Website, CMS Platform or App Idea (Optional)
              </label>
              <input
                id="proposal-notes"
                placeholder="e.g. Shopify store redesign, WordPress site, or iOS/Android app brief..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3 items-center justify-between border-t border-[#d9d9dd] mt-2">
              <span className="text-xs text-[#616161] font-normal">
                Zero spam. Strict NDA confidentiality.
              </span>
              <Button
                type="submit"
                className="w-full sm:w-auto btn-primary min-h-[44px] px-8 text-xs font-medium"
              >
                <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                Submit Scope Request
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

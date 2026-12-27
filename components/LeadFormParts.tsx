import { leadMailto, STUDIO_EMAIL, type Lead } from "@/lib/send-lead";

export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function LeadFailed({ lead }: { lead: Lead }) {
  return (
    <p
      role="alert"
      className="rounded-[10px] border border-[#b30000]/30 bg-[#fff6f5] px-4 py-3 text-sm leading-relaxed text-[#212121]"
    >
      Your message didn&apos;t go through.{" "}
      <a href={leadMailto(lead)} className="font-medium underline underline-offset-4">
        Email it to {STUDIO_EMAIL}
      </a>{" "}
      instead. Your details are already filled in.
    </p>
  );
}

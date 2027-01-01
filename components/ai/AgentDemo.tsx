"use client";

import { useEffect, useRef, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { useHydratedReducedMotion } from "@/components/MotionPrimitives";
import { playSoftDetent } from "@/lib/book-sounds";

const SCENES = [
  {
    tab: "Online shop",
    message: "Hi, my lamp arrived broken. Can I get my money back?",
    checks: [
      ["Order", "Desk lamp, $180, delivered yesterday"],
      ["Evidence", "2 photos show the damage"],
      ["Your rule", "Refunds over $100 need a manager"],
    ],
    ask: "Refund $180 to this customer?",
    yes: "Refund sent. The customer has been told, and your stock and accounts are updated.",
    no: "No refund sent. The chat went to your team with a short summary.",
  },
  {
    tab: "Clinic",
    message: "I can't make tomorrow at 3. Could I get my $40 deposit back?",
    checks: [
      ["Booking", "Tomorrow, 3:00, Room 2"],
      ["Notice given", "27 hours before the visit"],
      ["Your rule", "Deposits go back with 24 hours' notice"],
    ],
    ask: "Return $40 and free the 3:00 slot?",
    yes: "Deposit returned. The 3:00 slot is open, and the next patient waiting has been asked.",
    no: "Booking kept as it is. Your front desk has the chat and a short summary.",
  },
  {
    tab: "Property",
    message: "The kitchen tap in 12B is leaking again.",
    checks: [
      ["Tenant", "Unit 12B, lease is active"],
      ["History", "Same tap was repaired in October"],
      ["Plumber", "Free today at 4:00 for $65"],
    ],
    ask: "Book the plumber for 4:00, $65?",
    yes: "Plumber booked. The tenant has the time, and the repair is on record.",
    no: "Nothing booked. The report is waiting in your maintenance list.",
  },
] as const;

const STEP_MS = 850;

/** A scripted request: the agent looks things up, then the visitor makes the decision. */
export default function AgentDemo() {
  const calm = useHydratedReducedMotion();
  const [scene, setScene] = useState(0);
  const [found, setFound] = useState(0);
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const timer = useRef(0);
  const s = SCENES[scene];
  const total = s.checks.length;
  const shown = calm ? total : found;
  const ready = shown >= total;

  useEffect(() => {
    if (calm || found >= total) return;
    timer.current = window.setTimeout(() => setFound((n) => n + 1), STEP_MS);
    return () => clearTimeout(timer.current);
  }, [found, scene, calm, total]);

  const open = (i: number) => {
    playSoftDetent(1);
    setScene(i);
    setFound(0);
    setAnswer(null);
  };
  const decide = (a: "yes" | "no") => {
    playSoftDetent(a === "yes" ? 1.08 : 0.92);
    setAnswer(a);
  };

  return (
    <section aria-label="Example of an AI agent at work" className="rounded-[22px] bg-[#003c33] p-4 text-white sm:p-7">
      <div className="mb-5 flex flex-wrap items-center gap-1.5" role="group" aria-label="Choose an example">
        {SCENES.map((x, i) => (
          <button
            key={x.tab}
            type="button"
            aria-pressed={i === scene}
            onClick={() => open(i)}
            className={`min-h-11 cursor-pointer rounded-full px-4 text-[13px] font-medium transition-colors duration-150 ${
              i === scene ? "bg-white text-[#17171c]" : "text-[#d9ebe6] hover:bg-white/10"
            }`}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <p className="mb-1.5 text-xs text-[#a9cfc5]">A customer writes on WhatsApp</p>
      <p key={s.tab} className="w-fit max-w-[34ch] rounded-[18px] rounded-tl-[4px] bg-[#d9ebe6] px-4 py-3 text-[15px] leading-snug text-[#17171c]">
        {s.message}
      </p>

      <dl className="mt-5 border-t border-[#195d52]">
        {s.checks.map(([label, value], i) => {
          const done = i < shown;
          return (
            <div key={label + scene} className="grid min-h-12 grid-cols-[20px_84px_minmax(0,1fr)] items-center gap-x-3 border-b border-[#195d52] py-2.5 text-sm sm:grid-cols-[20px_104px_minmax(0,1fr)]">
              <span aria-hidden="true" className="text-[#ffad9b]">
                {done ? <Check size={17} strokeWidth={2.4} /> : i === shown ? <LoaderCircle size={17} className="animate-spin" /> : null}
              </span>
              <dt className="text-[#a9cfc5]">{label}</dt>
              <dd className={`transition-opacity duration-300 ${done ? "opacity-100" : "opacity-0"}`}>{value}</dd>
            </div>
          );
        })}
      </dl>

      {/* Question and outcome share one cell, so nothing jumps */}
      <div className="mt-5 grid">
        <div
          className={`col-start-1 row-start-1 rounded-[16px] bg-[#ff7759] p-5 text-[#17171c] transition-[opacity,transform] duration-300 ease-[var(--ease-out)] ${
            ready && !answer ? "opacity-100" : "invisible translate-y-2 opacity-0"
          }`}
        >
          <p className="text-[13px] font-medium">Waiting for your approval</p>
          <p className="mt-1 font-display text-[1.35rem] leading-tight tracking-[-0.01em] sm:text-2xl">{s.ask}</p>
          <div className="mt-4 flex gap-2.5">
            <button type="button" onClick={() => decide("yes")} className="min-h-11 cursor-pointer rounded-full bg-[#17171c] px-6 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-black active:scale-[0.97] focus-visible:!outline-white">
              Approve
            </button>
            <button type="button" onClick={() => decide("no")} className="min-h-11 cursor-pointer rounded-full border border-[#17171c] px-6 text-sm font-medium transition-[background-color,transform] duration-150 hover:bg-[#17171c]/10 active:scale-[0.97] focus-visible:!outline-white">
              Decline
            </button>
          </div>
        </div>
        <div
          className={`col-start-1 row-start-1 flex flex-col justify-between rounded-[16px] bg-[#064a40] px-5 pb-1 pt-5 transition-[opacity,transform] duration-300 ease-[var(--ease-out)] ${
            answer ? "opacity-100" : "invisible translate-y-2 opacity-0"
          }`}
        >
          {/* Both outcomes stay in the layout, so the card keeps its height */}
          <div className="grid">
            {[s.yes, s.no].map((text) => (
              <p key={text} aria-hidden="true" className="invisible col-start-1 row-start-1 mt-6 max-w-[44ch] text-base leading-snug">
                {text}
              </p>
            ))}
            <div role="status" className="col-start-1 row-start-1">
            {answer && (
              <>
                <p className="text-[13px] font-medium text-[#ffad9b]">{answer === "yes" ? "Done" : "Passed to a person"}</p>
                <p className="mt-1 max-w-[44ch] text-base leading-snug">{answer === "yes" ? s.yes : s.no}</p>
              </>
            )}
            </div>
          </div>
          <button type="button" onClick={() => open((scene + 1) % SCENES.length)} className="min-h-11 w-fit cursor-pointer text-sm font-medium underline decoration-white/50 underline-offset-4 hover:decoration-white">
            Try the next example
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#a9cfc5]">Sample requests. Nothing is sent.</p>
    </section>
  );
}

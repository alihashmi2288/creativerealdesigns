import type { ReactNode } from "react";
import { AlertTriangle, Check, FileText } from "lucide-react";
import ProposalDialog from "@/components/ProposalDialog";
import { AI_SERVICES, type AiService } from "@/lib/ai-services";

/* One small sample per service, drawn from the job it does. All names and numbers are invented. */

function ChatbotSample() {
  return (
    <div className="ml-auto grid w-full max-w-[520px] gap-2.5 text-[15px] leading-snug">
      <p className="w-fit max-w-[85%] justify-self-end rounded-[18px] rounded-br-[4px] bg-[#17171c] px-4 py-3 text-white">Can I return something I bought on sale?</p>
      <div className="w-fit max-w-[92%] rounded-[18px] rounded-bl-[4px] bg-white px-4 py-3.5 text-[#17171c]">
        <p>Yes, within 14 days, as long as the tags are still on. Sale items are refunded as store credit.</p>
        <p className="mt-3 flex items-center gap-2 border-t border-[#e6e4df] pt-3 text-[13px] text-[#55555e]">
          <FileText size={15} aria-hidden="true" className="shrink-0" />
          From your Returns policy, page 2
        </p>
      </div>
    </div>
  );
}

const SLOTS = [
  ["Thu", "3:00", "old"],
  ["Fri", "11:30", "new"],
  ["Fri", "4:00", "free"],
] as const;
function AgentSample() {
  return (
    <div>
      <ul className="grid grid-cols-3 gap-2">
        {SLOTS.map(([day, time, state]) => (
          <li
            key={day + time}
            className={`rounded-[12px] px-3 py-3.5 ${
              state === "new" ? "bg-[#ff7759] text-[#17171c]" : state === "old" ? "border border-[#2b6f63] text-[#a9cfc5]" : "border border-dashed border-[#2b6f63] text-[#d9ebe6]"
            }`}
          >
            <span className="block text-[13px]">{day}</span>
            <span className={`block font-display text-xl tabular-nums ${state === "old" ? "line-through" : ""}`}>{time}</span>
            <span className="mt-1 block text-[13px]">{state === "new" ? "Booked" : state === "old" ? "Moved" : "Free"}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-2 text-sm text-[#d9ebe6]">
        <Check size={16} aria-hidden="true" className="shrink-0 text-[#ffad9b]" /> Patient told on WhatsApp
      </p>
    </div>
  );
}

function AutomationSample() {
  return (
    <div className="text-sm">
      <p className="rounded-[12px] bg-white px-4 py-3 font-medium text-[#17171c]">New Shopify order, $64.00</p>
      <ul className="ml-4 border-l border-[#55555f]">
        {[
          ["HubSpot", "Customer added"],
          ["WhatsApp", "Confirmation sent"],
          ["QuickBooks", "Invoice created"],
        ].map(([tool, done]) => (
          <li key={tool} className="flex items-baseline justify-between gap-3 border-b border-[#33333b] py-3 pl-4 last:border-b-0 last:pb-0">
            <span className="font-medium text-white">{tool}</span>
            <span className="text-right text-[#c8c8d2]">{done}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AssistantSample() {
  return (
    <div className="rounded-[14px] bg-white p-4 text-[#17171c]">
      <p className="text-[15px] leading-snug">How many oak desks can we ship this week?</p>
      <p className="mt-4 flex items-baseline gap-2.5 border-t border-[#e6e4df] pt-3.5">
        <span className="font-display text-[2.5rem] leading-none tracking-[-0.03em] tabular-nums">42</span>
        <span className="text-sm text-[#55555e]">in stock, checked just now on your server</span>
      </p>
    </div>
  );
}

function RepairSample() {
  return (
    <ul className="rounded-[14px] bg-white px-4 text-sm text-[#17171c]">
      {[
        ["Anyone can open other people's bookings", true],
        ["Payment key visible in the browser", true],
        ["No test for the checkout", false],
      ].map(([text, fixed]) => (
        <li key={String(text)} className="flex items-start gap-2.5 border-b border-[#e6e4df] py-3 last:border-b-0">
          {fixed ? <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[#1f6b4a]" /> : <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[#b84229]" />}
          <span className="flex-1 leading-snug">{text}</span>
          <span className={fixed ? "text-[#1f6b4a]" : "text-[#b84229]"}>{fixed ? "Fixed" : "Next"}</span>
        </li>
      ))}
    </ul>
  );
}

const LOOK: Record<AiService["id"], { tile: string; text: string; sample: ReactNode }> = {
  chatbots: { tile: "bg-[#eeece7] text-[#17171c] md:col-span-2 lg:col-span-7", text: "text-[#4d4d55]", sample: <ChatbotSample /> },
  agents: { tile: "bg-[#003c33] text-white lg:col-span-5", text: "text-[#d9ebe6]", sample: <AgentSample /> },
  automation: { tile: "bg-[#17171c] text-white lg:col-span-4", text: "text-[#c8c8d2]", sample: <AutomationSample /> },
  assistants: { tile: "bg-[#d9ebe6] text-[#17171c] lg:col-span-4", text: "text-[#3d4a47]", sample: <AssistantSample /> },
  "app-repair": { tile: "bg-[#ffc4b4] text-[#17171c] lg:col-span-4", text: "text-[#4a3630]", sample: <RepairSample /> },
};

export default function ServiceTiles() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {AI_SERVICES.map((s) => {
        const look = LOOK[s.id];
        return (
          <article key={s.id} id={s.id} className={`flex scroll-mt-28 flex-col justify-between gap-9 rounded-[22px] p-5 sm:p-8 ${look.tile}`}>
            <div>
              <h3 className="font-display text-2xl leading-tight tracking-[-0.02em] !text-inherit sm:text-[1.75rem]">{s.title}</h3>
              <p className={`mt-3 max-w-[50ch] text-[15px] leading-relaxed ${look.text}`}>{s.text}</p>
              <ProposalDialog defaultPackage={s.quote}>
                <button type="button" className="mt-3 inline-flex min-h-11 cursor-pointer items-center text-[15px] font-medium underline decoration-current/40 underline-offset-[5px] transition-colors duration-150 hover:decoration-current">
                  Get a quote<span className="sr-only"> for {s.title}</span>
                </button>
              </ProposalDialog>
            </div>
            <div role="img" aria-label={`Sample: ${s.navDesc}`}>{look.sample}</div>
          </article>
        );
      })}
    </div>
  );
}

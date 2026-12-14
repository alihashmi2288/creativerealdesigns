import React from "react";

interface CaseStudyMockupProps {
  variant: "ecommerce" | "saas" | "portfolio" | "seo" | "mobile";
}

export default function CaseStudyMockup({ variant }: CaseStudyMockupProps) {
  return (
    <div
      className="relative w-full h-full bg-[#eeece7] flex items-center justify-center p-5 sm:p-6 overflow-hidden select-none"
      aria-hidden="true"
    >
      {variant === "ecommerce" && (
        <div className="relative w-full max-w-[330px] h-[176px]">
          {/* Desktop Browser Frame */}
          <div className="w-[86%] h-full rounded-[8px] bg-white border border-[#d9d9dd] overflow-hidden flex flex-col">
            <div className="h-6 px-3 border-b border-[#d9d9dd] bg-[#eeece7]/50 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
              </div>
              <span className="text-[8px] font-mono text-[#616161] tracking-wide">
                lumina.store
              </span>
              <span className="w-6" />
            </div>

            <div className="flex-1 p-3.5 grid grid-cols-12 gap-3 items-center">
              <div className="col-span-7 space-y-2">
                <span className="inline-block px-2 py-0.5 rounded-[4px] bg-white border border-[#ffad9b] text-[#212121] text-[7px] font-mono uppercase">
                  New Collection
                </span>
                <div className="space-y-1">
                  <div className="h-2.5 w-full rounded bg-[#17171c]" />
                  <div className="h-2.5 w-3/4 rounded bg-[#17171c]" />
                </div>
                <div className="h-1.5 w-5/6 rounded bg-[#d9d9dd]" />
                <div className="pt-1 flex items-center gap-2">
                  <span className="h-5 px-2.5 rounded-full bg-[#17171c] text-white text-[7px] inline-flex items-center font-medium">
                    Shop Now
                  </span>
                  <span className="text-[7px] text-[#616161] font-mono">
                    0.7s LCP
                  </span>
                </div>
              </div>
              <div className="col-span-5 h-full rounded-[8px] bg-[#eeece7] border border-[#d9d9dd] p-2 flex flex-col justify-between">
                <div className="size-6 rounded-full bg-[#ff7759]/20 border border-[#ffad9b] self-end" />
                <div className="space-y-1">
                  <div className="h-1.5 w-2/3 rounded bg-[#212121]/80" />
                  <div className="h-1.5 w-1/2 rounded bg-[#ff7759]" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating Mobile Device Frame */}
          <div className="cr-mockup-float absolute right-0 bottom-0 w-[86px] h-[138px] rounded-[12px] bg-[#003c33] p-1.5 border border-[#195d52]">
            <div className="w-full h-full rounded-[8px] bg-white p-2 flex flex-col justify-between">
              <div className="w-7 h-1 rounded-full bg-[#d9d9dd] mx-auto" />
              <div className="rounded-[6px] bg-[#eeece7] h-14 border border-[#d9d9dd] flex items-center justify-center">
                <span className="size-5 rounded-full bg-[#ff7759]" />
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-3/4 rounded bg-[#212121]" />
                <div className="h-4 w-full rounded-full bg-[#17171c] text-white text-[6px] font-medium flex items-center justify-center">
                  Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "saas" && (
        <div className="relative w-full max-w-[330px] h-[176px]">
          <div className="w-full h-full rounded-[8px] bg-white border border-[#d9d9dd] overflow-hidden flex flex-col">
            <div className="h-6 px-3 border-b border-[#d9d9dd] bg-[#eeece7]/50 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
              </div>
              <span className="text-[8px] font-mono text-[#616161] tracking-wide">
                vantage.app
              </span>
              <span className="w-6" />
            </div>

            <div className="flex-1 p-3.5 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1 flex-1">
                  <div className="h-2.5 w-3/5 rounded bg-[#17171c]" />
                  <div className="h-1.5 w-2/5 rounded bg-[#d9d9dd]" />
                </div>
                <span className="px-2 py-0.5 rounded-[4px] bg-white border border-[#ffad9b] text-[#212121] text-[7px] font-mono">
                  +60% Demos
                </span>
              </div>

              {/* Clean Metric Cards */}
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-[6px] bg-[#eeece7] border border-[#d9d9dd] p-2">
                  <div className="text-[7px] font-mono text-[#616161]">SPEED</div>
                  <div className="text-[11px] font-display text-[#212121] mt-0.5">0.4s</div>
                </div>
                <div className="rounded-[6px] bg-[#edfce9] border border-[#d9d9dd] p-2">
                  <div className="text-[7px] font-mono text-[#003c33]">CONV.</div>
                  <div className="text-[11px] font-display text-[#212121] mt-0.5">4.8%</div>
                </div>
                <div className="rounded-[6px] bg-[#003c33] p-2">
                  <div className="text-[7px] font-mono text-white/75">SCORE</div>
                  <div className="text-[11px] font-display text-white mt-0.5">100</div>
                </div>
              </div>

              {/* Minimal Trend Bars */}
              <div className="h-9 rounded-[6px] bg-[#eeece7]/60 border border-[#d9d9dd] px-3 py-1.5 flex items-end gap-1.5">
                {[32, 44, 40, 58, 66, 78, 92, 100].map((height, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${height}%` }}
                    className={`flex-1 rounded-t-[2px] ${
                      idx >= 6 ? "bg-[#003c33]" : "bg-[#17171c]/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "portfolio" && (
        <div className="relative w-full max-w-[330px] h-[176px]">
          <div className="w-[88%] h-full rounded-[8px] bg-[#003c33] border border-[#195d52] overflow-hidden flex flex-col">
            <div className="h-6 px-3 border-b border-[#195d52] bg-[#064a40] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#195d52]" />
                <span className="size-1.5 rounded-full bg-[#195d52]" />
                <span className="size-1.5 rounded-full bg-[#195d52]" />
              </div>
              <span className="text-[8px] font-mono text-white/75 tracking-wide">
                verve.studio
              </span>
              <span className="w-6" />
            </div>

            <div className="flex-1 p-3.5 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1.5 w-3/5">
                  <span className="text-[7px] font-mono uppercase tracking-wider text-[#ffad9b]">
                    Architecture &amp; Interiors
                  </span>
                  <div className="h-2.5 w-full rounded bg-white" />
                  <div className="h-2.5 w-2/3 rounded bg-white/75" />
                </div>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#064a40] border border-[#195d52] text-[7px] font-mono text-[#ffad9b]">
                  #1 SEO
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="h-14 rounded-[6px] bg-[#064a40] border border-[#195d52] p-1.5 flex items-end">
                  <div className="h-1.5 w-3/4 rounded bg-white/50" />
                </div>
                <div className="h-14 rounded-[6px] bg-[#ff7759] p-1.5 flex items-end">
                  <div className="h-1.5 w-3/4 rounded bg-white" />
                </div>
                <div className="h-14 rounded-[6px] bg-[#064a40] border border-[#195d52] p-1.5 flex items-end">
                  <div className="h-1.5 w-2/3 rounded bg-white/50" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating Mobile Preview */}
          <div className="cr-mockup-float absolute right-0 bottom-0 w-[82px] h-[126px] rounded-[12px] bg-white p-1.5 border border-[#d9d9dd]">
            <div className="w-full h-full rounded-[8px] bg-[#eeece7] p-2 flex flex-col justify-between">
              <div className="w-6 h-1 rounded-full bg-[#d9d9dd] mx-auto" />
              <div className="space-y-1.5">
                <div className="h-9 rounded-[4px] bg-[#003c33]" />
                <div className="h-1.5 w-4/5 rounded bg-[#212121]" />
                <div className="h-1.5 w-1/2 rounded bg-[#ff7759]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "seo" && (
        <div className="relative w-full max-w-[330px] h-[176px]">
          {/* Desktop Search & Local Rankings Browser Frame */}
          <div className="w-[88%] h-full rounded-[8px] bg-white border border-[#d9d9dd] overflow-hidden flex flex-col">
            <div className="h-6 px-3 border-b border-[#d9d9dd] bg-[#eeece7]/50 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
                <span className="size-1.5 rounded-full bg-[#d9d9dd]" />
              </div>
              <span className="text-[8px] font-mono text-[#616161] tracking-wide">
                auraliving.co
              </span>
              <span className="w-6" />
            </div>

            <div className="flex-1 p-3.5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#d9d9dd]">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#003c33]" />
                  <span className="text-[7px] font-mono uppercase text-[#212121]">
                    Google Local Pack
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-[4px] bg-[#edfce9] border border-[#d9d9dd] text-[#003c33] text-[7px] font-mono">
                  #1 Rank · 24 Terms
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="p-2 rounded-[6px] bg-[#eeece7] border border-[#003c33] flex items-center justify-between gap-2">
                  <div className="space-y-1 flex-1">
                    <div className="h-2 w-3/5 rounded bg-[#003c33]" />
                    <div className="h-1.5 w-4/5 rounded bg-[#616161]/45" />
                  </div>
                  <span className="px-1.5 py-0.5 rounded-[4px] bg-[#003c33] text-white text-[6.5px] font-mono">
                    #1
                  </span>
                </div>

                <div className="p-2 rounded-[6px] bg-white border border-[#d9d9dd] flex items-center justify-between gap-2">
                  <div className="space-y-1 flex-1">
                    <div className="h-1.5 w-1/2 rounded bg-[#212121]/40" />
                    <div className="h-1.5 w-3/4 rounded bg-[#d9d9dd]" />
                  </div>
                  <span className="text-[6.5px] font-mono text-[#93939f]">#2</span>
                </div>

                <div className="p-2 rounded-[6px] bg-white border border-[#d9d9dd] flex items-center justify-between gap-2">
                  <div className="space-y-1 flex-1">
                    <div className="h-1.5 w-2/5 rounded bg-[#212121]/30" />
                    <div className="h-1.5 w-2/3 rounded bg-[#d9d9dd]" />
                  </div>
                  <span className="text-[6.5px] font-mono text-[#93939f]">#3</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Mobile Speed Card */}
          <div className="cr-mockup-float absolute right-0 bottom-0 w-[84px] h-[126px] rounded-[12px] bg-[#003c33] p-1.5 border border-[#195d52]">
            <div className="w-full h-full rounded-[8px] bg-white p-2 flex flex-col justify-between">
              <div className="w-6 h-1 rounded-full bg-[#d9d9dd] mx-auto" />
              <div className="rounded-[6px] bg-[#eeece7] border border-[#d9d9dd] p-1.5 text-center">
                <div className="text-[6px] font-mono uppercase text-[#616161]">
                  MOBILE
                </div>
                <div className="text-[11px] font-display text-[#003c33] leading-tight mt-0.5">
                  540ms
                </div>
              </div>
              <div className="h-4 w-full rounded-full bg-[#17171c] text-white text-[6px] font-medium flex items-center justify-center">
                3.2x Calls
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === "mobile" && (
        <div className="relative w-full max-w-[330px] h-[176px] flex items-center justify-center gap-4">
          {/* Primary Phone Frame (Deep Green Dark Card UI) */}
          <div className="w-[104px] h-[168px] rounded-[16px] bg-[#17171c] p-1.5 border border-[#2f2f38]">
            <div className="w-full h-full rounded-[11px] bg-[#003c33] p-2.5 flex flex-col justify-between">
              <div className="w-8 h-1 rounded-full bg-white/30 mx-auto" />
              <div className="space-y-1.5">
                <span className="inline-block text-[6.5px] font-mono uppercase text-[#ffad9b]">
                  iOS &amp; Android
                </span>
                <div className="h-2 w-4/5 rounded bg-white" />
                <div className="h-1.5 w-3/5 rounded bg-white/60" />
              </div>
              <div className="rounded-[6px] bg-[#064a40] border border-[#195d52] p-2 space-y-1">
                <div className="flex items-center justify-between text-[6.5px] font-mono text-white/80">
                  <span>BOOKING</span>
                  <span className="text-[#ffad9b]">60fps</span>
                </div>
                <div className="h-1.5 w-full rounded bg-white/25 overflow-hidden">
                  <div className="h-full w-4/5 rounded bg-[#ff7759]" />
                </div>
              </div>
              <div className="h-5 w-full rounded-full bg-white text-[#17171c] text-[6.5px] font-medium flex items-center justify-center">
                Confirm Class
              </div>
            </div>
          </div>

          {/* Secondary Phone Frame (Light Clean Schedule UI) */}
          <div className="cr-mockup-float w-[104px] h-[156px] rounded-[16px] bg-white p-1.5 border border-[#d9d9dd] translate-y-1.5">
            <div className="w-full h-full rounded-[11px] bg-[#eeece7] p-2.5 flex flex-col justify-between">
              <div className="w-8 h-1 rounded-full bg-[#d9d9dd] mx-auto" />
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[6.5px] font-mono text-[#616161]">RATING</span>
                  <span className="px-1.5 py-0.5 rounded-[4px] bg-white border border-[#ffad9b] text-[#212121] text-[6.5px] font-mono">
                    4.9★
                  </span>
                </div>
                <div className="rounded-[6px] bg-white border border-[#d9d9dd] p-1.5 space-y-1">
                  <div className="h-1.5 w-3/4 rounded bg-[#17171c]" />
                  <div className="h-1 w-1/2 rounded bg-[#93939f]" />
                </div>
                <div className="rounded-[6px] bg-white border border-[#d9d9dd] p-1.5 space-y-1">
                  <div className="h-1.5 w-2/3 rounded bg-[#17171c]" />
                  <div className="h-1 w-2/5 rounded bg-[#ff7759]" />
                </div>
              </div>
              <div className="h-4 w-full rounded-full bg-[#17171c] text-white text-[6px] font-medium flex items-center justify-center">
                Live Schedule
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

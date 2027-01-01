"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import InteractiveButton from "@/components/InteractiveButton";
import ProposalDialog from "@/components/ProposalDialog";
import { AI_PRODUCTS, AI_PRODUCT_GROUPS, aiProductDemo, aiProductQuote } from "@/lib/ai-services";
import { playSoftDetent } from "@/lib/book-sounds";

const image = (slug: string, small = false) => `/ai/products/${slug}${small ? "-900" : ""}.webp`;

/** All 12 products by name, with one large screen at a time so it can actually be read. */
export default function ProductExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // /services/ai#crm opens that product
  useEffect(() => {
    const read = () => {
      const i = AI_PRODUCTS.findIndex((p) => `#${p.slug}` === window.location.hash);
      if (i < 0) return;
      setActive(i);
      document.getElementById("products")?.scrollIntoView({ behavior: "instant" });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const pick = (i: number) => {
    if (i !== active) playSoftDetent(1);
    setActive(i);
  };
  const onKey = (e: KeyboardEvent) => {
    const last = AI_PRODUCTS.length - 1;
    const to = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = to > last ? 0 : to < 0 ? last : to;
    pick(i);
    tabs.current[i]?.focus();
  };
  const preload = (slug: string) => {
    new Image().src = image(slug, window.innerWidth < 640 && window.devicePixelRatio < 2);
  };

  return (
    <div className="grid grid-cols-1 gap-7 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-10">
      <div role="tablist" aria-label="Products" onKeyDown={onKey} className="flex flex-col gap-5 lg:gap-6">
        {AI_PRODUCT_GROUPS.map((group) => (
          <div key={group.id} role="presentation">
            <p className="mb-2 text-[13px] text-[#5c5c66]">{group.label}</p>
            <div role="presentation" className="flex flex-wrap gap-1.5 lg:flex-col lg:gap-0 lg:border-t lg:border-[#cfccc5]">
              {AI_PRODUCTS.map((p, i) =>
                p.group !== group.id ? null : (
                  <button
                    key={p.slug}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${p.slug}`}
                    aria-selected={i === active}
                    aria-controls={`product-${p.slug}`}
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => pick(i)}
                    onPointerEnter={() => preload(p.slug)}
                    className={`min-h-11 cursor-pointer rounded-full border px-4 text-left text-sm font-medium transition-colors duration-150 lg:rounded-none lg:border-0 lg:border-b lg:px-3 lg:text-base lg:font-normal ${
                      i === active
                        ? "border-[#17171c] bg-[#17171c] text-white lg:border-[#17171c]"
                        : "border-[#cfccc5] text-[#17171c] hover:bg-white/70"
                    }`}
                  >
                    {p.name}
                  </button>
                )
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="min-w-0">
        {AI_PRODUCTS.map((p, i) => (
          <article key={p.slug} id={`product-${p.slug}`} role="tabpanel" aria-labelledby={`tab-${p.slug}`} hidden={i !== active}>
            <div className="overflow-hidden rounded-[16px] border border-[#cfccc5] bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image(p.slug)}
                srcSet={`${image(p.slug, true)} 900w, ${image(p.slug)} 1800w`}
                sizes="(min-width: 1440px) 1008px, (min-width: 1024px) calc(100vw - 432px), 100vw"
                alt={`${p.name} dashboard with sample data`}
                width={1800}
                height={1125}
                loading="lazy"
                decoding="async"
                className="block aspect-[16/10] h-auto w-full object-cover object-top lg:aspect-[16/9]"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <h3 className="font-display text-[1.75rem] leading-tight tracking-[-0.02em] text-[#17171c] sm:text-[2rem]">{p.name}</h3>
                <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-[#55555e] sm:text-base">{p.line}</p>
              </div>
              <dl className="grid content-start gap-4 text-[15px] leading-relaxed">
                <div>
                  <dt className="text-[13px] text-[#5c5c66]">Includes</dt>
                  <dd className="text-[#17171c]">{p.includes.join(", ")}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[#5c5c66]">A job AI can take over here</dt>
                  <dd className="text-[#17171c]">{p.agent}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={aiProductDemo(p.slug)}
                target="_blank"
                rel="noopener"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#17171c] px-7 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#003c33]"
              >
                Open the {p.name} demo
                <ArrowUpRight size={17} aria-hidden="true" className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <ProposalDialog defaultPackage={aiProductQuote(p.name)}>
                <InteractiveButton effect="sweep" variant="outline" size="lg" showArrow={false}>
                  Get your own version
                </InteractiveButton>
              </ProposalDialog>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

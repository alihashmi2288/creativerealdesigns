const capabilities = [
  "Custom Websites",
  "Shopify Stores",
  "WordPress & Wix",
  "iOS & Android Apps",
  "Google SEO",
  "UI/UX Design",
];

export default function HeroTicker() {
  return (
    <div
      className="cr-hero-ticker mx-auto w-full max-w-[520px] overflow-hidden py-1"
      aria-label="Core studio capabilities"
    >
      <div className="cr-hero-ticker-track flex w-max items-center gap-2.5">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center gap-2.5 pr-2.5"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {capabilities.map((label) => (
              <span
                key={`${copy}-${label}`}
                className="inline-flex items-center whitespace-nowrap rounded-full bg-[#f7f6f3] border border-[#e3e1dc] px-3.5 py-1.5 text-[13px] font-medium font-sans text-[#55555d] leading-none"
              >
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

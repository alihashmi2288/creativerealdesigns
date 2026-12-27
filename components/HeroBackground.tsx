export default function HeroBackground() {
  const sideLines = Array.from({ length: 16 }, (_, i) => i);
  const mobileLines = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div
      className="cr-hero-bg absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-white"
      aria-hidden="true"
    >
      {/* Subtle warm editorial atmospheric wash in brand stone & whisper coral */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 50% 34%, rgba(238, 236, 231, 0.72) 0%, rgba(255, 173, 155, 0.14) 46%, rgba(255, 255, 255, 0) 78%)",
        }}
      />

      <div className="cr-hero-arcs">
      {/* Desktop Left Curved Architectural Lines */}
      <div className="cr-hero-arcs-left">
        {sideLines.map((i) => (
          <span
            key={`l-${i}`}
            className="cr-hero-arc cr-hero-arc-left"
            style={{
              width: `${68 + i * 16}px`,
              height: `${440 + i * 26}px`,
              animationDelay: `${i * 0.24}s`,
            }}
          />
        ))}
      </div>

      {/* Desktop Right Curved Architectural Lines */}
      <div className="cr-hero-arcs-right">
        {sideLines.map((i) => (
          <span
            key={`r-${i}`}
            className="cr-hero-arc cr-hero-arc-right"
            style={{
              width: `${68 + i * 16}px`,
              height: `${440 + i * 26}px`,
              animationDelay: `${i * 0.24}s`,
            }}
          />
        ))}
      </div>

      {/* Mobile (< 810px) Top Horizontal Curved Lines */}
      <div className="cr-hero-arcs-top">
        {mobileLines.map((i) => (
          <span
            key={`t-${i}`}
            className="cr-hero-arc cr-hero-arc-top"
            style={{
              width: `${280 + i * 32}px`,
              height: `${56 + i * 12}px`,
              animationDelay: `${i * 0.24}s`,
            }}
          />
        ))}
      </div>

      </div>

      {/* Progressive bottom white fade into the next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 48%, #ffffff 100%)",
        }}
      />
    </div>
  );
}

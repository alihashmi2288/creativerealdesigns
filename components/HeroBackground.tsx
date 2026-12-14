export default function HeroBackground() {
  return (
    <div
      className="absolute inset-0 z-0 bg-[#ffffff] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Whisper-subtle architectural hairline grid with radial edge fade */}
      <div
        className="absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e8e6e1 1px, transparent 1px), linear-gradient(to bottom, #e8e6e1 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 75% 68% at 50% 42%, #000000 18%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 68% at 50% 42%, #000000 18%, transparent 80%)",
        }}
      />
    </div>
  );
}

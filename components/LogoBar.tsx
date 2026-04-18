"use client";

const LOGOS = [
  "Lumen",
  "Nordic Co.",
  "ALTAIR",
  "maple+",
  "hexagon",
  "Brightwave",
  "Meridian",
  "Verdant",
  "Parallel",
  "Keystone",
];

export default function LogoBar() {
  // Duplicate for seamless loop
  const items = [...LOGOS, ...LOGOS];

  return (
    <section className="py-12 md:py-16 border-y border-ink-900/8 bg-cream overflow-hidden">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-ink-400 font-mono mb-8">
        Trusted by teams at
      </p>
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />

        <div className="flex marquee">
          {items.map((logo, i) => (
            <div
              key={i}
              className="shrink-0 px-10 md:px-14 flex items-center justify-center"
            >
              <span className="text-2xl md:text-3xl font-display italic text-ink-400 whitespace-nowrap">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

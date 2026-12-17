import React from "react";

const ITEMS = [
  "New & part worn tyres",
  "HUNTER wheel alignment",
  "Precision balancing",
  "Puncture repairs",
  "Alloy wheels",
  "Spacers",
  "Wheel refurbishment",
  "Walk-ins welcome",
];

/** Endless scrolling strip of services. */
const Ticker = () => {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink-900 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 px-8 font-display text-2xl font-medium uppercase tracking-wide text-white/80 md:text-3xl"
          >
            {item}
            <span className="h-2 w-2 rotate-45 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;

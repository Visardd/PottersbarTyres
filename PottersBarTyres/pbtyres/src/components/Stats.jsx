import React, { useEffect, useState } from "react";
import { useInView } from "./Reveal";
import { business } from "../data/site";

/** Counts up from 0 to `to` once visible. */
const Counter = ({ to, decimals = 0, suffix = "" }) => {
  const [ref, inView] = useInView(0.4);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    let frame;
    const start = performance.now();
    const duration = 1600;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(to * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const Stats = () => {
  const stats = [
    { value: <Counter to={parseFloat(business.rating)} decimals={1} />, unit: "★", label: "Google rating" },
    { value: <Counter to={parseInt(business.reviewCount, 10)} suffix="+" />, unit: "", label: "Google reviews" },
    { value: <Counter to={100} suffix="%" />, unit: "", label: "Satisfaction guarantee" },
    { value: "Walk-ins", unit: "", label: "No appointment needed" },
  ];

  return (
    <section className="relative bg-ink py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="group relative bg-ink-900 p-8 transition-colors hover:bg-ink-800 md:p-10">
            <div className="whitespace-nowrap font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl xl:text-6xl">
              {s.value}
              {s.unit && <span className="ml-1 text-2xl text-accent md:text-3xl">{s.unit}</span>}
            </div>
            <p className="hud-label mt-3">{s.label}</p>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;

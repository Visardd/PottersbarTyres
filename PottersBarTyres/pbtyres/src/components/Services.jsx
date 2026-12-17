import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal, { SectionLabel } from "./Reveal";
import { business, services } from "../data/site";

/** Updates the --x / --y CSS variables so the card glow follows the mouse. */
const trackPointer = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

const Services = () => (
  <section id="services" className="relative overflow-hidden bg-ink py-28 md:py-36">
    <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0 opacity-50" />
    <div className="relative mx-auto max-w-7xl px-6">
      <Reveal>
        <SectionLabel index="01">Services</SectionLabel>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
            Engineered
            <br />
            <span className="text-white/40">for the road.</span>
          </h2>
          <p className="max-w-md text-white/60">
            We don't just change tyres. Every job gets the same meticulous attention to safety, balance
            and performance — whatever you drive.
          </p>
        </div>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.title} delay={i % 4} className="h-full">
              <div
                onMouseMove={trackPointer}
                className="spotlight group flex h-full flex-col rounded-2xl border border-white/10 bg-ink-900/80 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="mb-10 flex items-start justify-between">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-white/80 transition-colors group-hover:border-accent/50 group-hover:text-accent">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-xs text-white/30">S/{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-xl font-medium">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{service.desc}</p>
              </div>
            </Reveal>
          );
        })}

        {/* CTA tile fills the 8th slot */}
        <Reveal delay={3} className="h-full">
          <a
            href={business.phoneHref}
            className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-accent p-7 text-snow shadow-glow transition hover:bg-accent-soft"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[18px] border-snow/15" />
            <div className="absolute -right-2 -top-2 h-24 w-24 rounded-full border-[10px] border-snow/10" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-snow/80">Not sure what you need?</span>
            <div>
              <p className="font-display text-2xl font-semibold leading-tight">Call us for a quote</p>
              <p className="mt-2 flex items-center gap-2 font-mono text-sm">
                {business.phone}
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </div>
          </a>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Services;

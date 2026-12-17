import React from "react";
import { ArrowUpRight, Crosshair, Zap, BadgePoundSterling } from "lucide-react";
import Reveal, { SectionLabel } from "./Reveal";
import { business } from "../data/site";
import { cld } from "../utils/cloudinary";

const ABOUT_PHOTO = "https://res.cloudinary.com/dh4m8u7in/image/upload/v1764452048/bently_h83stt.png";

const pillars = [
  { icon: Crosshair, title: "Precision", text: "HUNTER alignment and modern balancing kit." },
  { icon: Zap, title: "Speed", text: "Quick, no-fuss service. Walk-ins welcome." },
  { icon: BadgePoundSterling, title: "Honest pricing", text: "We'll never sell you a tyre you don't need." },
];

const About = () => (
  <section id="about" className="relative overflow-hidden bg-ink py-28 md:py-36">
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24">
      <Reveal className="relative">
        <div className="hud-corners relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
          <img
            src={cld(ABOUT_PHOTO, "f_auto,q_auto,w_1100")}
            alt="Rolls-Royce Ghost in the Potters Bar Tyres workshop"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1500ms] ease-out hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <div className="glass absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl px-5 py-4">
            <div>
              <p className="hud-label">Now in the bay</p>
              <p className="mt-1 font-display text-lg">Rolls-Royce Ghost</p>
            </div>
            <span className="h-2 w-2 animate-blink rounded-full bg-accent" />
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-64 w-64 rounded-full bg-accent/25 blur-[120px]" />
      </Reveal>

      <div>
        <Reveal>
          <SectionLabel index="03">About</SectionLabel>
          <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
            Driven by
            <br />
            <span className="bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">quality.</span>
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <div className="mt-8 space-y-5 text-lg font-light leading-relaxed text-white/65">
            <p>
              At Potters Bar Tyres, tyre safety shouldn't be complicated. From everyday runarounds to
              supercars, we've built a reputation on Summit Road that speaks for itself.
            </p>
            <p>
              With a {business.rating}-star rating from {business.reviewCount} Google reviews, our community
              trusts us because we value honesty over sales.
            </p>
          </div>
        </Reveal>
        <Reveal delay={2}>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <Icon size={20} className="text-accent" strokeWidth={1.5} />
                <p className="mt-4 font-display font-medium">{title}</p>
                <p className="mt-1 text-sm text-white/50">{text}</p>
              </div>
            ))}
          </div>
          <a
            href={business.directions}
            target="_blank"
            rel="noreferrer"
            className="group mt-10 inline-flex items-center gap-2 border-b border-white/30 pb-1 font-mono text-xs uppercase tracking-[0.2em] transition hover:border-accent hover:text-accent"
          >
            Get directions
            <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </div>

    <div className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 select-none font-display text-[18rem] font-bold leading-none text-white/[0.025]">
      TYRES
    </div>
  </section>
);

export default About;

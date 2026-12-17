import React, { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Phone, Star } from "lucide-react";
import { business, heroSlides } from "../data/site";
import { cld } from "../utils/cloudinary";
import OpenBadge from "./OpenBadge";

const SLIDE_MS = 6000;

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the progress bar animation
  const count = heroSlides.length;

  const go = useCallback(
    (index) => {
      setCurrent((index + count) % count);
      setCycle((c) => c + 1);
    },
    [count]
  );

  useEffect(() => {
    const id = setTimeout(() => go(current + 1), SLIDE_MS);
    return () => clearTimeout(id);
  }, [current, cycle, go]);

  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      {/* Slides */}
      {heroSlides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== current}
        >
          <img
            src={cld(slide.src, "f_auto,q_auto,w_2000")}
            alt=""
            loading={i === 0 ? "eager" : "lazy"}
            className={`h-full w-full object-cover ${i === current ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}

      {/* Overlays: tint, vignette, grid, scanline */}
      <div className="absolute inset-0 bg-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
      <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0 opacity-60" />
      <div className="scanline pointer-events-none absolute inset-x-0 top-0 h-32 animate-scan" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-accent/20 blur-[140px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-20">
        <div className="mb-6 flex flex-wrap items-center gap-3 opacity-0 [animation:fadeUp_0.9s_0.1s_forwards]">
          <OpenBadge />
          <span className="hud-label hidden sm:inline">
            {business.addressLine1} · {business.addressLine2}
          </span>
        </div>

        <h1 className="font-display text-[15vw] font-semibold leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-[9rem]">
          <span className="block opacity-0 [animation:fadeUp_0.9s_0.25s_forwards]">Precision</span>
          <span className="block opacity-0 [animation:fadeUp_0.9s_0.4s_forwards]">
            in{" "}
            <span className="text-glow bg-gradient-to-r from-accent via-accent-soft to-white bg-clip-text text-transparent">
              Motion.
            </span>
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-white/70 opacity-0 [animation:fadeUp_0.9s_0.55s_forwards]">
          The highest rated tyre service in Potters Bar. HUNTER alignment, precision balancing and
          honest prices — walk in, drive out safer.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 opacity-0 [animation:fadeUp_0.9s_0.7s_forwards]">
          <a
            href={business.phoneHref}
            className="group flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] shadow-glow transition hover:bg-accent-soft"
          >
            <Phone size={16} />
            {business.phone}
          </a>
          <a
            href={business.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="glass flex items-center gap-3 rounded-full px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] transition hover:border-[#25D366]/60 hover:bg-[#25D366]/10"
          >
            <MessageCircle size={16} className="text-[#25D366]" />
            WhatsApp
          </a>
          <a
            href="#services"
            className="group hidden items-center gap-2 px-2 font-mono text-xs uppercase tracking-[0.2em] text-white/70 hover:text-white sm:flex"
          >
            Explore
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Telemetry panel (desktop) */}
      <div className="glass hud-corners absolute right-6 top-1/2 z-10 hidden w-72 -translate-y-1/2 rounded-xl p-6 xl:block animate-float">
        <p className="hud-label mb-4">{"// Google rating"}</p>
        <div className="flex items-end gap-3">
          <span className="font-display text-6xl font-semibold leading-none">{business.rating}</span>
          <div className="mb-1 flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </div>
        </div>
        <p className="mt-2 font-mono text-xs text-white/50">{business.reviewCount} verified reviews</p>
        <div className="my-5 h-px bg-white/10" />
        <dl className="space-y-3 font-mono text-xs">
          {[
            ["Alignment", "HUNTER"],
            ["Walk-ins", "Welcome"],
            ["Stock", "New & part worn"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <dt className="uppercase tracking-widest text-white/40">{k}</dt>
              <dd className="text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Slide controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-6 pb-8">
          <div className="flex-1">
            <div className="mb-3 flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em]">
              <span className="text-white">{String(current + 1).padStart(2, "0")}</span>
              <span className="text-white/30">/ {String(count).padStart(2, "0")}</span>
              <span className="ml-2 hidden text-white/50 sm:inline">{heroSlides[current].label}</span>
            </div>
            <div className="flex max-w-md gap-2">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show slide ${i + 1}`}
                  className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/15"
                >
                  {i < current && <span className="absolute inset-0 bg-white/60" />}
                  {i === current && (
                    <span key={cycle} className="absolute inset-0 origin-left animate-progress bg-accent" />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(current - 1)}
              aria-label="Previous slide"
              className="glass rounded-full p-3 transition hover:border-accent hover:text-accent"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(current + 1)}
              aria-label="Next slide"
              className="glass rounded-full p-3 transition hover:border-accent hover:text-accent"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

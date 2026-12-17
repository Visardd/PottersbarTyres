import React from "react";
import { Quote, Star } from "lucide-react";
import Reveal, { SectionLabel } from "./Reveal";
import { business, reviews } from "../data/site";

const Reviews = () => (
  <section id="reviews" className="relative overflow-hidden bg-ink-900 py-28 md:py-36">
    <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0 opacity-40" />
    <div className="relative mx-auto max-w-7xl px-6">
      <Reveal className="text-center">
        <SectionLabel index="04" className="justify-center">
          Reviews
        </SectionLabel>
        <div className="mt-8 flex justify-center gap-1 text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={22} fill="currentColor" />
          ))}
        </div>
        <h2 className="mt-6 font-display text-5xl font-semibold tracking-tight md:text-7xl">
          “Legendary service.”
        </h2>
        <p className="hud-label mt-5">
          Rated {business.rating} · {business.reviewCount} Google reviews
        </p>
      </Reveal>

      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i} className="h-full">
            <figure className="glass flex h-full flex-col justify-between rounded-2xl p-8 transition hover:border-white/25">
              <div>
                <Quote size={28} className="text-accent" />
                <blockquote className="mt-6 text-lg font-light leading-relaxed text-white/80">“{r.quote}”</blockquote>
              </div>
              <figcaption className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="font-display font-medium">{r.name}</span>
                <span className="flex text-yellow-400">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={12} fill="currentColor" />
                  ))}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;

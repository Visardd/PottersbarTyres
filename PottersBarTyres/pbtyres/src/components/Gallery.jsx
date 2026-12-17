import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Instagram, X } from "lucide-react";
import Reveal, { SectionLabel } from "./Reveal";
import { business, gallery } from "../data/site";
import { cld } from "../utils/cloudinary";

const thumbOf = (item) => item.thumb || cld(item.src, "f_auto,q_auto,w_900");
const fullOf = (item) => cld(item.src, "f_auto,q_auto,w_2000");

const Lightbox = ({ index, onClose, onNav }) => {
  const item = gallery[index];
  const touchX = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <div
      data-theme="dark"
      className="fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-xl [animation:fadeUp_0.35s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex items-center justify-between px-5 py-4 font-mono text-xs uppercase tracking-[0.2em]">
        <span className="text-white/60">
          <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(gallery.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="glass rounded-full p-3 transition hover:border-accent hover:text-accent"
          aria-label="Close gallery"
        >
          <X size={18} />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20">
        <img
          key={item.src}
          src={fullOf(item)}
          alt={item.title}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[78vh] max-w-full rounded-lg object-contain shadow-2xl shadow-black [animation:fadeUp_0.4s_ease-out]"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNav(-1);
          }}
          className="glass absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full p-4 transition hover:border-accent hover:text-accent md:block"
          aria-label="Previous photo"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNav(1);
          }}
          className="glass absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full p-4 transition hover:border-accent hover:text-accent md:block"
          aria-label="Next photo"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="px-5 pb-8 text-center">
        <p className="hud-label text-accent">{item.tag}</p>
        <p className="mt-2 font-display text-xl">{item.title}</p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 md:hidden">Swipe to browse</p>
      </div>
    </div>
  );
};

const Gallery = () => {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);
  const nav = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length)),
    []
  );

  return (
    <section id="gallery" className="relative bg-ink-900 py-28 md:py-36">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[160px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel index="02">Gallery</SectionLabel>
          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              Fresh off
              <br />
              <span className="text-white/40">the ramp.</span>
            </h2>
            <a
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 self-start font-mono text-xs uppercase tracking-[0.2em] text-white/60 transition hover:text-white md:self-auto"
            >
              <Instagram size={16} className="text-accent" />
              More on {business.instagramHandle}
            </a>
          </div>
        </Reveal>

        <div className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((item, i) => (
            <Reveal key={item.src} delay={i % 3} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(i)}
                className="hud-corners group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-ink-800 text-left"
                style={{ aspectRatio: `${item.w} / ${item.h}` }}
                aria-label={`Open photo: ${item.title}`}
              >
                <img
                  src={thumbOf(item)}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute right-3 top-3 rounded-full bg-ink/60 p-2 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <Expand size={14} />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="hud-label text-accent">{item.tag}</p>
                  <p className="mt-1 font-display text-lg font-medium leading-tight">{item.title}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null && <Lightbox index={active} onClose={close} onNav={nav} />}
    </section>
  );
};

export default Gallery;

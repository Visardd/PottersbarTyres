import React, { useEffect, useState } from "react";
import { Menu, X, Instagram, MessageCircle, Phone } from "lucide-react";
import { business, navLinks } from "../data/site";
import { cld } from "../utils/cloudinary";
import ThemeToggle, { useTheme } from "./ThemeToggle";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 40);
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress bar */}
      <div
        className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent-deep via-accent to-accent-soft"
        style={{ transform: `scaleX(${progress})` }}
      />

      <nav
        // Over the photo hero the bar stays dark; once scrolled it follows the theme
        data-theme={!scrolled && !open ? "dark" : undefined}
        className={`mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-500 md:px-6 ${
          scrolled ? "glass mx-3 py-2 shadow-2xl shadow-black/25 md:mx-auto" : "py-4"
        }`}
      >
        <a href="#top" className="relative z-50 flex items-center" aria-label="PB Tyres home">
          <img
            src={cld(business.logo, "f_auto,q_auto,w_320")}
            alt="PB Tyres logo"
            className={`logo-adaptive w-auto transition-all duration-500 ${scrolled ? "h-12" : "h-16 md:h-20"}`}
          />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative font-mono text-xs uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
            >
              <span className="mr-1 text-accent/70">0{i + 1}</span>
              {link.name}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle theme={theme} onToggle={toggleTheme} className="mr-1" />
          <a
            href={business.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <Instagram size={18} />
          </a>
          <a
            href={business.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="rounded-full p-2 text-white/70 transition hover:bg-[#25D366]/20 hover:text-[#25D366]"
          >
            <MessageCircle size={18} />
          </a>
          <a
            href={business.phoneHref}
            className="ml-2 flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-snow shadow-glow transition hover:bg-accent-soft"
          >
            <Phone size={14} />
            Call now
          </a>
        </div>

        {/* Mobile: theme switch + menu button */}
        <div className="relative z-50 flex items-center gap-2 lg:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
          type="button"
          onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" />
        <ul className="relative space-y-5">
          {navLinks.map((link, i) => (
            <li
              key={link.name}
              className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
            >
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 font-display text-4xl font-medium text-white"
              >
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="relative mt-12 flex flex-col gap-3">
          <a
            href={business.phoneHref}
            className="flex items-center justify-center gap-3 rounded-xl bg-accent py-4 font-mono text-sm uppercase tracking-widest text-snow shadow-glow"
          >
            <Phone size={16} /> {business.phone}
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={business.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="glass flex items-center justify-center gap-2 rounded-xl py-3 text-sm"
            >
              <MessageCircle size={16} className="text-[#25D366]" /> WhatsApp
            </a>
            <a
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
              className="glass flex items-center justify-center gap-2 rounded-xl py-3 text-sm"
            >
              <Instagram size={16} className="text-accent" /> Instagram
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

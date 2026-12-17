import React from "react";
import { Instagram, MessageCircle } from "lucide-react";
import { business, navLinks } from "../data/site";

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-white/10 bg-ink pb-28 pt-20 lg:pb-12">
    <div className="mx-auto max-w-7xl px-6">
      <p className="select-none font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-white/[0.04] lg:text-[14rem]">
        PB TYRES
      </p>
      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <p className="font-display text-2xl font-bold">
          PB<span className="text-accent">.</span>Tyres
        </p>
        <nav className="flex flex-wrap gap-6">
          {navLinks.map((l) => (
            <a key={l.name} href={l.href} className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 hover:text-white">
              {l.name}
            </a>
          ))}
        </nav>
        <div className="flex gap-3">
          <a
            href={business.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="rounded-full border border-white/10 p-3 text-white/60 transition hover:border-accent hover:text-accent"
          >
            <Instagram size={18} />
          </a>
          <a
            href={business.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="rounded-full border border-white/10 p-3 text-white/60 transition hover:border-[#25D366] hover:text-[#25D366]"
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
      <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/30 md:flex-row">
        <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
        <span>
          {business.addressLine1}, {business.addressLine2}
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;

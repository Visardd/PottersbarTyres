import React from "react";
import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import Reveal, { SectionLabel } from "./Reveal";
import OpenBadge, { useOpenStatus } from "./OpenBadge";
import { business, hoursTable } from "../data/site";

const Contact = () => {
  const { today } = useOpenStatus();

  return (
    <section id="contact" className="relative bg-ink py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel index="05">Contact</SectionLabel>
          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              Pull in.
              <br />
              <span className="text-white/40">We'll sort it.</span>
            </h2>
            <OpenBadge />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            <Reveal className="h-full">
              <a
                href={business.directions}
                target="_blank"
                rel="noreferrer"
                className="group glass flex h-full items-start gap-5 rounded-2xl p-6 transition hover:border-accent/50"
              >
                <MapPin className="mt-1 shrink-0 text-accent" size={20} />
                <div className="flex-1">
                  <p className="hud-label">Address</p>
                  <p className="mt-2 text-lg">
                    {business.addressLine1},
                    <br />
                    {business.addressLine2}
                  </p>
                </div>
                <ArrowUpRight size={18} className="text-white/40 transition group-hover:text-accent" />
              </a>
            </Reveal>

            <Reveal delay={1} className="h-full">
              <div className="glass flex h-full items-start gap-5 rounded-2xl p-6">
                <Phone className="mt-1 shrink-0 text-accent" size={20} />
                <div>
                  <p className="hud-label">Phone</p>
                  <a href={business.phoneHref} className="mt-2 block text-lg transition hover:text-accent">
                    {business.phone}
                  </a>
                  <a href={business.landlineHref} className="block text-lg text-white/70 transition hover:text-accent">
                    {business.landline}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={2} className="h-full sm:col-span-2 lg:col-span-1">
              <div className="glass flex h-full items-start gap-5 rounded-2xl p-6">
                <Clock className="mt-1 shrink-0 text-accent" size={20} />
                <div className="flex-1">
                  <p className="hud-label">Opening hours</p>
                  <ul className="mt-3 space-y-2 font-mono text-[13px] sm:text-sm">
                    {hoursTable.map((row) => {
                      const isToday = row.days.includes(today);
                      return (
                        <li
                          key={row.label}
                          className={`flex justify-between gap-4 rounded-md px-2 py-1 ${
                            isToday ? "bg-accent/10 text-white" : "text-white/60"
                          }`}
                        >
                          <span className="whitespace-nowrap">
                            {row.label}
                            {isToday && <span className="ml-2 text-[10px] uppercase tracking-widest text-accent">Today</span>}
                          </span>
                          <span className={`whitespace-nowrap ${row.time === "Closed" ? "text-accent" : ""}`}>{row.time}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={3} className="sm:col-span-2 lg:col-span-1">
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 font-mono text-xs uppercase tracking-[0.15em] text-ink transition hover:brightness-110"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-accent to-orange-500 py-4 font-mono text-xs uppercase tracking-[0.15em] transition hover:brightness-110"
                >
                  <Instagram size={16} /> Instagram
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={1} className="lg:col-span-3">
            <div className="hud-corners relative h-[420px] overflow-hidden rounded-2xl border border-white/10 lg:h-full lg:min-h-[520px]">
              <iframe
                src={business.mapEmbed}
                title="Potters Bar Tyres location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
                style={{ filter: "invert(92%) hue-rotate(180deg) saturate(0.6) contrast(0.9)" }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;

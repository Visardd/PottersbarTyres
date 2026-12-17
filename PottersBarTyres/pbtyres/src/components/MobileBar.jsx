import React, { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { business } from "../data/site";

/** Sticky Call / WhatsApp bar on phones, shown after scrolling past the hero. */
const MobileBar = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-ink/80 p-2 backdrop-blur-xl transition-all duration-500 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <a
        href={business.phoneHref}
        className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-snow shadow-glow"
      >
        <Phone size={16} /> Call
      </a>
      <a
        href={business.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-coal"
      >
        <MessageCircle size={16} /> WhatsApp
      </a>
    </div>
  );
};

export default MobileBar;

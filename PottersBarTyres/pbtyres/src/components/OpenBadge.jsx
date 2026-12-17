import React, { useEffect, useState } from "react";
import { getOpenStatus } from "../utils/openStatus";

export const useOpenStatus = () => {
  const [status, setStatus] = useState(() => getOpenStatus());
  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus()), 60 * 1000);
    return () => clearInterval(id);
  }, []);
  return status;
};

/** Live "Open now / Closed" pill based on the workshop's hours (UK time). */
const OpenBadge = ({ className = "" }) => {
  const { open, label } = useOpenStatus();
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] backdrop-blur ${
        open
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
          : "border-white/15 bg-white/5 text-white/60"
      } ${className}`}
    >
      <span className="relative flex h-2 w-2">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-400" : "bg-accent"}`} />
      </span>
      {label}
    </span>
  );
};

export default OpenBadge;

import React, { useEffect, useRef, useState } from "react";

/** Fades/slides children in the first time they scroll into view. */
export const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
};

const Reveal = ({ children, className = "", delay = 0, as: Tag = "div" }) => {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay * 100}ms` }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

/** Section heading with a monospace index, e.g. "// 02 — Services" */
export const SectionLabel = ({ index, children, className = "" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <span className="h-px w-10 bg-accent" />
    <span className="hud-label text-accent">
      {index} <span className="text-white/40">/</span> {children}
    </span>
  </div>
);

export default Reveal;

"use client";

import { useEffect, useRef } from "react";

const COUNTERS = [
  { target: 50, suffix: "+", label: "Projects Completed" },
  { target: 3, suffix: "+", label: "Years Experience" },
  { target: 15, suffix: "+", label: "Happy Clients" },
];

function animateCounter(
  el: HTMLElement,
  target: number,
  duration: number,
  suffix: string
) {
  const start = performance.now();
  const step = (now: number) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.floor(eased * target));
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(step);
}

export default function Counters() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const target = parseInt(el.dataset.target || "0", 10);
            const duration = parseInt(el.dataset.duration || "2000", 10);
            const suffix = el.dataset.suffix || "";
            animateCounter(el, target, duration, suffix);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    refs.current.forEach((c) => c && observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="counter-row">
      {COUNTERS.map((c, i) => (
        <div className="counter-card reveal" key={c.label}>
          <div
            className="counter-number"
            data-target={c.target}
            data-duration={2000}
            data-suffix={c.suffix}
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            0
          </div>
          <div className="counter-label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useEffect } from "react";

export function useScrollReveal(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const reveals = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-scale"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);
}

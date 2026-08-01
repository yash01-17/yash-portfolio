"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ("ontouchstart" in window) {
      if (cursorRef.current) cursorRef.current.style.display = "none";
      if (ringRef.current) ringRef.current.style.display = "none";
      return;
    }

    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = mx - 6 + "px";
        cursorRef.current.style.top = my - 6 + "px";
      }
    };

    const animRing = () => {
      rx += (mx - rx - 18) * 0.12;
      ry += (my - ry - 18) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = rx + "px";
        ringRef.current.style.top = ry + "px";
      }
      requestAnimationFrame(animRing);
    };

    document.addEventListener("mousemove", onMove);
    animRing();

    const selectors =
      "a, .tag, .skill-card, .project-card, .style-pill, button";
    const els = document.querySelectorAll(selectors);
    const enter = () => {
      if (cursorRef.current) cursorRef.current.style.transform = "scale(2)";
      if (ringRef.current) {
        ringRef.current.style.transform = "scale(1.4)";
        ringRef.current.style.borderColor = "rgba(212,168,83,0.8)";
      }
    };
    const leave = () => {
      if (cursorRef.current) cursorRef.current.style.transform = "scale(1)";
      if (ringRef.current) {
        ringRef.current.style.transform = "scale(1)";
        ringRef.current.style.borderColor = "rgba(212,168,83,0.5)";
      }
    };
    els.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
      els.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor" id="cursor" ref={cursorRef} aria-hidden="true" />
      <div
        className="cursor-ring"
        id="cursor-ring"
        ref={ringRef}
        aria-hidden="true"
      />
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const PHRASES = [
  "Turning frames into feelings",
  "Cinematic storytelling",
  "Smooth transitions",
];

export default function Hero() {
  const typingRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = typingRef.current;
    if (!el) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      const current = PHRASES[phraseIndex];
      if (!current) return;

      if (isPaused) {
        isPaused = false;
        isDeleting = true;
        timeout = setTimeout(type, 800);
        return;
      }

      if (!isDeleting) {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          if (PHRASES.length > 1) {
            isPaused = true;
            timeout = setTimeout(type, 2500);
            return;
          }
          return;
        }
        timeout = setTimeout(type, 60 + Math.random() * 40);
      } else {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
          timeout = setTimeout(type, 400);
          return;
        }
        timeout = setTimeout(type, 30 + Math.random() * 20);
      }
    };

    timeout = setTimeout(type, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-photo h0">
        <Image
          src="/profile.jpg"
          alt="Yash Gajare - Video Editor"
          width={100}
          height={100}
          priority
          style={{
            objectFit: "cover",
            objectPosition: "center 20%",
            width: "100%",
            height: "100%",
          }}
        />
      </div>
      <div className="hero-eyebrow h1">Video Editor · India</div>
      <h1 className="hero-name h2">
        Yash
        <br />
        Gajare
      </h1>
      <p className="hero-tagline h3">
        &ldquo;
        <span className="typing-text" ref={typingRef} />
        <span className="typing-cursor">|</span>
        &rdquo;
      </p>
      <div className="hero-tags h4">
        <span className="tag">Cinematic</span>
        <span className="tag">Smooth Transitions</span>
        <span className="tag">Storytelling</span>
        <span className="tag">1–3 Years</span>
      </div>
      <div className="contact-bar h5">
        <a
          className="contact-item"
          href="tel:9322411688"
          aria-label="Call 9322411688"
        >
          <i className="ti ti-phone" /> 9322411688
        </a>
        <a
          className="contact-item"
          href="https://instagram.com/yash.___.01"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram profile"
        >
          <i className="ti ti-brand-instagram" /> @yash.___.01
        </a>
        <span className="contact-item">
          <i className="ti ti-map-pin" /> Pune, Maharashtra
        </span>
      </div>
    </section>
  );
}

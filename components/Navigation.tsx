"use client";

import { useEffect, useState, useCallback } from "react";

const LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#style", label: "Style" },
  { href: "#tools", label: "Tools" },
  { href: "#experience", label: "Experience" },
  { href: "#working", label: "Current" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [active, setActive] = useState("hero");
  const [lastScroll, setLastScroll] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const fill = document.getElementById("scroll-progress-fill");
    if (fill) {
      fill.style.width = `${(scrollY / maxScroll) * 100}%`;
    }

    const sections = document.querySelectorAll("section[id]");
    let current = "";
    sections.forEach((section) => {
      const el = section as HTMLElement;
      const top = el.offsetTop - 100;
      const height = el.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        current = el.getAttribute("id") || "";
      }
    });
    if (current) setActive(current);

    if (scrollY > lastScroll && scrollY > 100) {
      setNavHidden(true);
    } else {
      setNavHidden(false);
    }
    setLastScroll(scrollY);
  }, [lastScroll]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [handleScroll]);

  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  return (
    <nav
      className={`nav${navHidden ? " nav-hidden" : ""}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="nav-inner">
        <a
          href="#hero"
          className="nav-logo"
          aria-label="Home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#hero");
          }}
        >
          YG
        </a>
        <button
          className={`nav-hamburger${open ? " active" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <div
          className={`nav-links${open ? " open" : ""}`}
          role="menubar"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link${
                active === link.href.slice(1) ? " active" : ""
              }`}
              role="menuitem"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

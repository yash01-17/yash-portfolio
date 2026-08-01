"use client";

import { useState } from "react";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "event", label: "Event" },
  { key: "gaming", label: "Gaming" },
  { key: "brand", label: "Brand" },
  { key: "film", label: "Film" },
];

const PROJECTS = [
  {
    num: "01",
    type: "Event Highlight",
    name: "Robowars 2025",
    client: "Robowars India",
    desc: "Official highlight reel for India's largest robotics battle event — fast cuts, impactful sound design, cinematic slow-mo.",
    filter: "event",
  },
  {
    num: "02",
    type: "Gaming Montage",
    name: "Frag Reel",
    client: "Personal Project",
    desc: "High-energy montage synced to beats with motion graphics overlays, smooth color grading, and dynamic transitions.",
    filter: "gaming",
  },
  {
    num: "03",
    type: "Brand Reel",
    name: "Client Promo",
    client: "Freelance",
    desc: "Short-form commercial reel — clean aesthetic, on-brand color grading, and punchy storytelling under 60 seconds.",
    filter: "brand",
  },
  {
    num: "04",
    type: "Short Film",
    name: "Cinematic Edit",
    client: "Personal Project",
    desc: "Story-driven short exploring mood through pacing, color, and sound — narrative editing beyond commercial work.",
    filter: "film",
  },
];

export default function ProjectsSection() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filter === active);

  return (
    <section className="section" id="projects">
      <div className="section-label reveal">Projects</div>
      <div className="project-filters reveal">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`project-filter${active === f.key ? " active" : ""}`}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {filtered.map((p, i) => (
          <div
            key={p.num}
            className="project-card reveal-scale"
            style={{ transitionDelay: `${0.05 + i * 0.07}s` }}
            data-type={p.filter}
          >
            <div className="project-num">{p.num}</div>
            <div className="project-type">{p.type}</div>
            <div className="project-name">{p.name}</div>
            <div className="project-client">{p.client}</div>
            <div className="project-desc">{p.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

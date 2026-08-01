"use client";

import Image from "next/image";
import { useState } from "react";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "nle", label: "NLE" },
  { key: "motion", label: "Motion" },
  { key: "color", label: "Color" },
  { key: "shorts", label: "Shorts" },
];

const TOOLS = [
  {
    name: "Premiere Pro",
    type: "Primary NLE",
    filter: "nle",
    image: "/icons/premiere.png",
  },
  {
    name: "After Effects",
    type: "Motion graphics",
    filter: "motion",
    image: "/icons/after-effects.png",
  },
  {
    name: "DaVinci Resolve",
    type: "Color grading",
    filter: "color",
    image: "/icons/resolve.png",
  },
  {
    name: "CapCut",
    type: "Reels & shorts",
    filter: "shorts",
    image: "/icons/capcut.png",
  },
];

export default function ToolsSection() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? TOOLS : TOOLS.filter((t) => t.filter === active);

  return (
    <section className="section" id="tools">
      <div className="section-label reveal">Tools</div>
      <div className="skill-filters reveal">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`skill-filter${active === f.key ? " active" : ""}`}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="skills-grid">
        {filtered.map((tool, i) => (
          <div
            key={tool.name}
            className="skill-card reveal-scale"
            style={{ transitionDelay: `${0.05 + i * 0.07}s` }}
            data-type={tool.filter}
          >
            <div className="tool-logo" style={{ overflow: "hidden" }}>
              <Image
                src={tool.image}
                alt={`${tool.name} icon`}
                width={24}
                height={24}
                unoptimized
                style={{ objectFit: "contain", width: 24, height: 24 }}
              />
            </div>
            <div>
              <div className="skill-name">{tool.name}</div>
              <div className="skill-type">{tool.type}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

const EXPERIENCES = [
  {
    role: "Official Video Editor",
    company: "Mahir Investment Advisors",
    desc: "Creating podcasts, talking head videos, social media marketing content, and motion graphics for Mahir Investment Advisors. Editing engaging financial content, optimizing videos for social platforms, and delivering professional visual storytelling.",
  },
  {
    role: "Freelance Video Editor",
    company: "Independent Clients",
    desc: "Reels, brand promos, social media content, and cinematic edits for various clients across niches.",
  },
];

export default function ExperienceSection() {
  return (
    <section className="section" id="experience">
      <div className="section-label reveal">Experience</div>
      <div className="exp-list">
        {EXPERIENCES.map((exp, i) => (
          <div
            key={exp.role}
            className="exp-item reveal-left"
            style={i > 0 ? { transitionDelay: "0.15s" } : undefined}
          >
            <div className="exp-line">
              <div className="exp-dot" />
              <div className="exp-tail" />
            </div>
            <div>
              <div className="exp-role">{exp.role}</div>
              <div className="exp-company">{exp.company}</div>
              <div className="exp-desc">{exp.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

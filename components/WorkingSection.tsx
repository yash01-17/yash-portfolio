"use client";

const TECH = [
  "Premiere Pro",
  "After Effects",
  "Cinematic Color Grading",
  "Sound Design",
  "Multi-Cam Editing",
];

export default function WorkingSection() {
  return (
    <section className="section" id="working">
      <div className="section-label reveal">Currently Working</div>
      <div className="current-working reveal">
        <div className="cw-header">
          <div>
            <div className="cw-role">Video Editor</div>
            <div className="cw-company">Mahir Investment Advisors</div>
            <div className="cw-duration">Present</div>
          </div>
          <div className="cw-status working">
            <span className="dot-pulse" style={{ background: "#eab308" }} />{" "}
            Currently Working
          </div>
        </div>
        <p className="cw-desc">
          Creating podcasts, talking head videos, social media marketing
          content, and motion graphics for Mahir Investment Advisors. Editing
          engaging financial content, optimizing videos for social platforms,
          and delivering professional visual storytelling.
        </p>
        <div className="cw-tech">
          {TECH.map((t) => (
            <span key={t} className="cw-tech-item">
              {t}
            </span>
          ))}
        </div>
        <a
          className="cw-cta"
          href="#contact"
          aria-label="Contact me about your project"
          onClick={(e) => {
            e.preventDefault();
            document
              .querySelector("#contact")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <i className="ti ti-mail" /> Contact Me
        </a>
      </div>
    </section>
  );
}

"use client";

const PILLS = [
  "Clean cuts",
  "Motion graphics",
  "Color grading",
  "Cinematic",
  "Storytelling",
];

export default function StyleSection() {
  return (
    <section className="section" id="style">
      <div className="section-label reveal">Editing Style</div>
      <p className="style-desc reveal">
        Cinematic storytelling with smooth transitions and purposeful cuts —
        crafting visuals that don&rsquo;t just look good, but feel right.
      </p>
      <div className="style-pills">
        {PILLS.map((pill, i) => (
          <span
            key={pill}
            className="style-pill reveal"
            style={{ transitionDelay: `${0.05 * (i + 1)}s` }}
          >
            {pill}
          </span>
        ))}
      </div>
    </section>
  );
}

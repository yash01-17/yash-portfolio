import React from "react";

const DRIVE_URL =
  "https://drive.google.com/drive/folders/1quP3Goj8ypx3l9PUDeKAWiWp2xGIjnnq?usp=drive_link";

export default function WorkSamples() {
  return (
    <section className="section" id="work-samples">
      <div className="section-label reveal">Featured Work</div>
      <div
        className="work-samples-card reveal"
        role="group"
        aria-labelledby="work-samples-title"
      >
        <div className="work-samples-content">
          <div className="work-samples-copy">
            <div className="work-samples-badge">Video Portfolio</div>
            <h3 id="work-samples-title" className="work-samples-title">
              Work Samples
            </h3>
            <p className="work-samples-subtitle">
              Explore my portfolio of professional video editing, motion graphics,
              advertisements, social media creatives, branding projects, and
              creative work.
            </p>
            <p className="work-samples-description">
              Browse a curated collection of polished edits, brand-forward visuals,
              and campaign-ready assets designed to make a lasting impression.
            </p>
            <div className="work-samples-tags" aria-label="Work categories">
              <span className="work-samples-tag">Video Editing</span>
              <span className="work-samples-tag">Motion Graphics</span>
              <span className="work-samples-tag">Branding</span>
              <span className="work-samples-tag">Social Creatives</span>
            </div>
          </div>

          <a
            className="work-samples-button"
            href={DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open my Google Drive portfolio in a new tab"
          >
            <span className="work-samples-button-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M7 4h6l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
                <path d="M13 4v4h4" />
                <path d="M8 13h8" />
                <path d="M8 17h5" />
              </svg>
            </span>
            <span>View Portfolio</span>
            <span className="work-samples-button-icon work-samples-button-icon--muted" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

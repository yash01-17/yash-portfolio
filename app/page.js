"use client";

import usePortfolioEffects from "./usePortfolioEffects";

export default function Home() {
  usePortfolioEffects();

  const year = new Date().getFullYear();

  return (
    <>
      {/* LOADING SCREEN */}
      <div className="loading-screen" aria-hidden="true">
        <div className="loading-logo">YG</div>
        <div className="loading-bar">
          <div className="loading-bar-fill"></div>
        </div>
      </div>

      {/* SCROLL PROGRESS BAR */}
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-fill"></div>
      </div>

      {/* NAVIGATION */}
      <nav className="nav" role="navigation" aria-label="Main navigation">
        <div className="nav-inner">
          <a href="#hero" className="nav-logo" aria-label="Home">
            YG
          </a>
          <button
            className="nav-hamburger"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <div className="nav-links" role="menubar">
            <a href="#hero" className="nav-link" role="menuitem">
              Home
            </a>
            <a href="#style" className="nav-link" role="menuitem">
              Style
            </a>
            <a href="#tools" className="nav-link" role="menuitem">
              Tools
            </a>
            <a href="#experience" className="nav-link" role="menuitem">
              Experience
            </a>
            <a href="#working" className="nav-link" role="menuitem">
              Current
            </a>
            <a href="#projects" className="nav-link" role="menuitem">
              Projects
            </a>
            <a href="#contact" className="nav-link" role="menuitem">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* CUSTOM CURSOR */}
      <div className="cursor" id="cursor" aria-hidden="true"></div>
      <div className="cursor-ring" id="cursor-ring" aria-hidden="true"></div>

      {/* BACKGROUND CANVAS */}
      <canvas id="bg-canvas" aria-hidden="true"></canvas>
      <div className="top-bar" aria-hidden="true"></div>

      {/* MAIN CONTAINER */}
      <div className="container">
        {/* ===== HERO ===== */}
        <section className="hero" id="hero">
          <div className="hero-photo h0">
            <img
              src="/Image-124.jpg"
              alt="Yash Gajare - Video Editor"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="hero-eyebrow h1">Video Editor &middot; India</div>
          <h1 className="hero-name h2">
            Yash
            <br />
            Gajare
          </h1>
          <p className="hero-tagline h3">
            &ldquo;
            <span
              className="typing-text"
              data-texts='["Turning frames into feelings","Cinematic storytelling","Smooth transitions"]'
            ></span>
            <span className="typing-cursor">|</span>&rdquo;
          </p>
          <div className="hero-tags h4">
            <span className="tag">Cinematic</span>
            <span className="tag">Smooth Transitions</span>
            <span className="tag">Storytelling</span>
            <span className="tag">3 Years Experience</span>
          </div>
          <div className="contact-bar h5">
            <a
              className="contact-item"
              href="tel:9322411688"
              aria-label="Call 9322411688"
            >
              <i className="ti ti-phone"></i> 9322411688
            </a>
            <a
              className="contact-item"
              href="https://instagram.com/yash.___.01"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
            >
              <i className="ti ti-brand-instagram"></i> @yash.___.01
            </a>
            <span className="contact-item">
              <i className="ti ti-map-pin"></i> Pune, Maharashtra
            </span>
          </div>
        </section>

        {/* ===== COUNTER ROW ===== */}
        <div className="counter-row">
          <div className="counter-card reveal">
            <div
              className="counter-number"
              data-target="50"
              data-duration="2000"
              data-suffix="+"
            >
              0
            </div>
            <div className="counter-label">Projects Completed</div>
          </div>
          <div className="counter-card reveal">
            <div
              className="counter-number"
              data-target="3"
              data-duration="2000"
              data-suffix="+"
            >
              0
            </div>
            <div className="counter-label">Years Experience</div>
          </div>
          <div className="counter-card reveal">
            <div
              className="counter-number"
              data-target="15"
              data-duration="2000"
              data-suffix="+"
            >
              0
            </div>
            <div className="counter-label">Happy Clients</div>
          </div>
        </div>

        {/* ===== EDITING STYLE ===== */}
        <section className="section" id="style">
          <div className="section-label reveal">Editing Style</div>
          <p className="style-desc reveal">
            Cinematic storytelling with smooth transitions and purposeful
            cuts &mdash; crafting visuals that don&rsquo;t just look good, but
            feel right.
          </p>
          <div className="style-pills">
            <span className="style-pill reveal" style={{ transitionDelay: "0.05s" }}>
              Clean cuts
            </span>
            <span className="style-pill reveal" style={{ transitionDelay: "0.1s" }}>
              Motion graphics
            </span>
            <span className="style-pill reveal" style={{ transitionDelay: "0.15s" }}>
              Color grading
            </span>
            <span className="style-pill reveal" style={{ transitionDelay: "0.2s" }}>
              Cinematic
            </span>
            <span className="style-pill reveal" style={{ transitionDelay: "0.25s" }}>
              Storytelling
            </span>
          </div>
        </section>

        {/* ===== TOOLS ===== */}
        <section className="section" id="tools">
          <div className="section-label reveal">Tools</div>
          <div className="skill-filters reveal">
            <button className="skill-filter active" data-filter="all">
              All
            </button>
            <button className="skill-filter" data-filter="nle">
              NLE
            </button>
            <button className="skill-filter" data-filter="motion">
              Motion
            </button>
            <button className="skill-filter" data-filter="color">
              Color
            </button>
            <button className="skill-filter" data-filter="shorts">
              Shorts
            </button>
          </div>
          <div className="skills-grid">
            <div
              className="skill-card reveal-scale"
              style={{ transitionDelay: "0.05s" }}
              data-type="nle"
            >
              <img
                className="tool-logo"
                src="/icons/tool-1.png"
                alt="Premiere Pro"
                loading="lazy"
              />
              <div>
                <div className="skill-name">Premiere Pro</div>
                <div className="skill-type">Primary NLE</div>
              </div>
            </div>
            <div
              className="skill-card reveal-scale"
              style={{ transitionDelay: "0.12s" }}
              data-type="motion"
            >
              <img
                className="tool-logo"
                src="/icons/tool-2.png"
                alt="After Effects"
                loading="lazy"
              />
              <div>
                <div className="skill-name">After Effects</div>
                <div className="skill-type">Motion graphics</div>
              </div>
            </div>
            <div
              className="skill-card reveal-scale"
              style={{ transitionDelay: "0.19s" }}
              data-type="color"
            >
              <img
                className="tool-logo"
                src="/icons/tool-3.png"
                alt="DaVinci Resolve"
                loading="lazy"
              />
              <div>
                <div className="skill-name">DaVinci Resolve</div>
                <div className="skill-type">Color grading</div>
              </div>
            </div>
            <div
              className="skill-card reveal-scale"
              style={{ transitionDelay: "0.26s" }}
              data-type="shorts"
            >
              <img
                className="tool-logo"
                src="/icons/tool-4.jpg"
                alt="CapCut"
                loading="lazy"
              />
              <div>
                <div className="skill-name">CapCut</div>
                <div className="skill-type">Reels &amp; shorts</div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== EXPERIENCE ===== */}
        <section className="section" id="experience">
          <div className="section-label reveal">Experience</div>
          <div className="exp-list">
            <div className="exp-item reveal-left">
              <div className="exp-line">
                <div className="exp-dot"></div>
                <div className="exp-tail"></div>
              </div>
              <div>
                <div className="exp-role">Official Video Editor</div>
                <div className="exp-company">Mahir Investment Advisors</div>
                <div className="exp-desc">
                  Creating podcasts, talking head videos, social media
                  marketing content, and motion graphics for Mahir Investment
                  Advisors. Editing engaging financial content, optimizing
                  videos for social platforms, and delivering professional
                  visual storytelling.
                </div>
              </div>
            </div>
            <div
              className="exp-item reveal-left"
              style={{ transitionDelay: "0.15s" }}
            >
              <div className="exp-line">
                <div className="exp-dot"></div>
                <div className="exp-tail"></div>
              </div>
              <div>
                <div className="exp-role">Freelance Video Editor</div>
                <div className="exp-company">Independent Clients</div>
                <div className="exp-desc">
                  Reels, brand promos, social media content, and cinematic
                  edits for various clients across niches.
                </div>
              </div>
              
            </div>
            <div
              className="exp-item reveal-left"
              style={{ transitionDelay: "0.15s" }}
            >
              <div className="exp-line">
                <div className="exp-dot"></div>
                <div className="exp-tail"></div>
              </div>
              <div>
                <div className="exp-role">Robowar Highlights collab</div>
                <div className="exp-company">@robowarsindia</div>
                <div className="exp-desc">
                  Sparks, steel, and slow-mo — India's biggest robot battle,
                  cut for maximum impact.
                </div>
              </div>
            </div>
          </div>
        </section>


         

        {/* ===== CURRENTLY WORKING ===== */}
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
                <span
                  className="dot-pulse"
                  style={{ background: "#eab308" }}
                ></span>{" "}
                Currently Working
              </div>
            </div>
            <p className="cw-desc">
              Creating podcasts, talking head videos, social media marketing
              content, and motion graphics for Mahir Investment Advisors.
              Editing engaging financial content, optimizing videos for
              social platforms, and delivering professional visual
              storytelling.
            </p>
            <div className="cw-tech">
              <span className="cw-tech-item">Premiere Pro</span>
              <span className="cw-tech-item">After Effects</span>
              <span className="cw-tech-item">Cinematic Color Grading</span>
              <span className="cw-tech-item">Sound Design</span>
              <span className="cw-tech-item">Multi-Cam Editing</span>
            </div>
            <a
              className="cw-cta"
              href="#contact"
              aria-label="Contact me about your project"
            >
              <i className="ti ti-mail"></i> Contact Me
            </a>
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section className="section" id="projects">
          <div className="section-label reveal">Projects</div>
          {/* Project Filters */}
          <div className="project-filters reveal">
            <button className="project-filter active" data-filter="all">
              All
            </button>
            <button className="project-filter" data-filter="event">
              Event
            </button>
            <button className="project-filter" data-filter="gaming">
              Gaming
            </button>
            <button className="project-filter" data-filter="brand">
              Brand
            </button>
            <button className="project-filter" data-filter="film">
              Film
            </button>
          </div>

          <div className="projects-grid">
            <div
              className="project-card reveal-scale"
              style={{ transitionDelay: "0.05s" }}
              data-type="event"
            >
              <div className="project-num">01</div>
              <div className="project-type">Event Highlight</div>
              <div className="project-name">Robowars 2025-2026</div>
              <div className="project-client">Robowars India</div>
              <div className="project-desc">
                Official highlight reel for India&rsquo;s largest robotics
                battle event &mdash; fast cuts, impactful sound design,
                cinematic slow-mo.
              </div>
            </div>
            <div
              className="project-card reveal-scale"
              style={{ transitionDelay: "0.12s" }}
              data-type="gaming"
            >
              <div className="project-num">02</div>
              <div className="project-type">Gaming Montage</div>
              <div className="project-name">Frag Reel</div>
              <div className="project-client">Personal Project</div>
              <div className="project-desc">
                High-energy montage synced to beats with motion graphics
                overlays, smooth color grading, and dynamic transitions.
              </div>
            </div>
            <div
              className="project-card reveal-scale"
              style={{ transitionDelay: "0.19s" }}
              data-type="brand"
            >
              <div className="project-num">03</div>
              <div className="project-type">Brand Reel</div>
              <div className="project-name">Client Promo</div>
              <div className="project-client">Freelance</div>
              <div className="project-desc">
                Short-form commercial reel &mdash; clean aesthetic, on-brand
                color grading, and punchy storytelling under 60 seconds.
              </div>
            </div>
            <div
              className="project-card reveal-scale"
              style={{ transitionDelay: "0.26s" }}
              data-type="film"
            >
              <div className="project-num">04</div>
              <div className="project-type">Short Film</div>
              <div className="project-name">Cinematic Edit</div>
              <div className="project-client">Personal Project</div>
              <div className="project-desc">
                Story-driven short exploring mood through pacing, color, and
                sound &mdash; narrative editing beyond commercial work.
              </div>
            </div>
          </div>
        </section>

        {/* ===== EDUCATION ===== */}
        <section className="section" id="education">
          <div className="section-label reveal">Education</div>
          <div className="edu-card reveal">
            <i className="ti ti-school edu-icon" aria-hidden="true"></i>
            <div>
              <div className="edu-degree">B.E. &mdash; Computer Science</div>
              <div className="edu-field">Engineering Graduate &middot; Pune</div>
            </div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section className="contact-section section" id="contact">
          <div className="section-label reveal">Get in Touch</div>
          <div className="contact-grid">
            <div className="contact-form reveal">
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Name
                </label>
                <input
                  className="form-input"
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  required
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  className="form-input"
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  className="form-textarea"
                  id="contact-message"
                  placeholder="Tell me about your project..."
                  required
                  aria-required="true"
                ></textarea>
              </div>
              <button className="form-submit" type="submit">
                Send Message
              </button>
            </div>
            <div className="contact-info reveal">
              <a
                className="contact-info-item"
                href="mailto:capturedby.yashh@gmail.com"
                aria-label="Email capturedby.yashh@gmail.com"
              >
                <i className="ti ti-mail"></i>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "13px" }}>
                    Email
                  </div>
                  <div className="contact-info-text">
                    capturedby.yashh@gmail.com
                  </div>
                </div>
              </a>
              <a
                className="contact-info-item"
                href="tel:9322411688"
                aria-label="Call 9322411688"
              >
                <i className="ti ti-phone"></i>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "13px" }}>
                    Phone
                  </div>
                  <div className="contact-info-text">9322411688</div>
                </div>
              </a>
              <a
                className="contact-info-item"
                href="https://instagram.com/yash.___.01"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
              >
                <i className="ti ti-brand-instagram"></i>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "13px" }}>
                    Instagram
                  </div>
                  <div className="contact-info-text">@yash.___.01</div>
                </div>
              </a>
              <span className="contact-info-item">
                <i className="ti ti-map-pin"></i>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "13px" }}>
                    Location
                  </div>
                  <div className="contact-info-text">
                    Pune, Maharashtra, India
                  </div>
                </div>
              </span>
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="footer reveal">
          <div className="footer-avail">
            <span className="dot-pulse" aria-hidden="true"></span> Open to
            freelance work &amp; collaborations
          </div>
          <div className="footer-text">
            &copy; <span id="footer-year">{year}</span> Yash Gajare &middot;
            Video Editor &middot; Pune, India
          </div>
        </footer>
      </div>

      {/* BACK TO TOP */}
      <button
        className="back-to-top"
        aria-label="Scroll to top"
        title="Back to top"
      >
        <i className="ti ti-arrow-up"></i>
      </button>

      {/* GALLERY MODAL */}
      <div
        className="gallery-modal"
        id="galleryModal"
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio gallery"
      >
        <div className="gallery-content">
          <button
            className="gallery-close"
            id="galleryClose"
            aria-label="Close gallery"
          >
            &times;
          </button>
          <h3 style={{ marginBottom: "15px", fontSize: "18px", fontWeight: 600 }}>
            Portfolio Gallery
          </h3>
          <div className="gallery-grid" id="galleryGrid"></div>
        </div>
      </div>

      {/* TOAST */}
      <div className="toast" aria-live="polite"></div>
    </>
  );
}

"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer reveal">
      <div className="footer-avail">
        <span className="dot-pulse" aria-hidden="true" /> Open to freelance
        work &amp; collaborations
      </div>
      <div className="footer-text">
        &copy; {year} Yash Gajare · Video Editor · Pune, India
      </div>
    </footer>
  );
}

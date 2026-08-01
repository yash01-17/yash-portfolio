"use client";

import { useState, FormEvent } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [sending, setSending] = useState(false);

  const validateEmail = (v: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const showToast = (msg: string) => {
    const toast = document.querySelector(".toast");
    if (toast) {
      toast.textContent = msg;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, boolean> = {};
    if (!name.trim()) newErrors.name = true;
    if (!email.trim() || !validateEmail(email.trim())) newErrors.email = true;
    if (!message.trim()) newErrors.message = true;

    setErrors(newErrors);
    if (Object.keys(newErrors).length) {
      showToast("Please fill all fields correctly");
      return;
    }

    setSending(true);
    setTimeout(() => {
      showToast("Message sent! I'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
      setSending(false);
    }, 1500);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("capturedby.yashh@gmail.com");
      showToast("Email copied to clipboard!");
    } catch {
      showToast("Email copied to clipboard!");
    }
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="section-label reveal">Get in Touch</div>
      <div className="contact-grid">
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="contact-name">
              Name
            </label>
            <input
              className={`form-input${errors.name ? " error" : ""}`}
              id="contact-name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: false }));
              }}
              required
              aria-required="true"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="contact-email">
              Email
            </label>
            <input
              className={`form-input${errors.email ? " error" : ""}`}
              id="contact-email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: false }));
              }}
              required
              aria-required="true"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="contact-message">
              Message
            </label>
            <textarea
              className={`form-textarea${errors.message ? " error" : ""}`}
              id="contact-message"
              placeholder="Tell me about your project..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setErrors((prev) => ({ ...prev, message: false }));
              }}
              required
              aria-required="true"
            />
          </div>
          <button className="form-submit" type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>
        <div className="contact-info reveal">
          <div
            className="contact-info-item"
            role="button"
            tabIndex={0}
            aria-label="Copy email address"
            onClick={copyEmail}
            onKeyDown={(e) => e.key === "Enter" && copyEmail()}
          >
            <i className="ti ti-mail" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>Email</div>
              <div className="contact-info-text">
                capturedby.yashh@gmail.com
              </div>
            </div>
          </div>
          <a
            className="contact-info-item"
            href="tel:9322411688"
            aria-label="Call 9322411688"
          >
            <i className="ti ti-phone" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>Phone</div>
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
            <i className="ti ti-brand-instagram" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>Instagram</div>
              <div className="contact-info-text">@yash.___.01</div>
            </div>
          </a>
          <span className="contact-info-item">
            <i className="ti ti-map-pin" />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>Location</div>
              <div className="contact-info-text">
                Pune, Maharashtra, India
              </div>
            </div>
          </span>
        </div>
      </div>
    </section>
  );
}

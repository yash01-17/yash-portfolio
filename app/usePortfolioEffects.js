"use client";

import { useEffect } from "react";

/**
 * Ports the original vanilla-JS behaviour (app.js, navigation.js,
 * animations.js, projects.js, working.js) into a single React effect.
 * Runs once on mount (client-side only) and cleans up on unmount.
 */
export default function usePortfolioEffects() {
  useEffect(() => {
    const cleanups = [];

    /* ===== LOADING SCREEN ===== */
    (function initLoadingScreen() {
      const loader = document.querySelector(".loading-screen");
      if (!loader) return;

      let done = false;
      const reveal = () => {
        if (done) return;
        done = true;
        loader.classList.add("hidden");
        initScrollReveal();
        initCounters();
      };

      const onLoad = () => setTimeout(reveal, 400);
      window.addEventListener("load", onLoad);
      const fallback = setTimeout(reveal, 3000);

      cleanups.push(() => {
        window.removeEventListener("load", onLoad);
        clearTimeout(fallback);
      });
    })();

    /* ===== TOAST NOTIFICATIONS ===== */
    (function initToast() {
      const toast = document.querySelector(".toast");
      if (!toast) return;
      window.showToast = (message, duration = 3000) => {
        toast.textContent = message;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), duration);
      };
      cleanups.push(() => {
        delete window.showToast;
      });
    })();

    /* ===== NAVIGATION ===== */
    (function initNavigation() {
      const nav = document.querySelector(".nav");
      const hamburger = document.querySelector(".nav-hamburger");
      const navLinks = document.querySelector(".nav-links");
      const backToTop = document.querySelector(".back-to-top");
      const scrollProgress = document.querySelector(".scroll-progress-fill");
      let lastScroll = 0;
      let navHidden = false;

      const onHamburgerClick = () => {
        hamburger.classList.toggle("active");
        navLinks?.classList.toggle("open");
      };
      hamburger?.addEventListener("click", onHamburgerClick);

      const navLinkEls = Array.from(document.querySelectorAll(".nav-link"));
      const onNavLinkClick = () => {
        hamburger?.classList.remove("active");
        navLinks?.classList.remove("open");
      };
      navLinkEls.forEach((link) =>
        link.addEventListener("click", onNavLinkClick)
      );

      const anchorEls = Array.from(
        document.querySelectorAll('a[href^="#"]')
      );
      const anchorHandlers = [];
      anchorEls.forEach((anchor) => {
        const handler = (e) => {
          e.preventDefault();
          const target = document.querySelector(
            anchor.getAttribute("href")
          );
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        };
        anchor.addEventListener("click", handler);
        anchorHandlers.push([anchor, handler]);
      });

      const sections = document.querySelectorAll("section[id]");

      const handleScroll = () => {
        const scrollY = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;

        if (scrollProgress) {
          scrollProgress.style.width = `${(scrollY / maxScroll) * 100}%`;
        }

        let current = "";
        sections.forEach((section) => {
          const top = section.offsetTop - 100;
          const height = section.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            current = section.getAttribute("id");
          }
        });
        navLinkEls.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
          );
        });

        if (scrollY > lastScroll && scrollY > 100) {
          if (!navHidden) {
            nav?.classList.add("nav-hidden");
            navHidden = true;
          }
        } else if (navHidden) {
          nav?.classList.remove("nav-hidden");
          navHidden = false;
        }
        lastScroll = scrollY;

        if (backToTop) {
          backToTop.classList.toggle("show", scrollY > 400);
        }
      };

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

      const onBackToTop = () =>
        window.scrollTo({ top: 0, behavior: "smooth" });
      backToTop?.addEventListener("click", onBackToTop);

      cleanups.push(() => {
        hamburger?.removeEventListener("click", onHamburgerClick);
        navLinkEls.forEach((link) =>
          link.removeEventListener("click", onNavLinkClick)
        );
        anchorHandlers.forEach(([anchor, handler]) =>
          anchor.removeEventListener("click", handler)
        );
        window.removeEventListener("scroll", onScroll);
        backToTop?.removeEventListener("click", onBackToTop);
      });
    })();

    /* ===== CUSTOM CURSOR ===== */
    (function initCursor() {
      const cursor = document.getElementById("cursor");
      const ring = document.getElementById("cursor-ring");
      if (!cursor || !ring) return;

      if ("ontouchstart" in window) {
        cursor.style.display = "none";
        ring.style.display = "none";
        return;
      }

      let mx = 0,
        my = 0,
        rx = 0,
        ry = 0;
      let rafId;

      const onMouseMove = (e) => {
        mx = e.clientX;
        my = e.clientY;
        cursor.style.left = mx - 6 + "px";
        cursor.style.top = my - 6 + "px";
      };
      document.addEventListener("mousemove", onMouseMove);

      function animRing() {
        rx += (mx - rx - 18) * 0.12;
        ry += (my - ry - 18) * 0.12;
        ring.style.left = rx + "px";
        ring.style.top = ry + "px";
        rafId = requestAnimationFrame(animRing);
      }
      animRing();

      const interactiveSelectors =
        "a, .tag, .skill-card, .spec-badge, .project-card, .style-pill, button";
      const interactiveEls = Array.from(
        document.querySelectorAll(interactiveSelectors)
      );
      const onEnter = () => {
        cursor.style.transform = "scale(2)";
        ring.style.transform = "scale(1.4)";
        ring.style.borderColor = "rgba(212,168,83,0.8)";
      };
      const onLeave = () => {
        cursor.style.transform = "scale(1)";
        ring.style.transform = "scale(1)";
        ring.style.borderColor = "rgba(212,168,83,0.5)";
      };
      interactiveEls.forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });

      cleanups.push(() => {
        document.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(rafId);
        interactiveEls.forEach((el) => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    })();

    /* ===== TYPING ANIMATION ===== */
    let typingTimeout;
    function initTyping() {
      const el = document.querySelector(".typing-text");
      if (!el) return;
      const phrases = JSON.parse(
        el.dataset.texts || '["Turning frames into feelings"]'
      );
      let phraseIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
      let isPaused = false;

      function type() {
        const current = phrases[phraseIndex];
        if (!current) return;

        if (isPaused) {
          isPaused = false;
          isDeleting = true;
          typingTimeout = setTimeout(type, 800);
          return;
        }

        if (!isDeleting) {
          el.textContent = current.substring(0, charIndex + 1);
          charIndex++;
          if (charIndex === current.length) {
            if (phrases.length > 1) {
              isPaused = true;
              typingTimeout = setTimeout(type, 2500);
              return;
            }
            return;
          }
          typingTimeout = setTimeout(type, 60 + Math.random() * 40);
        } else {
          el.textContent = current.substring(0, charIndex - 1);
          charIndex--;
          if (charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingTimeout = setTimeout(type, 400);
            return;
          }
          typingTimeout = setTimeout(type, 30 + Math.random() * 20);
        }
      }

      typingTimeout = setTimeout(type, 1000);
    }
    initTyping();
    cleanups.push(() => clearTimeout(typingTimeout));

    /* ===== COUNTER ANIMATION ===== */
    let counterObserver;
    function animateCounter(el, target, duration) {
      const start = performance.now();
      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + (el.dataset.suffix || "");
      };
      requestAnimationFrame(step);
    }
    function initCounters() {
      const counters = document.querySelectorAll(".counter-number");
      if (!counters.length) return;
      counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = parseInt(entry.target.dataset.target) || 0;
              const duration =
                parseInt(entry.target.dataset.duration) || 2000;
              animateCounter(entry.target, target, duration);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((c) => counterObserver.observe(c));
    }

    /* ===== SCROLL REVEAL ===== */
    let revealObserver;
    function initScrollReveal() {
      const reveals = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-scale"
      );
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    }

    cleanups.push(() => {
      counterObserver?.disconnect();
      revealObserver?.disconnect();
    });

    /* ===== PARTICLE CANVAS ===== */
    (function initParticles() {
      const canvas = document.getElementById("bg-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      let W, H;
      const particles = [];

      function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
      }
      resize();
      const onResize = () => {
        resize();
      };
      window.addEventListener("resize", onResize);

      class Particle {
        constructor() {
          this.reset();
        }
        reset() {
          this.x = Math.random() * W;
          this.y = Math.random() * H;
          this.r = Math.random() * 1.5 + 0.3;
          this.alpha = Math.random() * 0.4 + 0.05;
          this.vx = (Math.random() - 0.5) * 0.3;
          this.vy = (Math.random() - 0.5) * 0.3;
          this.life = 0;
          this.maxLife = Math.random() * 300 + 200;
          const colors = [
            "212,168,83",
            "78,205,196",
            "192,85,106",
            "139,124,248",
          ];
          this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          this.life++;
          if (
            this.life > this.maxLife ||
            this.x < 0 ||
            this.x > W ||
            this.y < 0 ||
            this.y > H
          )
            this.reset();
        }
        draw() {
          const fade =
            this.life < 30
              ? this.life / 30
              : this.life > this.maxLife - 30
              ? (this.maxLife - this.life) / 30
              : 1;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${this.color},${this.alpha * fade})`;
          ctx.fill();
        }
      }

      const particleCount = Math.min(
        120,
        Math.floor((window.innerWidth * 120) / 1920)
      );
      for (let i = 0; i < particleCount; i++) particles.push(new Particle());

      function drawLines() {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(212,168,83,${
                0.04 * (1 - dist / 120)
              })`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      let animId;
      function animate() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach((p) => {
          p.update();
          p.draw();
        });
        drawLines();
        animId = requestAnimationFrame(animate);
      }
      animate();

      cleanups.push(() => {
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(animId);
      });
    })();

    /* ===== CONTACT FORM ===== */
    (function initContactForm() {
      const form = document.querySelector(".contact-form");
      if (!form) return;

      const nameInput = form.querySelector("#contact-name");
      const emailInput = form.querySelector("#contact-email");
      const messageInput = form.querySelector("#contact-message");

      function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      }
      function validateField(input) {
        if (!input.value.trim()) {
          input.classList.add("error");
          return false;
        }
        if (input.type === "email" && !validateEmail(input.value.trim())) {
          input.classList.add("error");
          return false;
        }
        input.classList.remove("error");
        return true;
      }

      const blurHandlers = [];
      [nameInput, emailInput, messageInput].forEach((input) => {
        if (!input) return;
        const onBlur = () => validateField(input);
        const onInput = () => input.classList.remove("error");
        input.addEventListener("blur", onBlur);
        input.addEventListener("input", onInput);
        blurHandlers.push([input, onBlur, onInput]);
      });

      let submitTimeout;
      const onSubmit = (e) => {
        e.preventDefault();
        const valid = [nameInput, emailInput, messageInput].every((input) =>
          validateField(input)
        );
        if (!valid) {
          window.showToast?.("Please fill all fields correctly");
          return;
        }

        const submitBtn = form.querySelector(".form-submit");
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        submitTimeout = setTimeout(() => {
          window.showToast?.("Message sent! I'll get back to you soon.");
          form.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }, 1500);
      };
      form.addEventListener("submit", onSubmit);

      cleanups.push(() => {
        blurHandlers.forEach(([input, onBlur, onInput]) => {
          input.removeEventListener("blur", onBlur);
          input.removeEventListener("input", onInput);
        });
        form.removeEventListener("submit", onSubmit);
        clearTimeout(submitTimeout);
      });
    })();

    /* ===== COPY EMAIL ===== */
    (function initCopyEmail() {
      const els = Array.from(document.querySelectorAll("[data-copy]"));
      const handlers = [];
      els.forEach((el) => {
        const handler = async () => {
          const text = el.dataset.copy;
          try {
            await navigator.clipboard.writeText(text);
            window.showToast?.("Email copied to clipboard!");
          } catch {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            window.showToast?.("Email copied to clipboard!");
          }
        };
        el.addEventListener("click", handler);
        handlers.push([el, handler]);
      });
      cleanups.push(() => {
        handlers.forEach(([el, handler]) =>
          el.removeEventListener("click", handler)
        );
      });
    })();

    /* ===== PROJECT & SKILL FILTERS ===== */
    (function initProjectFilters() {
      const filters = document.querySelectorAll(".project-filter");
      const cards = document.querySelectorAll(".project-card");
      if (!filters.length || !cards.length) return;
      const handlers = [];
      filters.forEach((btn) => {
        const handler = () => {
          filters.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const filter = btn.dataset.filter || "all";
          cards.forEach((card) => {
            const type = card.dataset.type || "all";
            if (filter === "all" || type === filter) {
              card.style.display = "";
              setTimeout(() => card.classList.add("visible"), 10);
            } else {
              card.classList.remove("visible");
              card.style.display = "none";
            }
          });
        };
        btn.addEventListener("click", handler);
        handlers.push([btn, handler]);
      });
      cleanups.push(() =>
        handlers.forEach(([btn, handler]) =>
          btn.removeEventListener("click", handler)
        )
      );
    })();

    (function initSkillFilters() {
      const filters = document.querySelectorAll(".skill-filter");
      const cards = document.querySelectorAll(".skill-card");
      if (!filters.length || !cards.length) return;
      const handlers = [];
      filters.forEach((btn) => {
        const handler = () => {
          filters.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const filter = btn.dataset.filter || "all";
          cards.forEach((card) => {
            const type = card.dataset.type || "all";
            if (filter === "all" || type === filter) {
              card.style.display = "";
              setTimeout(() => (card.style.opacity = "1"), 10);
            } else {
              card.style.opacity = "0";
              setTimeout(() => {
                card.style.display = "none";
              }, 300);
            }
          });
        };
        btn.addEventListener("click", handler);
        handlers.push([btn, handler]);
      });
      cleanups.push(() =>
        handlers.forEach(([btn, handler]) =>
          btn.removeEventListener("click", handler)
        )
      );
    })();

    /* ===== GALLERY MODAL ===== */
    (function initGallery() {
      const galleries = {
        reels: [
          {
            url: "https://www.instagram.com/reel/DT-JXgbChzc/",
            image: "/Image-124.jpg",
          },
        ],
        commercials: [
          "https://www.instagram.com/reel/DCtlQX5ime9/",
          "https://www.instagram.com/reel/DCHAtcmPQFG/",
        ],
        gaming: ["https://www.instagram.com/reel/DX4KoostU4Z/"],
      };

      const modal = document.getElementById("galleryModal");
      const grid = document.getElementById("galleryGrid");
      const closeBtn = document.getElementById("galleryClose");
      if (!modal || !grid) return;

      function closeGallery() {
        modal.classList.remove("active");
        document.body.style.overflow = "";
      }

      const tabs = document.querySelectorAll(".portfolio-tab");
      const tabHandlers = [];
      tabs.forEach((tab) => {
        const handler = () => {
          const key = tab.dataset.gallery;
          const items = galleries[key] || [];
          tabs.forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          grid.innerHTML = items
            .map((item, i) => {
              const url = typeof item === "string" ? item : item.url;
              const image = typeof item === "string" ? "" : item.image;
              return image
                ? `<a class="gallery-item" href="${url}" target="_blank" rel="noopener noreferrer">
                     <img src="${image}" loading="lazy" style="width:100%;height:100%;border-radius:12px;display:block;object-fit:cover" alt="Reel ${
                    i + 1
                  }">
                   </a>`
                : `<a class="gallery-item" href="${url}" target="_blank" rel="noopener noreferrer">Open Reel ${
                    i + 1
                  }</a>`;
            })
            .join("");
          modal.classList.add("active");
          document.body.style.overflow = "hidden";
        };
        tab.addEventListener("click", handler);
        tabHandlers.push([tab, handler]);
      });

      closeBtn?.addEventListener("click", closeGallery);
      const onModalClick = (e) => {
        if (e.target === modal) closeGallery();
      };
      modal.addEventListener("click", onModalClick);
      const onKeydown = (e) => {
        if (e.key === "Escape") closeGallery();
      };
      document.addEventListener("keydown", onKeydown);

      cleanups.push(() => {
        tabHandlers.forEach(([tab, handler]) =>
          tab.removeEventListener("click", handler)
        );
        closeBtn?.removeEventListener("click", closeGallery);
        modal.removeEventListener("click", onModalClick);
        document.removeEventListener("keydown", onKeydown);
      });
    })();

    /* ===== CURRENTLY WORKING SECTION ===== */
    (function initWorkingSection() {
      const techItems = document.querySelectorAll(".cw-tech-item");
      const techHandlers = [];
      techItems.forEach((item) => {
        const onEnter = () => (item.style.transform = "scale(1.05)");
        const onLeave = () => (item.style.transform = "scale(1)");
        item.addEventListener("mouseenter", onEnter);
        item.addEventListener("mouseleave", onLeave);
        techHandlers.push([item, onEnter, onLeave]);
      });

      const ctaBtn = document.querySelector(".cw-cta");
      const onCtaClick = (e) => {
        e.preventDefault();
        const href = ctaBtn.getAttribute("href");
        if (href && href !== "#") {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      };
      ctaBtn?.addEventListener("click", onCtaClick);

      cleanups.push(() => {
        techHandlers.forEach(([item, onEnter, onLeave]) => {
          item.removeEventListener("mouseenter", onEnter);
          item.removeEventListener("mouseleave", onLeave);
        });
        ctaBtn?.removeEventListener("click", onCtaClick);
      });
    })();

    /* ===== KEYBOARD ACCESSIBILITY ===== */
    (function initKeyboardAccessibility() {
      const onKeydown = (e) => {
        if (e.key === "Tab") document.body.classList.add("keyboard-nav");
      };
      const onMousedown = () =>
        document.body.classList.remove("keyboard-nav");
      document.addEventListener("keydown", onKeydown);
      document.addEventListener("mousedown", onMousedown);
      cleanups.push(() => {
        document.removeEventListener("keydown", onKeydown);
        document.removeEventListener("mousedown", onMousedown);
      });
    })();

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);
}

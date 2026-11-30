/* Vinald: personal site prototype interactions */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Mask-reveal entrance for the big headline (hero h1 on home, page-header h1
     on every inner page): wraps its content in a span and slides it up out of
     an overflow-hidden mask shortly after the page paints. */
  document.querySelectorAll(".hero h1, .page-header h1").forEach((heading) => {
    const inner = document.createElement("span");
    inner.innerHTML = heading.innerHTML;
    heading.innerHTML = "";
    heading.appendChild(inner);
    heading.classList.add("mask-reveal");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => heading.classList.add("is-visible"));
    });
  });

  /* Sitewide announcement bar: conferences, launches, calls for pitches.
     Injected above the header so it scrolls away while the nav stays sticky.
     Bump ANNOUNCEMENT_ID when the content changes so past dismissals don't
     hide a new announcement forever. */
  const header = document.querySelector(".site-header");
  if (header) {
    const ANNOUNCEMENT_ID = "vinald-announcements-2026-02";
    let dismissed = "";
    try {
      dismissed = window.localStorage.getItem("dismissedAnnouncement") || "";
    } catch (e) {
      dismissed = "";
    }
    if (dismissed !== ANNOUNCEMENT_ID) {
      const bar = document.createElement("div");
      bar.className = "announcement-bar";
      bar.innerHTML =
        '<div class="container announcement-bar-inner">' +
          '<div class="announcement-track" data-slider>' +
            '<a class="slider-slide is-active" href="projects.html">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>' +
              '<span><strong>New case study published</strong> &mdash; take a look at the latest project.</span>' +
            '</a>' +
            '<a class="slider-slide" href="project-iot.html">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>' +
              '<span><strong>Latest IoT build is now live</strong> &mdash; see how it came together.</span>' +
            '</a>' +
            '<a class="slider-slide" href="contact.html">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.8 13 21h-2.5l-2-4.5"/></svg>' +
              '<span><strong>Open for new projects</strong> &mdash; get in touch to work together.</span>' +
            '</a>' +
          '</div>' +
          '<button class="announcement-close" type="button" aria-label="Dismiss announcement">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
          '</button>' +
        '</div>';
      header.before(bar);
      bar.querySelector(".announcement-close").addEventListener("click", () => {
        bar.remove();
        try {
          window.localStorage.setItem("dismissedAnnouncement", ANNOUNCEMENT_ID);
        } catch (e) {
          /* storage unavailable; dismissal just won't persist */
        }
      });
    }
  }

  /* Sticky header scroll state */
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobile nav toggle */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-primary");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.style.overflow = !open ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.style.overflow = "";
      })
    );
  }

  /* Scroll-reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el, i) => {
        el.style.setProperty("--i", i % 6);
        io.observe(el);
      });
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* Animated stat counters */
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      if (prefersReducedMotion) {
        el.textContent = target.toLocaleString() + suffix;
        return;
      }
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(target * eased);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => io.observe(el));
    } else {
      counters.forEach(animateCount);
    }
  }

  /* Tabs (Resources page) */
  const tabButtons = document.querySelectorAll(".tab-btn");
  if (tabButtons.length) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        tabButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("is-active", panel.id === target);
        });
      });
    });
  }

  /* Shared scroll-progress value (0-1), used by the back-to-top ring and the
     edge progress rails below so they stay perfectly in sync. */
  const getScrollProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
  };
  const scrollProgressListeners = [];
  const notifyScrollProgress = () => {
    const progress = getScrollProgress();
    scrollProgressListeners.forEach((fn) => fn(progress));
  };

  /* Back to top, with a ring that fills in to show reading progress */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const ringProgress = backToTop.querySelector(".ring-progress");
    const circumference = 2 * Math.PI * 21;
    scrollProgressListeners.push((progress) => {
      backToTop.classList.toggle("is-visible", window.scrollY > 600);
      if (ringProgress) ringProgress.style.strokeDashoffset = String(circumference * (1 - progress));
    });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* Edge progress rails: thin bars on the left and right page edges that
     fill top-to-bottom as you scroll, mirroring the back-to-top ring. */
  const edgeRails = document.createElement("div");
  edgeRails.className = "scroll-rails";
  edgeRails.setAttribute("aria-hidden", "true");
  edgeRails.innerHTML =
    '<span class="scroll-rail scroll-rail-left"><span class="scroll-rail-fill"></span></span>' +
    '<span class="scroll-rail scroll-rail-right"><span class="scroll-rail-fill"></span></span>';
  document.body.appendChild(edgeRails);
  const railFills = edgeRails.querySelectorAll(".scroll-rail-fill");
  scrollProgressListeners.push((progress) => {
    railFills.forEach((fill) => { fill.style.height = `${progress * 100}%`; });
  });

  notifyScrollProgress();
  window.addEventListener("scroll", notifyScrollProgress, { passive: true });
  window.addEventListener("resize", notifyScrollProgress);

  /* Newsletter forms: prevent real submission in this prototype */
  document.querySelectorAll("form[data-prototype]:not(.contact-form)").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = form.querySelector(".form-note");
      if (note) {
        note.textContent = "This is a design prototype. Form submission isn't wired up yet.";
        note.style.color = "var(--color-accent)";
      }
    });
  });

  /* Contact form: inline validation feedback + a success panel on "submit" */
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    const successPanel = document.querySelector(".form-success");
    const requiredFields = contactForm.querySelectorAll("[required]");
    requiredFields.forEach((input) => {
      input.addEventListener("input", () => {
        const field = input.closest(".field");
        if (field && input.checkValidity()) field.classList.remove("has-error");
      });
    });
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstInvalid = null;
      requiredFields.forEach((input) => {
        const field = input.closest(".field");
        const isValid = input.checkValidity();
        if (field) field.classList.toggle("has-error", !isValid);
        if (!isValid && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      contactForm.hidden = true;
      if (successPanel) successPanel.hidden = false;
    });
  }

  /* Blur-up photos: fade/sharpen in once the real image has loaded */
  document.querySelectorAll("img.media-photo").forEach((img) => {
    const markLoaded = () => img.classList.add("is-loaded");
    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    } else {
      img.addEventListener("load", markLoaded, { once: true });
      img.addEventListener("error", markLoaded, { once: true });
    }
  });

  /* Resource search (Resources page): filters pub-cards across all tabs */
  const resourceSearch = document.querySelector("[data-resource-search]");
  if (resourceSearch) {
    const pubCards = document.querySelectorAll(".pub-card");
    const panels = document.querySelectorAll(".tab-panel");
    resourceSearch.addEventListener("input", () => {
      const query = resourceSearch.value.trim().toLowerCase();
      pubCards.forEach((card) => {
        const matches = !query || card.textContent.toLowerCase().includes(query);
        card.classList.toggle("is-hidden", !matches);
      });
      panels.forEach((panel) => {
        const emptyState = panel.querySelector(".empty-state");
        if (!emptyState) return;
        const hasVisible = panel.querySelectorAll(".pub-card:not(.is-hidden)").length > 0;
        emptyState.hidden = hasVisible || !query;
      });
    });
  }

  /* Hero image slider (home page): autoplay with dot navigation */
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = slider.querySelectorAll(".slider-slide");
    const dots = slider.querySelectorAll(".slider-dot");
    if (slides.length < 2) return;
    let active = 0;
    let timer = null;
    const goTo = (index) => {
      slides[active].classList.remove("is-active");
      if (dots[active]) {
        dots[active].classList.remove("is-active");
        dots[active].setAttribute("aria-selected", "false");
      }
      active = (index + slides.length) % slides.length;
      slides[active].classList.add("is-active");
      if (dots[active]) {
        dots[active].classList.add("is-active");
        dots[active].setAttribute("aria-selected", "true");
      }
    };
    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };
    const start = () => {
      stop();
      if (prefersReducedMotion) return;
      timer = window.setInterval(() => goTo(active + 1), 5000);
    };
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        goTo(i);
        start();
      });
    });
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    start();
  });

  /* Make whole product cards clickable: the card's own link stays the real,
     accessible href; this just widens the click target to the full card. */
  document.querySelectorAll(".product-card").forEach((card) => {
    const primaryLink = card.querySelector(".btn-ghost");
    if (!primaryLink) return;
    card.classList.add("is-clickable");
    card.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      primaryLink.click();
    });
  });

  /* Category filter chips (Innovations page) */
  const filterChips = document.querySelectorAll(".filter-chip");
  const productCards = document.querySelectorAll(".product-card[data-category]");
  if (filterChips.length && productCards.length) {
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        filterChips.forEach((c) => {
          c.classList.toggle("is-active", c === chip);
          c.setAttribute("aria-pressed", String(c === chip));
        });
        const filter = chip.getAttribute("data-filter");
        productCards.forEach((card) => {
          const show = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }
})();

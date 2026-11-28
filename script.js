(() => {
  'use strict';

  /* ========================================================================
     1. Footer Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     2. Theme Toggle (Light / Dark)
     ======================================================================== */
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const setTheme = (theme) => {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    localStorage.setItem('portfolio-theme', theme);
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      setTheme(isDark ? 'light' : 'dark');
    });
  }

  /* ========================================================================
     3. Mobile Navigation Menu
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const closeMenu = () => {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('is-open');
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open', !expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });
  }

  /* ========================================================================
     4. Active Navigation Link on Scroll (Scrollspy)
     ======================================================================== */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ========================================================================
     5. Scroll Reveal Animations
     ======================================================================== */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     6. Project Category Filtering
     ======================================================================== */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'all';

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ========================================================================
     7. Project Detail Modal
     ======================================================================== */
  const projectDetails = {
    pulse: {
      category: 'Web App · 2026',
      title: 'Pulse Analytics Dashboard',
      summary:
        'A responsive analytics workspace designed for product teams to track KPIs, inspect funnel drop-offs, and export clean reports without heavy dependencies.',
      highlights: [
        'Modular CSS Grid layout with responsive breakpoint adaptation',
        'Interactive filter state and one-click CSV report generation',
        'Full keyboard navigation and accessible high-contrast dark theme',
      ],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    folio: {
      category: 'UI / Design · 2025',
      title: 'Folio Design System',
      summary:
        'A token-based CSS component system created to unify typography, spacing, and interactive patterns across multiple marketing and web app properties.',
      highlights: [
        'Zero-runtime CSS custom properties for instant theme switching',
        'WCAG AA compliant color contrast pairs across light and dark modes',
        'Documented Figma tokens mapped 1:1 with production stylesheets',
      ],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    quicknote: {
      category: 'Open Source · 2025',
      title: 'QuickNote Markdown CLI',
      summary:
        'A lightweight command-line note organizer written in Node.js for developers who keep their knowledge base in plain markdown files.',
      highlights: [
        'Instant full-text and tag search across thousands of local files',
        'Zero external runtime dependencies for fast installation',
        'Published with automated unit tests and cross-platform CI checks',
      ],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    focusflow: {
      category: 'Web App · 2024',
      title: 'FocusFlow Task Board',
      summary:
        'A distraction-free personal task tracker combining a Kanban workflow with an integrated focus timer and offline persistence.',
      highlights: [
        'Instant search and priority filters built in vanilla JavaScript',
        'Automatic browser storage sync so tasks persist between sessions',
        'Keyboard shortcuts for creating, moving, and completing tasks',
      ],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalLiveLink = document.getElementById('modal-live-link');
  const modalRepoLink = document.getElementById('modal-repo-link');
  let lastFocusedTrigger = null;

  const openModal = (projectKey, triggerEl) => {
    const data = projectDetails[projectKey];
    if (!modal || !data) return;

    lastFocusedTrigger = triggerEl;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });
    modalLiveLink.href = data.liveUrl;
    modalRepoLink.href = data.repoUrl;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocusedTrigger?.focus();
  };

  document.querySelectorAll('.project-detail-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.project, btn);
    });
  });

  modalClose?.addEventListener('click', closeModal);

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  /* ========================================================================
     8. Copy Email Button
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');

  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const address = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        copyEmailBtn.textContent = 'Copied!';
      } catch {
        copyEmailBtn.textContent = 'Press Ctrl+C';
      }
      window.setTimeout(() => {
        copyEmailBtn.textContent = 'Copy Email';
      }, 2000);
    });
  }

  /* ========================================================================
     9. Contact Form Validation & Feedback
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.elements.namedItem('name').value.trim();
      const email = contactForm.elements.namedItem('email').value.trim();
      const message = contactForm.elements.namedItem('message').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formStatus.classList.remove('success', 'error');

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill out all fields before sending.';
        formStatus.classList.add('error');
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.classList.add('error');
        return;
      }

      // Demo client-side confirmation (replace with Formspree, Netlify Forms, or your own API endpoint)
      formStatus.textContent = `Thanks, ${name}! Your message has been recorded (demo form).`;
      formStatus.classList.add('success');
      contactForm.reset();
    });
  }
})();

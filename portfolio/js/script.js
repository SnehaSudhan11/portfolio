/* ==========================================================================
   Sneha Sudhan — Portfolio Interactivity (Vanilla JavaScript)
   Works offline (file://) and online with zero external JS dependencies.
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_THEME_KEY = 'portfolio-pastel-theme';
  const CONTACT_EMAIL = 'snehasudhan2006@gmail.com';

  const PROJECTS_DATA = [
    {
      title: 'FinPulse Analytics Dashboard',
      category: 'Web App',
      image: 'assets/images/project-1.svg',
      description:
        'An interactive personal finance and telemetry dashboard built with semantic HTML5, responsive CSS Grid, and custom inline SVG charts. Includes category filtering, budget alerts, and persistent local state.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'SVG Charts'],
      github: 'https://github.com/snehasudhan/finpulse-dashboard',
      demo: 'https://snehasudhan.github.io/finpulse-dashboard'
    },
    {
      title: 'FlowBoard Kanban Workspace',
      category: 'Web App',
      image: 'assets/images/project-2.svg',
      description:
        'A zero-dependency drag-and-drop task management workspace using the HTML5 Drag and Drop API. Supports keyboard task movement, priority tagging, column stats, and JSON workspace export/import.',
      tags: ['HTML5 Drag API', 'CSS Grid', 'Vanilla JS'],
      github: 'https://github.com/snehasudhan/flowboard-kanban',
      demo: 'https://snehasudhan.github.io/flowboard-kanban'
    },
    {
      title: 'GlassCraft UI Generator',
      category: 'Developer Tool',
      image: 'assets/images/project-3.svg',
      description:
        'A real-time CSS glassmorphism and mesh gradient studio for UI designers. Adjust blur, translucency, border glow, and WCAG text contrast live, then copy production-ready CSS in one click.',
      tags: ['CSS3', 'JavaScript', 'Clipboard API'],
      github: 'https://github.com/snehasudhan/glasscraft-studio',
      demo: 'https://snehasudhan.github.io/glasscraft-studio'
    },
    {
      title: 'SkyCast Telemetry Weather App',
      category: 'Web App',
      image: 'assets/images/project-4.svg',
      description:
        'A clean atmospheric weather dashboard delivering 7-day forecasts, hourly telemetry, UV index, and air quality insights with adaptive dark/daylight color tokens.',
      tags: ['HTML5', 'CSS Variables', 'Fetch API', 'JavaScript'],
      github: 'https://github.com/snehasudhan/skycast-weather',
      demo: 'https://snehasudhan.github.io/skycast-weather'
    },
    {
      title: 'AlgoViz Path & Sort Visualizer',
      category: 'Algorithms & Visualization',
      image: 'assets/images/project-5.svg',
      description:
        'Interactive educational visualizer demonstrating QuickSort, MergeSort, Dijkstra, and A* pathfinding in real time with adjustable execution speed and comparison counters.',
      tags: ['JavaScript', 'Canvas / DOM', 'Algorithms'],
      github: 'https://github.com/snehasudhan/algoviz',
      demo: 'https://snehasudhan.github.io/algoviz'
    },
    {
      title: 'StaticAudit CLI Scanner',
      category: 'Developer Tool & CLI',
      image: 'assets/images/project-6.svg',
      description:
        'A lightweight Python CLI utility that audits static HTML/CSS websites for broken relative links, missing image alt text, heading hierarchy gaps, and heavy assets.',
      tags: ['Python', 'CLI', 'HTML Parser'],
      github: 'https://github.com/snehasudhan/static-audit-cli',
      demo: 'https://snehasudhan.github.io/static-audit-cli'
    }
  ];

  // Safe localStorage wrapper (prevents errors in restricted file:// contexts)
  const storage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch {
        // Ignore storage restrictions
      }
    }
  };

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      root.setAttribute('data-theme', theme);
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'light' ? '#f7f0fc' : '#151224');
      }
      if (toggleBtn) {
        const isLight = theme === 'light';
        toggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to pastel theme');
        toggleBtn.innerHTML = isLight
          ? '<i class="fa-solid fa-moon" aria-hidden="true"></i>'
          : '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
      }
    };

    const saved = storage.get(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      applyTheme(saved);
    } else {
      // Default to soft pastel aesthetic; user can switch anytime via theme toggle
      applyTheme('light');
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next);
        storage.set(STORAGE_THEME_KEY, next);
        showToast(next === 'light' ? 'Pastel theme enabled' : 'Dark theme enabled');
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation & Scroll Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const progressBar = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    const setMenuOpen = (open) => {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      navMenu.classList.toggle('open', open);
    };

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('open')) {
          setMenuOpen(false);
          navToggle.focus();
        }
      });

      document.addEventListener('click', (event) => {
        if (
          navMenu.classList.contains('open') &&
          !navMenu.contains(event.target) &&
          !navToggle.contains(event.target)
        ) {
          setMenuOpen(false);
        }
      });
    }

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (header) {
        header.classList.toggle('scrolled', scrollTop > 20);
      }

      if (progressBar) {
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollTop > 420);
      }

      // Active link scroll-spy
      const offset = scrollTop + 140;
      let activeId = sections[0] ? sections[0].id : 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= offset) {
          activeId = sec.id;
        }
      }
      // Map certifications to experience/about or keep highlight clean
      navLinks.forEach((link) => {
        const hrefId = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', hrefId === activeId);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Hero Typing Animation
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const target = document.getElementById('typed-role');
    if (!target) return;

    const roles = [
      'Responsive Web Apps',
      'Clean Frontend Architecture',
      'Accessible UI Systems',
      'Interactive JavaScript'
    ];

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    const tick = () => {
      const current = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = current.slice(0, charIndex);
      } else {
        charIndex += 1;
        target.textContent = current.slice(0, charIndex);
      }

      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 1700;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 340;
      }

      window.setTimeout(tick, delay);
    };

    window.setTimeout(() => {
      isDeleting = true;
      tick();
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal, Animated Counters & Skill Progress Bars
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    const skillFills = Array.from(document.querySelectorAll('.progress-fill'));
    const counters = Array.from(document.querySelectorAll('.counter'));

    const animateCounter = (el) => {
      if (el.dataset.animated === 'true') return;
      el.dataset.animated = 'true';
      const target = Number(el.dataset.target || 0);
      const duration = 1100;
      const startTime = performance.now();

      const update = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    };

    const animateProgress = (card) => {
      const fill = card.querySelector('.progress-fill');
      if (!fill || fill.dataset.animated === 'true') return;
      fill.dataset.animated = 'true';
      fill.style.width = `${fill.dataset.progress || 0}%`;
    };

    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('revealed'));
      skillFills.forEach((fill) => {
        fill.style.width = `${fill.dataset.progress || 0}%`;
      });
      counters.forEach((el) => {
        el.textContent = el.dataset.target || '0';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('revealed');

          if (el.classList.contains('skill-card')) {
            animateProgress(el);
          }

          el.querySelectorAll('.counter').forEach(animateCounter);
          obs.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Category Filters (Skills & Projects)
     ------------------------------------------------------------------------ */
  function initFilters() {
    const skillBtns = Array.from(document.querySelectorAll('[data-skill-filter]'));
    const skillCards = Array.from(document.querySelectorAll('.skill-card'));

    skillBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.skillFilter;
        skillBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        skillCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.skillCategory === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.add('revealed');
            const fill = card.querySelector('.progress-fill');
            if (fill) {
              fill.style.width = `${fill.dataset.progress || 0}%`;
            }
          }
        });
      });
    });

    const projectBtns = Array.from(document.querySelectorAll('[data-project-filter]'));
    const projectCards = Array.from(document.querySelectorAll('.project-card'));

    projectBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.projectFilter;
        projectBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        projectCards.forEach((card) => {
          const categories = (card.dataset.projectCategory || '').split(' ');
          const match = filter === 'all' || categories.includes(filter);
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.add('revealed');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Project Quick Preview Modal
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalTags = document.getElementById('modal-tags');
    const modalGithub = document.getElementById('modal-github');
    const modalDemo = document.getElementById('modal-demo');
    const previewBtns = Array.from(document.querySelectorAll('.project-preview-btn'));

    if (!modal || !closeBtn) return;
    let lastTrigger = null;

    const openModal = (projectIndex, trigger) => {
      const project = PROJECTS_DATA[projectIndex];
      if (!project) return;
      lastTrigger = trigger;

      modalImg.src = project.image;
      modalImg.alt = `${project.title} preview`;
      modalCategory.textContent = project.category;
      modalTitle.textContent = project.title;
      modalDesc.textContent = project.description;
      modalTags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join('');
      modalGithub.href = project.github;
      modalDemo.href = project.demo;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger) {
        lastTrigger.focus();
      }
    };

    previewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.projectId);
        openModal(idx, btn);
      });
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form (Validation + mailto: Fallback) & Clipboard Copy
     ------------------------------------------------------------------------ */
  function initContact() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
          } else {
            const temp = document.createElement('textarea');
            temp.value = CONTACT_EMAIL;
            temp.setAttribute('readonly', '');
            temp.style.position = 'absolute';
            temp.style.left = '-9999px';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          showToast('Email copied to clipboard');
        } catch {
          showToast(`Email: ${CONTACT_EMAIL}`);
        }
      });
    }

    const form = document.getElementById('contact-form');
    if (!form) return;

    const fields = {
      name: document.getElementById('name'),
      email: document.getElementById('email'),
      subject: document.getElementById('subject'),
      message: document.getElementById('message')
    };
    const statusEl = document.getElementById('form-status');

    const setFieldError = (key, message) => {
      const input = fields[key];
      const errorEl = document.getElementById(`${key}-error`);
      if (!input || !errorEl) return;
      input.closest('.form-group')?.classList.toggle('has-error', Boolean(message));
      errorEl.textContent = message;
    };

    Object.keys(fields).forEach((key) => {
      fields[key]?.addEventListener('input', () => setFieldError(key, ''));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'form-status';
      }

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      let valid = true;
      if (name.length < 2) {
        setFieldError('name', 'Please enter your name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError('name', '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setFieldError('email', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError('email', '');
      }

      if (subject.length < 3) {
        setFieldError('subject', 'Please include a short subject.');
        valid = false;
      } else {
        setFieldError('subject', '');
      }

      if (message.length < 10) {
        setFieldError('message', 'Please write a message of at least 10 characters.');
        valid = false;
      } else {
        setFieldError('message', '');
      }

      if (!valid) {
        if (statusEl) {
          statusEl.textContent = 'Please fix the highlighted fields above.';
          statusEl.classList.add('error');
        }
        return;
      }

      const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Hi Sneha,\n\nMy name is ${name} (${email}).\n\n${message}\n\nBest regards,\n${name}`
      );
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

      if (statusEl) {
        statusEl.textContent = 'Opening your email client with your pre-filled message...';
        statusEl.classList.add('success');
      }
      showToast('Launching email client via mailto:');
      window.location.href = mailtoUrl;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Resume Download Feedback & Footer Year
     ------------------------------------------------------------------------ */
  function initUtilities() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const resumeBtn = document.getElementById('download-resume-btn');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        showToast('Downloading Sneha_Sudhan_Resume.pdf...');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavigation();
    initTypingEffect();
    initScrollAnimations();
    initFilters();
    initProjectModal();
    initContact();
    initUtilities();
  });
})();


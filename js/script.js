/**
 * ============================================================================
 * DIVYADHARSHINI S — FULL STACK DEVELOPER PORTFOLIO SCRIPT
 * Pure Vanilla JavaScript (ES6+)
 * ============================================================================
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* --------------------------------------------------------------------------
     1. PRELOADER
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');

  const finishPreloader = () => {
    if (!preloader || preloader.classList.contains('hidden')) return;
    if (preloaderBar) preloaderBar.style.width = '100%';
    setTimeout(() => preloader.classList.add('hidden'), 180);
  };

  if (preloader) {
    let progress = 0;
    const loaderTimer = setInterval(() => {
      progress = Math.min(progress + 20, 92);
      if (preloaderBar) preloaderBar.style.width = `${progress}%`;
      if (progress >= 92) clearInterval(loaderTimer);
    }, 60);

    window.addEventListener('load', () => {
      clearInterval(loaderTimer);
      finishPreloader();
    });

    if (prefersReducedMotion) {
      clearInterval(loaderTimer);
      finishPreloader();
    } else {
      setTimeout(() => {
        clearInterval(loaderTimer);
        finishPreloader();
      }, 1200);
    }
  }

  /* --------------------------------------------------------------------------
     2. TOAST HELPER
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimeout;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 3000);
  };

  /* --------------------------------------------------------------------------
     3. CUSTOM CURSOR (Desktop fine-pointer only)
     -------------------------------------------------------------------------- */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (isFinePointer && !prefersReducedMotion && cursorDot && cursorRing) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;

    const interactiveSelector = 'a, button, input, textarea';

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;

      if (!visible) {
        visible = true;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
      }
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) cursorRing.classList.add('hover');
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) cursorRing.classList.remove('hover');
    });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);
  }

  /* --------------------------------------------------------------------------
     4. PARTICLE CONSTELLATION CANVAS
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('particle-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: null, y: null, radius: 120 };
    const palette = ['rgba(217, 43, 58, 0.55)', 'rgba(245, 239, 234, 0.35)', 'rgba(158, 27, 40, 0.55)'];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 24 : 46;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.8 + 0.8,
        color: palette[Math.floor(Math.random() * palette.length)]
      }));
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });
    window.addEventListener('mouseout', () => {
      pointer.x = null;
      pointer.y = null;
    });

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(217, 43, 58, ${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (pointer.x !== null && pointer.y !== null) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist < pointer.radius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(245, 239, 234, ${(1 - dist / pointer.radius) * 0.2})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    };

    resizeCanvas();
    requestAnimationFrame(drawParticles);
  }

  /* --------------------------------------------------------------------------
     5. INTERACTIVE HERO ARCHITECTURE EXPLORER
     -------------------------------------------------------------------------- */
  const archSpecs = {
    studymind: {
      frontend: 'React + CSS3 Interactive Workspace',
      backend: 'Node.js REST Endpoints',
      db: 'MySQL Relational Schema',
      code: `POST /api/notes/summarize
{
  "subject": "DBMS Normalization",
  "engine": "StudyMind-AI",
  "storage": "mysql.study_notes"
}`
    },
    ecommerce: {
      frontend: 'React Storefront + Cart State',
      backend: 'Node.js Auth & Order API',
      db: 'MySQL Products & Orders',
      code: `POST /api/orders/checkout
{
  "items": 3,
  "paymentStatus": "verified",
  "table": "mysql.customer_orders"
}`
    },
    foodorder: {
      frontend: 'HTML5 + CSS3 + JS Menu UI',
      backend: 'Node.js Menu & Order Service',
      db: 'MySQL Menu & Tracking Tables',
      code: `GET /api/menu?category=popular
{
  "availableItems": 24,
  "cartSync": true,
  "database": "mysql.food_orders"
}`
    }
  };

  const archFrontend = document.getElementById('arch-frontend');
  const archBackend = document.getElementById('arch-backend');
  const archDb = document.getElementById('arch-db');
  const archCode = document.getElementById('arch-code');

  document.querySelectorAll('.console-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.arch;
      const spec = archSpecs[key];
      if (!spec) return;

      document.querySelectorAll('.console-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (archFrontend) archFrontend.textContent = spec.frontend;
      if (archBackend) archBackend.textContent = spec.backend;
      if (archDb) archDb.textContent = spec.db;
      if (archCode) archCode.textContent = spec.code;
    });
  });

  /* --------------------------------------------------------------------------
     6. NAVBAR, MOBILE MENU & ACTIVE HIGHLIGHTING
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const sections = document.querySelectorAll('main section[id]');

  const setMobileMenuState = (open) => {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  };

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu?.classList.contains('open');
      setMobileMenuState(!isOpen);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMobileMenuState(false);
      closeProjectModal();
    }
  });

  const setActiveNav = (sectionId) => {
    const targetId = sectionId === 'education' ? 'projects' : sectionId;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === targetId);
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  };

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.02 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* --------------------------------------------------------------------------
     7. TYPING ANIMATION
     -------------------------------------------------------------------------- */
  const typingEl = document.getElementById('typing-text');
  const roles = [
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'Web Programmer'
  ];

  if (typingEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const typeLoop = () => {
      const currentRole = roles[roleIndex];
      charIndex += isDeleting ? -1 : 1;
      typingEl.textContent = currentRole.slice(0, charIndex);

      let delay = isDeleting ? 45 : 80;
      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        delay = 1800;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 340;
      }

      setTimeout(typeLoop, delay);
    };

    setTimeout(typeLoop, 1600);
  }

  /* --------------------------------------------------------------------------
     8. SCROLL REVEAL & SKILL BARS
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-section');
  const skillFills = document.querySelectorAll('.skill-progress-fill');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const bar = entry.target;
          bar.style.width = bar.dataset.width || '85%';
          obs.unobserve(bar);
        });
      },
      { threshold: 0.25 }
    );

    skillFills.forEach((fill) => skillObserver.observe(fill));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    skillFills.forEach((bar) => {
      bar.style.width = bar.dataset.width || '85%';
    });
  }

  /* --------------------------------------------------------------------------
     9. CATEGORY FILTERS
     -------------------------------------------------------------------------- */
  const setupFilter = (btnAttr, cardSelector, categoryAttr) => {
    const buttons = document.querySelectorAll(`[${btnAttr}]`);
    const cards = document.querySelectorAll(cardSelector);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute(btnAttr);

        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        cards.forEach((card) => {
          const categories = (card.getAttribute(categoryAttr) || '').split(' ');
          const match = filter === 'all' || categories.includes(filter);
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  };

  setupFilter('data-skill-filter', '.skill-card', 'data-skill-category');
  setupFilter('data-project-filter', '.project-card', 'data-project-category');

  /* --------------------------------------------------------------------------
     10. PROJECT PREVIEW MODAL
     -------------------------------------------------------------------------- */
  const projectCatalog = {
    studymind: {
      kicker: 'AI & EdTech',
      title: 'Study Mind AI',
      image: 'assets/images/project-1.jpg',
      desc: 'An AI-powered study companion built to help students organize study materials, summarize concepts, and track learning progress through a clean interactive interface.',
      highlights: [
        'Interactive React frontend for organizing notes, topics, and study sessions',
        'Node.js backend API endpoints handling study workflows and user data',
        'MySQL relational storage for structured subjects, summaries, and progress history'
      ],
      tags: ['React', 'Node.js', 'JavaScript', 'MySQL'],
      github: 'https://github.com',
      live: '#projects'
    },
    ecommerce: {
      kicker: 'Online retail',
      title: 'E-Commerce Website',
      image: 'assets/images/project-2.jpg',
      desc: 'A full-stack e-commerce web application enabling seamless product discovery, category filtering, cart management, and persistent order checkout.',
      highlights: [
        'Responsive storefront built with HTML5, CSS3, and React components',
        'RESTful Node.js backend managing products, cart actions, and order processing',
        'MySQL schema for inventory, customer records, and order tracking'
      ],
      tags: ['HTML5', 'CSS3', 'React', 'Node.js', 'MySQL'],
      github: 'https://github.com',
      live: '#projects'
    },
    foodorder: {
      kicker: 'Food ordering',
      title: 'Online Food Order App',
      image: 'assets/images/project-3.jpg',
      desc: 'An interactive online food ordering web platform offering categorized dishes, real-time cart calculations, smooth checkout, and order status persistence.',
      highlights: [
        'Clean, mobile-friendly menu UI crafted with HTML5, CSS3, and JavaScript',
        'Node.js API handling menu retrieval, cart validation, and order submission',
        'MySQL database storing menu items, customer orders, and order history'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MySQL'],
      github: 'https://github.com',
      live: '#projects'
    }
  };

  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalImage = document.getElementById('modal-image');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalGithub = document.getElementById('modal-github');
  const modalLive = document.getElementById('modal-live');

  let lastFocusedElement = null;

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  const openProjectModal = (projectId) => {
    const data = projectCatalog[projectId];
    if (!data || !modal) return;

    lastFocusedElement = document.activeElement;

    modalImage.src = data.image;
    modalImage.alt = `${data.title} preview`;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
    modalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');
    modalGithub.href = data.github;
    modalLive.href = data.live;
    /* Hide the demo action until a real deployed URL exists. */
    modalLive.hidden = !data.live || data.live === '#projects';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (modalClose) modalClose.focus();
  };

  document.querySelectorAll('.project-preview-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.projectId));
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  if (modal) {
    modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(
        modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hidden && el.offsetParent !== null);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  if (modalLive) {
    modalLive.addEventListener('click', (e) => {
      if (modalLive.getAttribute('href') === '#projects') {
        e.preventDefault();
        closeProjectModal();
        showToast('Live demo is not published yet.');
      }
    });
  }

  /* --------------------------------------------------------------------------
     11. CONTACT FORM, COPY EMAIL & RESUME FEEDBACK
     -------------------------------------------------------------------------- */
  const contactEmail = 'divyadharshini.dev@example.com';

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(contactEmail);
        showToast('Email copied');
      } catch {
        showToast(contactEmail);
      }
    });
  }

  document.querySelectorAll('[download]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Downloading resume');
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const msgInput = document.getElementById('contact-message');
    const errName = document.getElementById('error-name');
    const errEmail = document.getElementById('error-email');
    const errMsg = document.getElementById('error-message');
    const feedback = document.getElementById('form-feedback');

    const setFieldError = (input, errEl, message) => {
      if (!input || !errEl) return;
      input.classList.toggle('invalid', Boolean(message));
      errEl.textContent = message;
    };

    const validateForm = () => {
      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = msgInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameVal.length < 2) {
        setFieldError(nameInput, errName, 'Enter at least 2 characters for your name.');
        valid = false;
      } else {
        setFieldError(nameInput, errName, '');
      }

      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, errEmail, 'Enter a valid email address (for example, name@domain.com).');
        valid = false;
      } else {
        setFieldError(emailInput, errEmail, '');
      }

      if (msgVal.length < 10) {
        setFieldError(msgInput, errMsg, 'Write at least 10 characters in your message.');
        valid = false;
      } else {
        setFieldError(msgInput, errMsg, '');
      }

      return valid;
    };

    [nameInput, emailInput, msgInput].forEach((field) => {
      field.addEventListener('input', () => {
        if (field.classList.contains('invalid')) validateForm();
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      feedback.className = 'form-feedback';
      feedback.textContent = '';

      if (!validateForm()) return;

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = msgInput.value.trim();
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);

      feedback.className = 'form-feedback info';
      feedback.textContent = 'Opening your email app with this message — send it from there to reach me.';
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    });
  }

  /* --------------------------------------------------------------------------
     12. SCROLL PROGRESS RING & BACK TO TOP
     -------------------------------------------------------------------------- */
  const scrollTopFab = document.getElementById('scroll-top-fab');
  const footerTopBtn = document.getElementById('footer-top-btn');
  const progressCircle = document.getElementById('scroll-progress-circle');
  const circleCircumference = 2 * Math.PI * 20;

  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (navbar) navbar.classList.toggle('scrolled', scrollY > 30);
    if (scrollTopFab) scrollTopFab.classList.toggle('visible', scrollY > 420);

    if (progressCircle) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      progressCircle.style.strokeDashoffset = `${circleCircumference * (1 - ratio)}`;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  if (scrollTopFab) scrollTopFab.addEventListener('click', scrollToTop);
  if (footerTopBtn) footerTopBtn.addEventListener('click', scrollToTop);

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

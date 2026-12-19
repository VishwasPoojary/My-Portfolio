/* ==========================================================================
   SCRIPT.JS - Vishwas J Portfolio
   Interactive Engine: Navigation, Bento Sheen, Skills Dashboard, Projects Modal,
   Timeline, Dotted Scroll Roadmap, Lightbox, Copy Email & Formspree Handling
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointerHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* --- 1. POLYFILLS & DIALOG LIGHT-DISMISS FALLBACK --- */
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    const polyfill = document.createElement('script');
    polyfill.src = 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
    document.head.appendChild(polyfill);
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutsideDialog(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutsideDialog(e, dialog)) {
          dialog.close();
        }
        pressedOutside = false;
      });
    });
  }

  /* --- 1b. HERO POSTER WORDMARK FIT FALLBACK (for browsers without text-fit) --- */
  const heroLockup = document.querySelector('.hero-bg-wordmark');
  if (heroLockup && !(typeof CSS !== 'undefined' && CSS.supports && CSS.supports('text-fit', 'grow per-line-all'))) {
    const fitHeroLockup = () => {
      const lines = Array.from(heroLockup.querySelectorAll(':scope > .hero-word'));
      if (lines.length === 0) return;

      for (const line of lines) line.style.removeProperty('--text-fit-scale');
      const containerW = heroLockup.clientWidth;
      if (!containerW) return;

      const widths = lines.map((line) => line.offsetWidth || 1);
      const maxScaleForVh = Math.max(2.6, (window.innerHeight - 285) / 28);
      const scales = widths.map((w) => Math.min(16, maxScaleForVh, (containerW * 0.985) / w));
      lines.forEach((line, idx) => line.style.setProperty('--text-fit-scale', scales[idx].toFixed(3)));
    };

    fitHeroLockup();
    if ('ResizeObserver' in window) {
      new ResizeObserver(fitHeroLockup).observe(heroLockup);
    } else {
      window.addEventListener('resize', fitHeroLockup, { passive: true });
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitHeroLockup);
    }
  }

  /* --- 2. RESPONSIVE FLOATING NAVIGATION & POPOVER MENU --- */
  const headerWrapper = document.getElementById('header-wrapper');
  const headerInner = headerWrapper ? headerWrapper.querySelector('.header-inner') : null;
  const siteMenu = document.getElementById('site-menu');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (headerWrapper && headerInner && siteMenu) {
    let lastMeasuredWidth = 0;

    const updateNavLayout = (forceMeasure = false) => {
      const currentWidth = headerWrapper.clientWidth;
      const isCurrentlyWide = headerWrapper.classList.contains('is-wide');
      if (!forceMeasure && !isCurrentlyWide && currentWidth <= lastMeasuredWidth) {
        return;
      }
      lastMeasuredWidth = currentWidth;

      const wasOpen = siteMenu.matches(':popover-open') || siteMenu.classList.contains(':popover-open');
      headerWrapper.classList.add('is-measuring', 'is-wide');
      siteMenu.removeAttribute('popover');

      const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth;
      if (!fitsInline) {
        headerWrapper.classList.remove('is-wide');
        siteMenu.setAttribute('popover', 'auto');
        if (wasOpen && typeof siteMenu.showPopover === 'function') {
          try {
            siteMenu.showPopover();
          } catch {
            // Ignore if popover cannot be reopened during resize
          }
        }
      }

      requestAnimationFrame(() => {
        headerWrapper.classList.remove('is-measuring');
      });
    };

    updateNavLayout(true);
    if ('ResizeObserver' in window) {
      const navObserver = new ResizeObserver(() => updateNavLayout(false));
      navObserver.observe(headerWrapper);
      navObserver.observe(siteMenu);
    } else {
      window.addEventListener('resize', () => updateNavLayout(true));
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => updateNavLayout(true));
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (!headerWrapper.classList.contains('is-wide') && typeof siteMenu.hidePopover === 'function') {
          try {
            siteMenu.hidePopover();
          } catch {
            // Ignore if already closed
          }
        }
      });
    });
  }

  /* --- 3. SCROLL PROGRESS, SCROLLSPY & EDUCATION ROADMAP ILLUMINATION --- */
  const scrollProgressEl = document.getElementById('page-scroll-progress');
  const supportsScrollTimeline = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline', 'scroll()');
  const eduRoadmap = document.getElementById('edu-roadmap');
  const eduMaskRect = eduRoadmap ? eduRoadmap.querySelector('.edu-mask-rect') : null;
  const eduMilestones = eduRoadmap ? Array.from(eduRoadmap.querySelectorAll('.edu-milestone')) : [];
  let cachedMetrics = { maxScroll: 1, sectionBounds: [] };

  const measureLayoutMetrics = () => {
    cachedMetrics = {
      maxScroll: Math.max(1, document.documentElement.scrollHeight - window.innerHeight),
      sectionBounds: Array.from(sections).map((section) => ({
        id: section.getAttribute('id'),
        top: section.offsetTop,
        bottom: section.offsetTop + section.offsetHeight,
      })),
    };
  };

  const updateScrollEffects = () => {
    const scrollY = window.scrollY;
    const roadmapRect = eduRoadmap ? eduRoadmap.getBoundingClientRect() : null;

    if (headerWrapper) {
      headerWrapper.classList.toggle('header-scrolled', scrollY > 32);
    }

    if (scrollProgressEl && !supportsScrollTimeline) {
      const ratio = Math.min(1, Math.max(0, scrollY / cachedMetrics.maxScroll));
      scrollProgressEl.style.setProperty('--scroll-progress', ratio.toFixed(4));
    }

    // Active-section scrollspy
    if (cachedMetrics.sectionBounds.length > 0 && navLinks.length > 0) {
      let currentSection = '';
      const probeY = scrollY + 180;
      cachedMetrics.sectionBounds.forEach((bound) => {
        if (probeY >= bound.top && probeY < bound.bottom) {
          currentSection = bound.id;
        }
      });

      if (scrollY >= cachedMetrics.maxScroll - 24) {
        const lastBound = cachedMetrics.sectionBounds[cachedMetrics.sectionBounds.length - 1];
        if (lastBound) currentSection = lastBound.id;
      }

      if (currentSection) {
        const matchingLink = Array.from(navLinks).find(
          (link) => link.getAttribute('href') === `#${currentSection}`
        );
        if (matchingLink) {
          navLinks.forEach((link) => {
            const isCurrent = link === matchingLink;
            link.classList.toggle('active', isCurrent);
            if (isCurrent) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      }
    }

    // Progressive illumination of the Education dotted roadmap path
    if (eduRoadmap && roadmapRect) {
      const vh = window.innerHeight || 900;
      const startY = vh * 0.78;
      const totalTravel = roadmapRect.height + vh * 0.42;
      const rawProgress = (startY - roadmapRect.top) / Math.max(1, totalTravel);
      const progress = Math.min(1, Math.max(0.18, rawProgress));

      eduRoadmap.style.setProperty('--edu-progress', progress.toFixed(3));
      if (eduMaskRect) {
        eduMaskRect.setAttribute('height', (progress * 300).toFixed(1));
      }

      eduMilestones.forEach((milestone) => {
        const threshold = Number.parseFloat(milestone.dataset.milestoneThreshold || '0');
        milestone.classList.toggle('is-lit', progress >= threshold);
      });
    }
  };

  let scrollRafPending = false;
  window.addEventListener('scroll', () => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(() => {
        updateScrollEffects();
        scrollRafPending = false;
      });
    }
  }, { passive: true });
  window.addEventListener('resize', () => {
    measureLayoutMetrics();
    updateScrollEffects();
  }, { passive: true });
  measureLayoutMetrics();
  updateScrollEffects();

  /* --- 4. SCROLL REVEAL OBSERVER --- */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -36px 0px',
    });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('active'));
  }

  /* --- 5. ABOUT BENTO POINTER SHEEN --- */
  if (finePointerHover && !prefersReducedMotion) {
    document.querySelectorAll('[data-bento-interactive]').forEach((tile) => {
      tile.addEventListener('pointermove', (e) => {
        const rect = tile.getBoundingClientRect();
        tile.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        tile.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }

  /* --- 6. SKILL UNIVERSE (Initialized in js/skill-universe.js) --- */

  /* --- 7. MOVING PROJECTS CAROUSEL + KEYBOARD / PAUSE CONTROLS + DETAILS MODAL --- */
  const projectsWrapper = document.getElementById('projects-scroll-wrapper');
  const projectsTrack = document.getElementById('projects-scroll-track');
  const projectsContainer = projectsWrapper?.closest('.scroll-row-container');
  const toggleMotionBtn = document.getElementById('projects-toggle-motion');
  const prevProjectBtn = document.getElementById('projects-prev');
  const nextProjectBtn = document.getElementById('projects-next');

  const syncCarouselMask = () => {
    if (!projectsContainer || !projectsWrapper) return;
    projectsContainer.classList.toggle('is-scrolled-x', projectsWrapper.scrollLeft > 4);
  };

  // Clone Set 1 cleanly so only unique cards live in source HTML while maintaining smooth seamless marquee
  let originalProjectCount = 0;
  if (projectsTrack) {
    const baseCards = Array.from(projectsTrack.children);
    originalProjectCount = baseCards.length;
    if (originalProjectCount > 0) {
      for (let copyIdx = 0; copyIdx < 3; copyIdx += 1) {
        baseCards.forEach((card) => {
          const clone = card.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelectorAll('a, button').forEach((ctrl) => {
            ctrl.setAttribute('tabindex', '-1');
          });
          projectsTrack.appendChild(clone);
        });
      }
    }
  }

  const initProjectsCarousel = () => {
    if (!projectsWrapper || !projectsTrack || originalProjectCount === 0) return;

    let isDown = false;
    let hasMoved = false;
    let startX = 0;
    let startScrollLeft = 0;
    let isHovered = false;
    let isUserPaused = prefersReducedMotion;
    let resumeTimeout = null;
    let loopDist = 0;
    let currentScroll = projectsWrapper.scrollLeft || 0;
    let lastTime = null;
    const speedInPxPerSec = 28;

    const updateToggleUi = () => {
      if (!toggleMotionBtn) return;
      const icon = toggleMotionBtn.querySelector('i');
      const label = toggleMotionBtn.querySelector('span');
      if (isUserPaused) {
        if (icon) icon.className = 'fa-solid fa-play';
        if (label) label.textContent = 'Resume';
        toggleMotionBtn.setAttribute('aria-label', 'Resume auto-scroll');
      } else {
        if (icon) icon.className = 'fa-solid fa-pause';
        if (label) label.textContent = 'Pause';
        toggleMotionBtn.setAttribute('aria-label', 'Pause auto-scroll');
      }
    };
    updateToggleUi();

    const updateLoopDistance = () => {
      const items = projectsTrack.children;
      if (items.length > originalProjectCount && items[originalProjectCount]) {
        const dist = items[originalProjectCount].offsetLeft - items[0].offsetLeft;
        if (dist > 50) loopDist = dist;
      }
      if (!loopDist || loopDist <= 0) {
        loopDist = projectsTrack.scrollWidth / 4;
      }
    };

    updateLoopDistance();
    window.addEventListener('resize', updateLoopDistance, { passive: true });
    window.addEventListener('load', updateLoopDistance);
    setTimeout(updateLoopDistance, 300);

    const wrapOffset = (val) => {
      if (!loopDist || loopDist <= 0) return Math.max(0, val);
      let next = val;
      while (next >= loopDist) next -= loopDist;
      while (next < 0) next += loopDist;
      return next;
    };

    const scrollByStep = (direction) => {
      const firstCard = projectsTrack.children[0];
      const step = firstCard ? firstCard.getBoundingClientRect().width + 22 : 360;
      const nextPos = wrapOffset(projectsWrapper.scrollLeft + direction * step);
      currentScroll = nextPos;
      projectsWrapper.scrollTo({
        left: nextPos,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    };

    if (toggleMotionBtn) {
      toggleMotionBtn.addEventListener('click', () => {
        isUserPaused = !isUserPaused;
        updateToggleUi();
      });
    }

    if (prevProjectBtn) {
      prevProjectBtn.addEventListener('click', () => scrollByStep(-1));
    }

    if (nextProjectBtn) {
      nextProjectBtn.addEventListener('click', () => scrollByStep(1));
    }

    projectsWrapper.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollByStep(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollByStep(-1);
      }
    });

    let isInViewport = true;
    const projectsSection = document.getElementById('projects');
    if ('IntersectionObserver' in window && projectsSection) {
      const projObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInViewport = entry.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      projObserver.observe(projectsSection);
    }

    function step(currentTime) {
      if (!lastTime) lastTime = currentTime;
      const deltaTime = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;

      const animationsOn = document.documentElement.getAttribute('data-animations') !== 'off';
      const modalActive = document.getElementById('project-detail-dialog')?.open === true;
      if (!isDown && !isHovered && !isUserPaused && !modalActive && isInViewport && !document.hidden && animationsOn) {
        currentScroll = wrapOffset(currentScroll + speedInPxPerSec * deltaTime);
        projectsWrapper.scrollLeft = currentScroll;
      } else if (!isDown) {
        currentScroll = projectsWrapper.scrollLeft;
      }
      syncCarouselMask();

      requestAnimationFrame(step);
    }
    syncCarouselMask();
    projectsWrapper.addEventListener('scroll', syncCarouselMask, { passive: true });
    requestAnimationFrame(step);

    projectsWrapper.addEventListener('mouseenter', () => {
      isHovered = true;
      clearTimeout(resumeTimeout);
    });

    projectsWrapper.addEventListener('mouseleave', () => {
      if (!isDown) isHovered = false;
    });

    projectsWrapper.addEventListener('focusin', () => {
      isHovered = true;
      clearTimeout(resumeTimeout);
    });

    projectsWrapper.addEventListener('focusout', () => {
      if (!projectsWrapper.matches(':hover') && !projectsWrapper.contains(document.activeElement)) {
        isHovered = false;
      }
    });

    projectsWrapper.addEventListener('mousedown', (e) => {
      if (e.target.closest('a, button')) return;
      isDown = true;
      hasMoved = false;
      isHovered = true;
      clearTimeout(resumeTimeout);
      projectsWrapper.classList.add('grabbing');
      startX = e.pageX - projectsWrapper.offsetLeft;
      startScrollLeft = projectsWrapper.scrollLeft;
    });

    window.addEventListener('mouseup', (e) => {
      if (!isDown) return;
      isDown = false;
      projectsWrapper.classList.remove('grabbing');
      currentScroll = projectsWrapper.scrollLeft;
      if (!projectsWrapper.contains(e.target)) isHovered = false;
    });

    projectsWrapper.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - projectsWrapper.offsetLeft;
      if (Math.abs(x - startX) > 4) {
        hasMoved = true;
        e.preventDefault();
        const walk = (x - startX) * 1.45;
        currentScroll = wrapOffset(startScrollLeft - walk);
        projectsWrapper.scrollLeft = currentScroll;
      }
    });

    projectsWrapper.addEventListener('click', (e) => {
      if (hasMoved) {
        e.preventDefault();
        e.stopPropagation();
        hasMoved = false;
      }
    }, true);

    projectsWrapper.addEventListener('wheel', (e) => {
      isHovered = true;
      clearTimeout(resumeTimeout);
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      currentScroll = wrapOffset(currentScroll + delta * 0.8);
      projectsWrapper.scrollLeft = currentScroll;
      resumeTimeout = setTimeout(() => {
        if (!projectsWrapper.matches(':hover')) isHovered = false;
      }, 650);
    }, { passive: true });

    projectsWrapper.addEventListener('touchstart', () => {
      isHovered = true;
      currentScroll = projectsWrapper.scrollLeft;
      clearTimeout(resumeTimeout);
    }, { passive: true });

    projectsWrapper.addEventListener('touchmove', () => {
      currentScroll = projectsWrapper.scrollLeft;
    }, { passive: true });

    projectsWrapper.addEventListener('touchend', () => {
      currentScroll = projectsWrapper.scrollLeft;
      resumeTimeout = setTimeout(() => {
        isHovered = false;
      }, 1000);
    }, { passive: true });
  };

  initProjectsCarousel();

  /* Project Details Dialog */
  const PROJECT_DATA = {
    adaptiq: {
      title: 'AdaptIQ',
      category: 'Adaptive Learning',
      summary: 'An adaptive web learning platform providing personalized quiz assessments and interactive study tools for students.',
      highlights: [
        'Provides personalized quiz flows and interactive study utilities tailored for learners.',
        'Developed collaboratively as a team web project with Firebase setup, hosting workflows, and interactive UI layout led by Vishwas J.',
        'Includes a dedicated collaborators showcase highlighting all contributing team members.',
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
      demoUrl: 'https://vishwaspoojary.github.io/AdaptIQ/',
      githubUrl: 'https://github.com/VishwasPoojary/AdaptIQ',
      collaboratorsUrl: 'collaborators.html',
    },
    cyberoptimus: {
      title: 'CyberOptimus',
      category: 'Security Assessment',
      summary: 'An AI-assisted cybersecurity platform designed to evaluate website security, detect phishing indicators, and inspect files.',
      highlights: [
        'Evaluates website security posture with practical checks designed for quick inspection.',
        'Detects potential phishing indicators and supports structured file inspection workflows.',
        'Built with Python/Flask backend logic, SQLite/SQL storage, and web security fundamentals.',
      ],
      tags: ['Python', 'Flask', 'SQLite', 'SQL', 'Web Security'],
      demoUrl: 'https://cyberoptimus.onrender.com',
      githubUrl: 'https://github.com',
      collaboratorsUrl: null,
    },
    techmanthan: {
      title: 'Tech Manthan',
      category: 'Event Web Portal',
      summary: 'A college technical fest website facilitating event information, competition schedules, and online participant registration.',
      highlights: [
        'Structured portal presenting fest events, competition schedules, and participant registration workflows.',
        'Contributed responsive web design, layout optimization, and interactive event user experience.',
        'Includes a team collaborators overview page crediting contributors.',
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Responsive UI'],
      demoUrl: 'https://vishwaspoojary.github.io/Tech-Manthan-6.0/',
      githubUrl: 'https://github.com/VishwasPoojary/Tech-Manthan-6.0',
      collaboratorsUrl: 'tech-manthan-collaborators.html',
    },
    quizmaster: {
      title: 'Quiz Master',
      category: 'Interactive Quiz',
      summary: 'An interactive quiz website designed for conducting technical and educational quizzes with a simple and engaging user experience.',
      highlights: [
        'Focused single-purpose quiz delivery built for conducting educational and technical assessments cleanly.',
        'Designed responsive web pages with interactive question-and-answer feedback.',
        'Hosted live with source code publicly inspectable on GitHub.',
      ],
      tags: ['HTML', 'CSS', 'JavaScript'],
      demoUrl: 'https://vishwaspoojary.github.io/Quiz_Master/',
      githubUrl: 'https://github.com/VishwasPoojary/Quiz_Master',
      collaboratorsUrl: null,
    },
  };

  const projectDialog = document.getElementById('project-detail-dialog');
  const projectDialogTitle = document.getElementById('project-detail-title');
  const projectDialogCat = document.getElementById('project-detail-category');
  const projectDialogSummary = document.getElementById('project-detail-summary');
  const projectDialogHighlights = document.getElementById('project-detail-highlights');
  const projectDialogTags = document.getElementById('project-detail-tags');
  const projectDialogLinks = document.getElementById('project-detail-links');

  const createProjectActionLink = (href, label, iconClass, primary = false, external = true) => {
    const a = document.createElement('a');
    a.href = href;
    a.className = `btn ${primary ? 'btn-primary' : 'btn-secondary'} btn-sm`;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    const icon = document.createElement('i');
    icon.className = iconClass;
    icon.setAttribute('aria-hidden', 'true');
    const span = document.createElement('span');
    span.textContent = label;
    a.append(icon, span);
    return a;
  };

  document.addEventListener('click', (e) => {
    const detailsBtn = e.target.closest('.project-details-btn');
    if (!detailsBtn || !projectDialog) return;

    const projectId = detailsBtn.dataset.projectId;
    const data = PROJECT_DATA[projectId];
    if (!data) return;

    if (projectDialogCat) projectDialogCat.textContent = data.category;
    if (projectDialogTitle) projectDialogTitle.textContent = data.title;
    if (projectDialogSummary) projectDialogSummary.textContent = data.summary;

    if (projectDialogHighlights) {
      projectDialogHighlights.replaceChildren();
      data.highlights.forEach((point) => {
        const li = document.createElement('li');
        li.textContent = point;
        projectDialogHighlights.appendChild(li);
      });
    }

    if (projectDialogTags) {
      projectDialogTags.replaceChildren();
      data.tags.forEach((tagText) => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tagText;
        projectDialogTags.appendChild(span);
      });
    }

    if (projectDialogLinks) {
      projectDialogLinks.replaceChildren();
      projectDialogLinks.appendChild(
        createProjectActionLink(data.demoUrl, 'Live Demo', 'fa-solid fa-arrow-up-right-from-square', true, true)
      );
      projectDialogLinks.appendChild(
        createProjectActionLink(data.githubUrl, 'GitHub', 'fa-brands fa-github', false, true)
      );
      if (data.collaboratorsUrl) {
        projectDialogLinks.appendChild(
          createProjectActionLink(data.collaboratorsUrl, 'Collaborators', 'fa-solid fa-users', false, false)
        );
      }
    }

    if (!projectDialog.open) projectDialog.showModal();
  });

  /* --- 8. CERTIFICATIONS ORGANIZATION INSPECTOR + ZOOMABLE LIGHTBOX --- */
  const CERT_ORGANIZATIONS = {
    ibm: {
      id: 'ibm',
      name: 'IBM SkillsBuild',
      certs: [
        {
          id: 'ibm-ai',
          title: 'AI Fundamentals: Foundations for Understanding AI',
          shortTitle: 'AI Fundamentals',
          src: 'IBM_AI_Fundamentals_Certificate_HQ.png',
          issued: '15 JUL 2026',
          status: 'Completed',
          verifyUrl: 'https://www.credly.com/go/ELt88XJt',
          verifyLabel: 'Verify on Credly',
          details: 'Issued to Vishwas J · 15 JUL 2026 · Credly Verified',
        },
        {
          id: 'ibm-lifelong',
          title: 'Lifelong Professional Skills',
          shortTitle: 'Lifelong Professional Skills',
          src: 'LifeLong Professional.png',
          issued: '15 JUL 2026',
          status: 'Completed',
          verifyUrl: 'https://www.credly.com/go/Mov1ixLg',
          verifyLabel: 'Verify on Credly',
          details: 'Issued to Vishwas J · 15 JUL 2026 · Credly Verified',
        },
      ],
    },
    infosys: {
      id: 'infosys',
      name: 'Infosys Springboard',
      certs: [
        {
          id: 'infosys-cloud',
          title: 'Introduction to Cloud Computing',
          shortTitle: 'Introduction to Cloud Computing',
          src: 'Infosys.png',
          issued: 'July 9, 2026',
          status: 'Completed',
          verifyUrl: 'https://verify.onwingspan.com',
          verifyLabel: 'Verify on Wingspan',
          details: 'Awarded to Vishwas J · July 9, 2026 · Infosys Springboard',
        },
      ],
    },
    nptel: {
      id: 'nptel',
      name: 'SWAYAM NPTEL',
      certs: [
        {
          id: 'nptel-python',
          title: 'Python for Data Science',
          shortTitle: 'Python for Data Science',
          src: 'python_for_data_science_certificate.png',
          issued: 'Jan–Feb 2025',
          status: 'Elite (60%)',
          verifyUrl: null,
          verifyLabel: null,
          details: 'IIT Madras · 4-Week Course · Roll No: NPTEL25CS60S437700352',
        },
      ],
    },
  };

  const certDialog = document.getElementById('cert-lightbox-dialog');
  const certTitleEl = document.getElementById('cert-lightbox-title');
  const certIssuerEl = document.getElementById('cert-lightbox-issuer');
  const certSelectorBar = document.getElementById('cert-selector-bar');
  const certMetaBar = document.getElementById('cert-meta-bar');
  const certStage = document.getElementById('cert-lightbox-stage');
  const certPanWrap = document.getElementById('cert-img-panwrap');
  const certLoader = document.getElementById('cert-stage-loader');
  const certImgEl = document.getElementById('cert-lightbox-img');
  const certVerifyLink = document.getElementById('cert-verify-link');
  const certExternalLink = document.getElementById('cert-lightbox-external');
  const certZoomOutBtn = document.getElementById('cert-zoom-out');
  const certZoomInBtn = document.getElementById('cert-zoom-in');
  const certZoomResetBtn = document.getElementById('cert-zoom-reset');
  const certZoomReadout = document.getElementById('cert-zoom-readout');
  const certFullscreenBtn = document.getElementById('cert-fullscreen-btn');

  if (certDialog && certImgEl) {
    let activeOrg = null;
    let activeCertIdx = 0;
    let certScale = 1;
    let certPanX = 0;
    let certPanY = 0;
    let isCertCssFs = false;

    const applyCertTransform = () => {
      if (certScale <= 1.01) {
        certScale = 1;
        certPanX = 0;
        certPanY = 0;
      }
      if (certPanWrap) {
        certPanWrap.style.transform = `translate3d(${certPanX.toFixed(1)}px, ${certPanY.toFixed(1)}px, 0) scale(${certScale.toFixed(2)})`;
      }
      if (certStage) {
        certStage.classList.toggle('is-zoomed', certScale > 1);
      }
      if (certZoomReadout) {
        certZoomReadout.textContent = `${Math.round(certScale * 100)}%`;
      }
      if (certZoomOutBtn) certZoomOutBtn.disabled = certScale <= 1;
      if (certZoomInBtn) certZoomInBtn.disabled = certScale >= 3;
      if (certZoomResetBtn) certZoomResetBtn.disabled = certScale <= 1;
    };

    const setCertZoom = (nextScale) => {
      certScale = Math.max(1, Math.min(3, nextScale));
      applyCertTransform();
    };

    const renderCertMeta = (org, cert) => {
      if (!certMetaBar) return;
      certMetaBar.replaceChildren();
      [
        { icon: 'fa-solid fa-building', text: org.name },
        { icon: 'fa-regular fa-calendar-check', text: cert.issued },
        { icon: 'fa-solid fa-circle-check', text: cert.status },
        { icon: 'fa-solid fa-fingerprint', text: cert.details },
      ].forEach((entry) => {
        const pill = document.createElement('span');
        pill.className = 'cert-meta-pill';
        const ico = document.createElement('i');
        ico.className = entry.icon;
        ico.setAttribute('aria-hidden', 'true');
        const txt = document.createElement('span');
        txt.textContent = entry.text;
        pill.append(ico, txt);
        certMetaBar.appendChild(pill);
      });
    };

    const renderSelectorBar = (org) => {
      if (!certSelectorBar) return;
      certSelectorBar.replaceChildren();
      if (org.certs.length <= 1) {
        certSelectorBar.hidden = true;
        return;
      }
      certSelectorBar.hidden = false;
      org.certs.forEach((cert, idx) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'cert-selector-tab';
        tab.setAttribute('role', 'tab');
        const isCurrent = idx === activeCertIdx;
        tab.setAttribute('aria-selected', String(isCurrent));
        tab.tabIndex = isCurrent ? 0 : -1;
        tab.dataset.certIndex = String(idx);

        const titleSpan = document.createElement('span');
        titleSpan.textContent = cert.shortTitle;
        const dateSpan = document.createElement('span');
        dateSpan.className = 'cert-selector-date';
        dateSpan.textContent = cert.issued;
        tab.append(titleSpan, dateSpan);

        tab.addEventListener('click', () => selectCertificate(idx));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const dir = e.key === 'ArrowRight' ? 1 : -1;
            const nextIdx = (idx + dir + org.certs.length) % org.certs.length;
            selectCertificate(nextIdx, { focusTab: true });
          }
        });
        certSelectorBar.appendChild(tab);
      });
    };

    const selectCertificate = (idx, { focusTab = false } = {}) => {
      if (!activeOrg || !activeOrg.certs[idx]) return;
      activeCertIdx = idx;
      const cert = activeOrg.certs[idx];

      setCertZoom(1);
      if (certIssuerEl) certIssuerEl.textContent = activeOrg.name;
      if (certTitleEl) certTitleEl.textContent = cert.title;
      if (certExternalLink) {
        certExternalLink.href = cert.src;
        certExternalLink.setAttribute('aria-label', `Open full-resolution ${cert.shortTitle} image in new tab`);
      }
      if (certVerifyLink) {
        if (cert.verifyUrl) {
          certVerifyLink.href = cert.verifyUrl;
          certVerifyLink.hidden = false;
          const lbl = certVerifyLink.querySelector('span');
          if (lbl) lbl.textContent = cert.verifyLabel || 'Verify';
        } else {
          certVerifyLink.hidden = true;
          certVerifyLink.removeAttribute('href');
        }
      }

      renderCertMeta(activeOrg, cert);
      renderSelectorBar(activeOrg);

      if (focusTab && certSelectorBar) {
        const nextBtn = certSelectorBar.querySelector(`[data-cert-index="${idx}"]`);
        nextBtn?.focus();
      }

      // Lazy load high-resolution original asset only when inspected
      if (certLoader) certLoader.hidden = false;
      certImgEl.classList.add('is-loading');
      certImgEl.onload = () => {
        if (certLoader) certLoader.hidden = true;
        certImgEl.classList.remove('is-loading');
      };
      certImgEl.onerror = () => {
        if (certLoader) certLoader.hidden = true;
        certImgEl.classList.remove('is-loading');
      };
      certImgEl.src = cert.src;
      certImgEl.alt = `${activeOrg.name} — ${cert.title} certificate awarded to Vishwas J`;
      if (certImgEl.complete) {
        if (certLoader) certLoader.hidden = true;
        certImgEl.classList.remove('is-loading');
      }
    };

    const openOrganizationCerts = (orgId) => {
      const org = CERT_ORGANIZATIONS[orgId];
      if (!org) return;
      activeOrg = org;
      activeCertIdx = 0;
      selectCertificate(0);
      if (!certDialog.open) certDialog.showModal();
    };

    document.addEventListener('click', (e) => {
      const orgBtn = e.target.closest('.cert-org-inspect-btn');
      if (!orgBtn) return;
      openOrganizationCerts(orgBtn.dataset.certOrg);
    });

    certZoomInBtn?.addEventListener('click', () => setCertZoom(certScale + 0.35));
    certZoomOutBtn?.addEventListener('click', () => setCertZoom(certScale - 0.35));
    certZoomResetBtn?.addEventListener('click', () => setCertZoom(1));

    // Double-click, drag pan, wheel, and multi-touch pinch zoom on certificate stage
    if (certStage) {
      const stagePtrs = new Map();
      let panStart = null;
      let pinchStartDist = 0;
      let pinchStartScale = 1;

      certStage.addEventListener('dblclick', () => {
        setCertZoom(certScale > 1.05 ? 1 : 1.85);
      });

      certStage.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        stagePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try {
          certStage.setPointerCapture(e.pointerId);
        } catch {}

        if (stagePtrs.size === 1 && certScale > 1) {
          panStart = { x: e.clientX - certPanX, y: e.clientY - certPanY };
          certStage.classList.add('is-dragging');
        } else if (stagePtrs.size === 2) {
          panStart = null;
          certStage.classList.remove('is-dragging');
          const [p1, p2] = Array.from(stagePtrs.values());
          pinchStartDist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
          pinchStartScale = certScale;
        }
      });

      certStage.addEventListener('pointermove', (e) => {
        if (!stagePtrs.has(e.pointerId)) return;
        stagePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (stagePtrs.size === 1 && panStart && certScale > 1) {
          certPanX = e.clientX - panStart.x;
          certPanY = e.clientY - panStart.y;
          applyCertTransform();
        } else if (stagePtrs.size === 2) {
          const [p1, p2] = Array.from(stagePtrs.values());
          const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
          setCertZoom(pinchStartScale * (dist / pinchStartDist));
        }
      });

      const releaseCertPtr = (e) => {
        if (!stagePtrs.has(e.pointerId)) return;
        stagePtrs.delete(e.pointerId);
        try {
          certStage.releasePointerCapture(e.pointerId);
        } catch {}

        if (stagePtrs.size === 1 && certScale > 1) {
          const [rem] = Array.from(stagePtrs.values());
          panStart = { x: rem.x - certPanX, y: rem.y - certPanY };
          certStage.classList.add('is-dragging');
        } else {
          panStart = null;
          certStage.classList.remove('is-dragging');
        }
      };

      certStage.addEventListener('pointerup', releaseCertPtr);
      certStage.addEventListener('pointercancel', releaseCertPtr);

      certStage.addEventListener(
        'wheel',
        (e) => {
          if (!e.ctrlKey && !e.metaKey && certScale <= 1) return;
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.22 : -0.22;
          setCertZoom(certScale + delta);
        },
        { passive: false }
      );
    }

    const syncCertFullscreenUI = () => {
      const active = document.fullscreenElement === certDialog || isCertCssFs;
      certDialog.classList.toggle('is-cert-fullscreen', active);
      if (certFullscreenBtn) {
        certFullscreenBtn.setAttribute('aria-expanded', String(active));
        const ico = certFullscreenBtn.querySelector('i');
        const lbl = certFullscreenBtn.querySelector('.cert-ctrl-label');
        if (ico) ico.className = active ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
        if (lbl) lbl.textContent = active ? 'Exit Fullscreen' : 'Fullscreen';
      }
    };

    const exitCertFullscreen = async () => {
      if (document.fullscreenElement === certDialog && typeof document.exitFullscreen === 'function') {
        try {
          await document.exitFullscreen();
        } catch {}
      }
      isCertCssFs = false;
      syncCertFullscreenUI();
    };

    certFullscreenBtn?.addEventListener('click', async () => {
      const active = document.fullscreenElement === certDialog || isCertCssFs;
      if (active) {
        await exitCertFullscreen();
        return;
      }
      let nativeOk = false;
      if (typeof certDialog.requestFullscreen === 'function') {
        try {
          await certDialog.requestFullscreen();
          nativeOk = document.fullscreenElement === certDialog;
        } catch {
          nativeOk = false;
        }
      }
      if (!nativeOk) isCertCssFs = true;
      syncCertFullscreenUI();
    });

    document.addEventListener('fullscreenchange', syncCertFullscreenUI);

    certDialog.addEventListener('keydown', (e) => {
      if (!certDialog.open) return;
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setCertZoom(certScale + 0.35);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setCertZoom(certScale - 0.35);
      } else if (e.key === '0') {
        e.preventDefault();
        setCertZoom(1);
      } else if (e.key === 'ArrowRight' && activeOrg && activeOrg.certs.length > 1 && !e.target.closest('.cert-selector-tab')) {
        selectCertificate((activeCertIdx + 1) % activeOrg.certs.length);
      } else if (e.key === 'ArrowLeft' && activeOrg && activeOrg.certs.length > 1 && !e.target.closest('.cert-selector-tab')) {
        selectCertificate((activeCertIdx - 1 + activeOrg.certs.length) % activeOrg.certs.length);
      }
    });

    certDialog.addEventListener('close', () => {
      if (certDialog.open) return;
      if (isCertCssFs || document.fullscreenElement === certDialog) {
        exitCertFullscreen();
      }
      setCertZoom(1);
      certImgEl.removeAttribute('src');
    });
  }

  /* Fallback close handler for dialogs when Invoker Commands aren't supported natively */
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button[command][commandfor]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (!target || !(target instanceof HTMLDialogElement)) return;
      const cmd = btn.getAttribute('command');
      if (cmd === 'show-modal' && !target.open) target.showModal();
      else if (cmd === 'close' && target.open) target.close();
    });
  }

  /* --- 9. COPY EMAIL ACTION + LIVE REGION FEEDBACK --- */
  const copyTimers = new WeakMap();
  let lastCopyAnnouncement = '';

  const legacyCopy = (text) => {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement('textarea'), { value: text });
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  };

  const reportCopy = (button, ok) => {
    const tip = button.nextElementSibling;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    let msg = ok ? 'Copied' : 'Copy failed';
    if (msg === lastCopyAnnouncement) msg += '\u00A0';
    lastCopyAnnouncement = msg;

    if (tip) tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    requestAnimationFrame(() => {
      if (tip) tip.textContent = msg;
    });
    copyTimers.set(button, setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (tip) tip.textContent = '';
    }, 2000));
  };

  const copyFromTarget = async (button, target) => {
    const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      reportCopy(button, true);
    } catch {
      reportCopy(button, legacyCopy(text));
    }
  };

  document.addEventListener('command', (event) => {
    if (event.command === '--copy-email' && event.target) {
      copyFromTarget(event.source, event.target);
    }
  }, true);

  if (!('CommandEvent' in window)) {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy-email"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor'));
      if (target) copyFromTarget(button, target);
    });
  }

  /* --- 10. GENUINE FORMSPREE SUBMISSION & NOTIFICATION TOAST --- */
  const contactForm = document.getElementById('contact-form');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');
  const contactFormStatus = document.getElementById('contact-form-status');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastIcon = document.getElementById('toast-icon');
  let toastTimeout = null;

  const showToast = (msg, isError = false) => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    if (toastIcon) {
      toastIcon.className = isError ? 'fa-solid fa-circle-exclamation toast-icon' : 'fa-solid fa-circle-check toast-icon';
      toastIcon.style.color = isError ? 'var(--status-err-text)' : 'var(--accent-secondary)';
    }
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  };

  const setStatusBanner = (type, htmlMessage) => {
    if (!contactFormStatus) return;
    contactFormStatus.className = `form-status-banner is-${type}`;
    contactFormStatus.hidden = false;
    contactFormStatus.replaceChildren();

    if (typeof htmlMessage === 'string') {
      contactFormStatus.textContent = htmlMessage;
    } else {
      contactFormStatus.appendChild(htmlMessage);
    }
  };

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        const firstInvalid = contactForm.querySelector(':invalid');
        firstInvalid?.focus();
        return;
      }

      const submitLabel = contactSubmitBtn?.querySelector('.submit-label');
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.setAttribute('aria-busy', 'true');
      }
      if (submitLabel) submitLabel.textContent = 'Sending...';
      if (contactFormStatus) contactFormStatus.hidden = true;

      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(contactForm),
        });

        if (res.ok) {
          contactForm.reset();
          setStatusBanner('success', 'Thank you! Your message has been sent via Formspree.');
          showToast('Message delivered successfully.');
        } else {
          let errText = 'Form submission could not be completed by the endpoint right now. Please email ';
          try {
            const payload = await res.json();
            if (payload && Array.isArray(payload.errors) && payload.errors.length > 0) {
              errText = `${payload.errors.map((err) => err.message).join(' ')} You can also email `;
            }
          } catch {
            // Keep default honest fallback message
          }
          const wrap = document.createElement('span');
          wrap.append(document.createTextNode(errText));
          const mailLink = document.createElement('a');
          mailLink.href = 'mailto:vishwaspoojary140@gmail.com';
          mailLink.textContent = 'vishwaspoojary140@gmail.com';
          wrap.append(mailLink, document.createTextNode(' directly.'));
          setStatusBanner('error', wrap);
          showToast('Submission failed. Use direct email fallback.', true);
        }
      } catch {
        const wrap = document.createElement('span');
        wrap.append(document.createTextNode('Network unavailable while sending form. Please email '));
        const mailLink = document.createElement('a');
        mailLink.href = 'mailto:vishwaspoojary140@gmail.com';
        mailLink.textContent = 'vishwaspoojary140@gmail.com';
        wrap.append(mailLink, document.createTextNode(' directly.'));
        setStatusBanner('error', wrap);
        showToast('Network error while submitting form.', true);
      } finally {
        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.removeAttribute('aria-busy');
        }
        if (submitLabel) submitLabel.textContent = 'Send Message';
      }
    });
  }

  /* --- 11. BACK-TO-TOP BUTTON --- */
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* --- 12. QUICK JUMP PORTFOLIO SEARCH MODAL --- */
  const searchDialog = document.getElementById('portfolio-search-dialog');
  const searchInput = document.getElementById('portfolio-search-input');
  const searchResults = document.getElementById('portfolio-search-results');
  const searchEmpty = document.getElementById('portfolio-search-empty');

  if (searchDialog && searchInput && searchResults && searchEmpty) {
    const quickItems = [
      { label: 'Recruiter View — Compact Executive Profile & Resume', tag: 'Overview', action: 'recruiter' },
      { label: 'About Me — BCA Student & Bento Overview', tag: 'Section', href: '#about' },
      { label: 'Skill Universe — Python, Java, JS, Flask, SQLite, Firebase, Git', tag: 'Interactive', href: '#skills' },
      { label: 'AdaptIQ — Adaptive Learning Platform', tag: 'Project', href: '#projects' },
      { label: 'CyberOptimus — AI-Assisted Web Security', tag: 'Project', href: '#projects' },
      { label: 'Tech Manthan — Event Web Portal', tag: 'Project', href: '#projects' },
      { label: 'Quiz Master — Interactive Quiz Web App', tag: 'Project', href: '#projects' },
      { label: 'Web Developer Intern — InAmigos Foundation', tag: 'Experience', href: '#experience' },
      { label: 'Educational Journey — BCA, PUC, SSLC', tag: 'Education', href: '#education' },
      { label: 'AI Fundamentals — IBM SkillsBuild', tag: 'Credential', href: '#certifications' },
      { label: 'Introduction to Cloud Computing — Infosys', tag: 'Credential', href: '#certifications' },
      { label: 'Python for Data Science — SWAYAM NPTEL', tag: 'Credential', href: '#certifications' },
      { label: 'Lifelong Professional Skills — IBM SkillsBuild', tag: 'Credential', href: '#certifications' },
      { label: 'Contact, Email Copy & Resume', tag: 'Contact', href: '#contact' },
    ];

    const renderSearchResults = (query) => {
      const q = query.trim().toLowerCase();
      const filtered = q
        ? quickItems.filter((item) => `${item.label} ${item.tag}`.toLowerCase().includes(q))
        : quickItems;

      searchResults.replaceChildren();
      searchEmpty.hidden = filtered.length > 0;

      filtered.forEach((item) => {
        const li = document.createElement('li');
        const link = item.action ? document.createElement('button') : document.createElement('a');
        link.className = 'search-result-link';
        if (item.action) {
          link.type = 'button';
        } else {
          link.href = item.href;
        }

        const textSpan = document.createElement('span');
        textSpan.textContent = item.label;

        const tagSpan = document.createElement('span');
        tagSpan.className = 'search-result-tag';
        tagSpan.textContent = item.tag;

        link.append(textSpan, tagSpan);
        link.addEventListener('click', () => {
          searchDialog.close();
          if (item.action === 'recruiter') {
            document.getElementById('recruiter-mode-trigger')?.click();
          }
        });
        li.appendChild(link);
        searchResults.appendChild(li);
      });
    };

    renderSearchResults('');
    searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));

    searchDialog.addEventListener('close', () => {
      searchInput.value = '';
      renderSearchResults('');
    });
  }

  /* --- 13. RECRUITER MODE (LAZY DOM REUSE + PRINT BRIEF) --- */
  const recruiterDialog = document.getElementById('recruiter-mode-dialog');
  const recruiterBody = document.getElementById('recruiter-mode-body');
  const recruiterSummary = document.getElementById('recruiter-summary');
  const recruiterTrigger = document.getElementById('recruiter-mode-trigger');
  const recruiterPrintBtn = document.getElementById('recruiter-print-btn');
  const recruiterContactBtn = document.getElementById('recruiter-contact-btn');
  let recruiterPopulated = false;

  const makeEl = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  const makeRecruiterCard = (title, iconClass) => {
    const card = makeEl('section', 'recruiter-card');
    const heading = makeEl('h3', 'recruiter-card-title');
    const icon = makeEl('i', iconClass);
    icon.setAttribute('aria-hidden', 'true');
    heading.append(icon, document.createTextNode(title));
    card.appendChild(heading);
    return card;
  };

  const populateRecruiterView = () => {
    if (recruiterPopulated || !recruiterBody) return;
    recruiterPopulated = true;

    const aboutIntro = document.querySelector('.about-ref-desc')?.textContent?.trim();
    if (recruiterSummary && aboutIntro) {
      recruiterSummary.textContent = aboutIntro;
    }

    const leftCol = makeEl('div', 'recruiter-col');
    const rightCol = makeEl('div', 'recruiter-col');

    // Experience Card (reusing rendered timeline card)
    const expCard = makeRecruiterCard('Experience', 'fa-solid fa-briefcase');
    document.querySelectorAll('#experience .experience-card').forEach((src) => {
      const item = makeEl('div', 'recruiter-item');
      const head = makeEl('div', 'recruiter-item-head');
      head.append(
        makeEl('span', 'recruiter-item-title', src.querySelector('h3')?.textContent?.trim() || ''),
        makeEl('span', 'recruiter-item-meta', src.querySelector('.exp-period')?.textContent?.trim() || '')
      );
      const company = src.querySelector('.exp-company')?.textContent?.trim();
      const desc = src.querySelector('.exp-desc')?.textContent?.trim();
      item.append(head);
      if (company) item.append(makeEl('div', 'recruiter-item-sub', company));
      if (desc) item.append(makeEl('p', 'recruiter-item-desc', desc));

      const pts = Array.from(src.querySelectorAll('.exp-contributions-list li')).map((li) => li.textContent.trim()).filter(Boolean);
      if (pts.length > 0) {
        const ul = makeEl('ul', 'recruiter-bullets');
        pts.slice(0, 3).forEach((pt) => ul.appendChild(makeEl('li', '', pt)));
        item.append(ul);
      }
      expCard.appendChild(item);
    });
    leftCol.appendChild(expCard);

    // Projects Card (reusing verified PROJECT_DATA object)
    const projCard = makeRecruiterCard('Featured Projects', 'fa-solid fa-code');
    Object.values(PROJECT_DATA).forEach((proj) => {
      const item = makeEl('div', 'recruiter-item');
      const head = makeEl('div', 'recruiter-item-head');
      head.append(
        makeEl('span', 'recruiter-item-title', proj.title),
        makeEl('span', 'recruiter-item-meta', proj.tags.join(' · '))
      );
      item.append(head, makeEl('p', 'recruiter-item-desc', proj.summary));

      const links = makeEl('div', 'recruiter-project-links');
      const demoA = makeEl('a', 'recruiter-inline-link', 'Live Demo');
      demoA.href = proj.demoUrl;
      demoA.target = '_blank';
      demoA.rel = 'noopener noreferrer';
      const ghA = makeEl('a', 'recruiter-inline-link', 'GitHub');
      ghA.href = proj.githubUrl;
      ghA.target = '_blank';
      ghA.rel = 'noopener noreferrer';
      links.append(demoA, ghA);
      item.append(links);
      projCard.appendChild(item);
    });
    leftCol.appendChild(projCard);

    // Technical Stack Card (reusing .skill-node dataset)
    const skillsCard = makeRecruiterCard('Technical Stack', 'fa-solid fa-microchip');
    const chips = makeEl('div', 'recruiter-chips');
    document.querySelectorAll('#skills .skill-node').forEach((node) => {
      const skillName = node.dataset.skillName?.trim();
      if (skillName) chips.appendChild(makeEl('span', 'recruiter-chip', skillName));
    });
    skillsCard.appendChild(chips);
    rightCol.appendChild(skillsCard);

    // Education Card (reusing .edu-card nodes)
    const eduCard = makeRecruiterCard('Education', 'fa-solid fa-graduation-cap');
    document.querySelectorAll('#education .edu-card').forEach((src) => {
      const item = makeEl('div', 'recruiter-item');
      const head = makeEl('div', 'recruiter-item-head');
      const period = src.querySelector('.edu-period')?.textContent?.trim() || '';
      const badge = src.querySelector('.edu-badge')?.textContent?.trim() || '';
      head.append(
        makeEl('span', 'recruiter-item-title', src.querySelector('.edu-degree')?.textContent?.trim() || ''),
        makeEl('span', 'recruiter-item-meta', badge ? `${period} · ${badge}` : period)
      );
      item.append(head, makeEl('div', 'recruiter-item-sub', src.querySelector('.edu-institution')?.textContent?.trim() || ''));
      eduCard.appendChild(item);
    });
    rightCol.appendChild(eduCard);

    // Certifications Card (reads DOM cert-cards if present or verified organization credentials)
    const certCard = makeRecruiterCard('Certifications', 'fa-solid fa-award');
    const domCertCards = document.querySelectorAll('#certifications .cert-card');
    if (domCertCards.length > 0) {
      domCertCards.forEach((src) => {
        const item = makeEl('div', 'recruiter-item');
        const head = makeEl('div', 'recruiter-item-head');
        head.append(
          makeEl('span', 'recruiter-item-title', src.querySelector('.cert-title')?.textContent?.trim() || ''),
          makeEl('span', 'recruiter-item-meta', src.querySelector('.cert-issuer')?.textContent?.trim() || '')
        );
        item.append(head);
        certCard.appendChild(item);
      });
    } else {
      Object.values(CERT_ORGANIZATIONS).forEach((org) => {
        org.certs.forEach((cert) => {
          const item = makeEl('div', 'recruiter-item');
          const head = makeEl('div', 'recruiter-item-head');
          head.append(
            makeEl('span', 'recruiter-item-title', cert.shortTitle),
            makeEl('span', 'recruiter-item-meta', org.name)
          );
          item.append(head);
          certCard.appendChild(item);
        });
      });
    }
    rightCol.appendChild(certCard);

    // Direct Contact Card (reusing contact details)
    const contactCard = makeRecruiterCard('Contact', 'fa-solid fa-address-card');
    const cList = makeEl('div', 'recruiter-contact-list');
    const emailHref = document.getElementById('contact-email-text')?.textContent?.trim() || 'vishwaspoojary140@gmail.com';
    [
      ['fa-solid fa-envelope', emailHref],
      ['fa-solid fa-location-dot', 'Kundapura, Karnataka, India'],
      ['fa-brands fa-github', 'github.com/VishwasPoojary'],
      ['fa-brands fa-linkedin-in', 'linkedin.com/in/vishwas-poojary-819846378'],
    ].forEach(([ico, val]) => {
      const row = makeEl('div', 'recruiter-contact-row');
      const iEl = makeEl('i', ico);
      iEl.setAttribute('aria-hidden', 'true');
      row.append(iEl, document.createTextNode(val));
      cList.appendChild(row);
    });
    contactCard.appendChild(cList);
    rightCol.appendChild(contactCard);

    recruiterBody.append(leftCol, rightCol);
  };

  if (recruiterDialog) {
    if (recruiterTrigger) {
      recruiterTrigger.addEventListener('click', populateRecruiterView);
    }
    recruiterDialog.addEventListener('toggle', populateRecruiterView);

    if (recruiterPrintBtn) {
      recruiterPrintBtn.addEventListener('click', () => {
        populateRecruiterView();
        document.body.classList.add('is-printing-recruiter');
        window.print();
      });
      window.addEventListener('afterprint', () => {
        document.body.classList.remove('is-printing-recruiter');
      });
    }

    if (recruiterContactBtn) {
      recruiterContactBtn.addEventListener('click', () => {
        if (recruiterDialog.open) recruiterDialog.close();
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          document.getElementById('firstName')?.focus({ preventScroll: true });
        }
      });
    }
  }

  // Fallback backdrop outside-click close for all modal dialogs (alongside closedby="any")
  document.querySelectorAll('dialog.modal-dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg && dlg.open) {
        dlg.close();
      }
    });
  });
});

/**
 * EFFECTS.JS - Visual Lighting, Particle Canvas, 3D Card Tilt & Magnetic Physics
 * Vishwas J Portfolio
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isAmbientEnabled = () => document.documentElement.getAttribute('data-ambient') !== 'off';
  const isAnimationsEnabled = () => !prefersReducedMotion && document.documentElement.getAttribute('data-animations') !== 'off';
  const isParticlesEnabled = () => isAnimationsEnabled() && document.documentElement.getAttribute('data-particles') !== 'off';

  /* ==========================================================================
     1. PAGE LOAD STAGGER ENTRANCE
     ========================================================================== */
  function initPageEntrance() {
    if (!isAnimationsEnabled()) return;
    const markLoaded = () => document.body.classList.add('page-loaded');
    if (document.readyState === 'complete') {
      markLoaded();
    } else {
      window.addEventListener('load', markLoaded);
      setTimeout(markLoaded, 1000);
    }
  }

  /* ==========================================================================
     2. CURSOR-FOLLOWING AMBIENT ILLUMINATION
     ========================================================================== */
  function initCursorSpotlight() {
    if (prefersReducedMotion || isTouchDevice) return;
    const spotlight = document.getElementById('cursor-spotlight');
    if (!spotlight) return;

    let rafId = null;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;

    const flushPosition = () => {
      rafId = null;
      if (!isAmbientEnabled() || !isAnimationsEnabled()) {
        spotlight.classList.remove('is-active');
        return;
      }
      spotlight.style.setProperty('--cursor-x', `${targetX.toFixed(0)}px`);
      spotlight.style.setProperty('--cursor-y', `${targetY.toFixed(0)}px`);
      spotlight.classList.add('is-active');
    };

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || !isAmbientEnabled() || !isAnimationsEnabled()) return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(flushPosition);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      spotlight.classList.remove('is-active');
    });
  }

  /* ==========================================================================
     3. INTERACTIVE BACKGROUND PARTICLE CANVAS
     ========================================================================== */
  function initParticleNetworkCanvas() {
    if (prefersReducedMotion) return;

    const canvas = document.getElementById('bg-network-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = null;
    let isTabVisible = true;
    let palette = {
      primary: '147, 51, 234',
      secondary: '56, 189, 248',
      lineAlpha: 0.14,
    };

    function refreshPalette() {
      const styles = getComputedStyle(document.documentElement);
      const p1 = styles.getPropertyValue('--particle-1-rgb').trim();
      const p2 = styles.getPropertyValue('--particle-2-rgb').trim();
      const la = parseFloat(styles.getPropertyValue('--particle-line-alpha'));
      if (p1) palette.primary = p1;
      if (p2) palette.secondary = p2;
      if (!Number.isNaN(la)) palette.lineAlpha = la;
    }

    refreshPalette();

    const particles = [];
    const maxParticles = window.innerWidth < 768 ? 22 : (window.innerWidth < 1200 ? 38 : 52);
    const maxDistance = 125;
    const mouseRadius = 140;

    const mouse = {
      x: null,
      y: null,
      isActive: false,
    };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * width;
        this.y = init ? Math.random() * height : (Math.random() > 0.5 ? -10 : height + 10);
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 1.7 + 1.05;
        this.alpha = Math.random() * 0.42 + 0.18;
        this.isCyan = Math.random() > 0.55;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -20) this.x = width + 20;
        if (this.x > width + 20) this.x = -20;
        if (this.y < -20) this.y = height + 20;
        if (this.y > height + 20) this.y = -20;

        if (mouse.isActive && mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseRadius && dist > 0) {
            const force = (mouseRadius - dist) / mouseRadius;
            const angle = Math.atan2(dy, dx);
            this.x += Math.cos(angle) * force * 2.1;
            this.y += Math.sin(angle) * force * 2.1;
          }
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        if (this.isCyan) {
          ctx.fillStyle = `rgba(${palette.secondary}, ${this.alpha})`;
          ctx.shadowColor = `rgba(${palette.secondary}, 0.52)`;
        } else {
          ctx.fillStyle = `rgba(${palette.primary}, ${this.alpha})`;
          ctx.shadowColor = `rgba(${palette.primary}, 0.52)`;
        }
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
      }
    }

    resize();
    for (let i = 0; i < maxParticles; i += 1) {
      particles.push(new Particle());
    }

    function drawConnections() {
      const baseLineAlpha = palette.lineAlpha;
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * baseLineAlpha;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p1.isCyan
              ? `rgba(${palette.secondary}, ${alpha})`
              : `rgba(${palette.primary}, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }
    }

    function stopParticles() {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      ctx.clearRect(0, 0, width, height);
    }

    function render() {
      if (!isTabVisible || !isParticlesEnabled()) {
        stopParticles();
        return;
      }
      ctx.clearRect(0, 0, width, height);
      drawConnections();
      for (let i = 0; i < particles.length; i += 1) {
        particles[i].update();
        particles[i].draw();
      }
      animationFrameId = requestAnimationFrame(render);
    }

    window.addEventListener('portfolio:themechange', () => {
      refreshPalette();
      if (isTabVisible && isParticlesEnabled()) {
        if (!animationFrameId) render();
      } else {
        stopParticles();
      }
    });

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 150);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isActive = true;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      mouse.isActive = false;
      mouse.x = null;
      mouse.y = null;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        isTabVisible = false;
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      } else {
        isTabVisible = true;
        render();
      }
    });

    render();
  }

  /* ==========================================================================
     4. 3D CARD TILT & SPECULAR GLARE
     ========================================================================== */
  function init3DCardTilt() {
    if (prefersReducedMotion || isTouchDevice) return;

    const cards = document.querySelectorAll(
      '.experience-card, .cert-card, .edu-card, .contact-item-card'
    );

    cards.forEach((card) => {
      card.classList.add('tilt-card');

      if (!card.querySelector('.specular-glare')) {
        const glare = document.createElement('div');
        glare.className = 'specular-glare';
        glare.setAttribute('aria-hidden', 'true');
        card.appendChild(glare);
      }

      let tiltRaf = null;

      const handleMouseMove = (e) => {
        if (!isAnimationsEnabled()) {
          card.style.transform = '';
          return;
        }
        if (tiltRaf) cancelAnimationFrame(tiltRaf);
        tiltRaf = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          const rotateY = ((x / rect.width) - 0.5) * 6.5;
          const rotateX = ((y / rect.height) - 0.5) * -6.5;

          card.style.setProperty('--glare-x', `${x}px`);
          card.style.setProperty('--glare-y', `${y}px`);
          card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`;
        });
      };

      const handleMouseLeave = () => {
        if (tiltRaf) cancelAnimationFrame(tiltRaf);
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      };

      card.addEventListener('mousemove', handleMouseMove, { passive: true });
      card.addEventListener('mouseleave', handleMouseLeave);
    });
  }

  /* ==========================================================================
     5. MAGNETIC BUTTON PHYSICS
     ========================================================================== */
  function initMagneticElements() {
    if (prefersReducedMotion || isTouchDevice) return;

    const magneticElements = document.querySelectorAll(
      '.hero-cta-btn, .hero-social-btn, .carousel-ctrl-btn, .back-to-top, .footer-social-link'
    );

    magneticElements.forEach((el) => {
      el.classList.add('magnetic-btn');

      const handleMouseMove = (e) => {
        if (!isAnimationsEnabled()) {
          el.style.transform = '';
          return;
        }
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) * 0.24;
        const deltaY = (e.clientY - centerY) * 0.24;

        el.style.transform = `translate3d(${deltaX.toFixed(1)}px, ${deltaY.toFixed(1)}px, 0)`;
      };

      const handleMouseLeave = () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      };

      el.addEventListener('mousemove', handleMouseMove, { passive: true });
      el.addEventListener('mouseleave', handleMouseLeave);
    });
  }

  /* ==========================================================================
     6. CYBER EASTER EGG HUD
     ========================================================================== */
  function initCyberEasterEgg() {
    let hud = document.getElementById('cyber-hud');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'cyber-hud';
      hud.className = 'cyber-hud-badge';
      hud.setAttribute('aria-hidden', 'true');
      hud.innerHTML = `
        <span class="cyber-hud-dot"></span>
        <span id="cyber-hud-text">SYS_STATUS: OPTIMAL // DEV: VISHWAS J</span>
      `;
      document.body.appendChild(hud);
    }

    let hideTimer = null;
    const triggerHud = (message) => {
      if (message) {
        const textEl = document.getElementById('cyber-hud-text');
        if (textEl) textEl.textContent = message;
      }
      hud.classList.add('hud-active');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        hud.classList.remove('hud-active');
      }, 3500);
    };

    const logo = document.querySelector('.site-logo');
    if (logo) {
      logo.addEventListener('dblclick', (e) => {
        e.preventDefault();
        triggerHud('ENCRYPTION: ACTIVE // CYBER PROTOCOLS VERIFIED');
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === '`' || e.key === '~') {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
        triggerHud('TERMINAL LINK INITIALIZED // VISHWAS J ONLINE');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPageEntrance();
    initCursorSpotlight();
    initParticleNetworkCanvas();
    init3DCardTilt();
    initMagneticElements();
    initCyberEasterEgg();

    window.addEventListener('portfolio:themechange', () => {
      if (!isAmbientEnabled() || !isAnimationsEnabled()) {
        document.getElementById('cursor-spotlight')?.classList.remove('is-active');
      }
      if (!isAnimationsEnabled()) {
        document.querySelectorAll('.tilt-card, .magnetic-btn').forEach((el) => {
          el.style.transform = '';
        });
      }
    });
  });
})();

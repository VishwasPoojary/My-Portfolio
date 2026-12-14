/**
 * THEME.JS - Theme Studio Controller, Persistence & Circular View Transitions
 * Vishwas J Portfolio
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'vishwas_portfolio_prefs_v1';

  const THEME_LABELS = {
    'midnight-purple': 'Midnight Purple',
    'pure-light': 'Pure Light',
    'ocean-blue': 'Ocean Blue',
    'cyber-emerald': 'Cyber Emerald',
    'obsidian-gold': 'Obsidian Gold',
    'crimson-red': 'Crimson Red',
    'arctic-blue': 'Arctic Blue',
    'amoled-black': 'AMOLED Black',
    system: 'System Default',
  };

  const ACCENT_LABELS = {
    theme: 'Theme Default',
    violet: 'Violet Purple',
    cyan: 'Ocean Cyan',
    emerald: 'Cyber Emerald',
    gold: 'Obsidian Gold',
    crimson: 'Crimson Red',
    indigo: 'Cobalt Indigo',
  };

  const DEFAULT_PREFS = Object.freeze({
    theme: 'midnight-purple',
    accent: 'theme',
    particles: true,
    ambient: true,
    grid: true,
    animations: true,
  });

  const colorSchemeMedia = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PREFS };
      const parsed = JSON.parse(raw);
      return {
        theme: THEME_LABELS[parsed.theme] ? parsed.theme : DEFAULT_PREFS.theme,
        accent: ACCENT_LABELS[parsed.accent] ? parsed.accent : DEFAULT_PREFS.accent,
        particles: parsed.particles !== false,
        ambient: parsed.ambient !== false,
        grid: parsed.grid !== false,
        animations: parsed.animations !== false,
      };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  function savePrefs(prefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota or private-mode restriction errors
    }
  }

  let prefs = loadPrefs();

  function applyAttributes(nextPrefs) {
    root.setAttribute('data-theme', nextPrefs.theme);
    root.setAttribute('data-accent', nextPrefs.accent);
    root.setAttribute('data-particles', nextPrefs.particles ? 'on' : 'off');
    root.setAttribute('data-ambient', nextPrefs.ambient ? 'on' : 'off');
    root.setAttribute('data-grid', nextPrefs.grid ? 'on' : 'off');
    root.setAttribute('data-animations', nextPrefs.animations ? 'on' : 'off');
  }

  function dispatchThemeEvent(nextPrefs) {
    window.dispatchEvent(new CustomEvent('portfolio:themechange', {
      detail: {
        ...nextPrefs,
        resolvedDark:
          nextPrefs.theme === 'system'
            ? colorSchemeMedia.matches
            : !['pure-light', 'arctic-blue'].includes(nextPrefs.theme),
      },
    }));
  }

  function ensureSubpageStudioMarkup() {
    if (document.getElementById('theme-studio-drawer')) return;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'theme-studio-trigger';
    trigger.className = 'theme-fab';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'theme-studio-drawer');
    trigger.setAttribute('aria-label', 'Open Theme Studio');
    trigger.innerHTML = '<i class="fa-solid fa-palette" aria-hidden="true"></i>';

    const tip = document.createElement('span');
    tip.className = 'theme-fab-tooltip';
    tip.setAttribute('aria-hidden', 'true');
    tip.textContent = 'Theme Studio';

    const drawer = document.createElement('dialog');
    drawer.id = 'theme-studio-drawer';
    drawer.className = 'theme-studio-drawer';
    drawer.setAttribute('closedby', 'any');
    drawer.setAttribute('aria-labelledby', 'theme-drawer-title');

    const themeCards = Object.entries(THEME_LABELS).map(([key, label]) => {
      const previewStyles = {
        'midnight-purple': '--tile-bg:#06070a;--tile-card:rgba(25,30,48,0.9);--tile-a1:#a855f7;--tile-a2:#38bdf8;--tile-ink:#ffffff;',
        'pure-light': '--tile-bg:#f8fafc;--tile-card:#ffffff;--tile-a1:#7c3aed;--tile-a2:#0284c7;--tile-ink:#0f172a;',
        'ocean-blue': '--tile-bg:#040b16;--tile-card:rgba(12,32,60,0.95);--tile-a1:#0ea5e9;--tile-a2:#2dd4bf;--tile-ink:#f8fafc;',
        'cyber-emerald': '--tile-bg:#030d09;--tile-card:rgba(12,38,28,0.95);--tile-a1:#10b981;--tile-a2:#22d3ee;--tile-ink:#f0fdf4;',
        'obsidian-gold': '--tile-bg:#090806;--tile-card:rgba(30,24,15,0.95);--tile-a1:#f59e0b;--tile-a2:#fbbf24;--tile-ink:#fffbeb;',
        'crimson-red': '--tile-bg:#0c0407;--tile-card:rgba(34,14,21,0.95);--tile-a1:#f43f5e;--tile-a2:#fb7185;--tile-ink:#fff1f2;',
        'arctic-blue': '--tile-bg:#edf5ff;--tile-card:#ffffff;--tile-a1:#0284c7;--tile-a2:#4f46e5;--tile-ink:#0c1b33;',
        'amoled-black': '--tile-bg:#000000;--tile-card:#0c0c10;--tile-a1:#8b5cf6;--tile-a2:#38bdf8;--tile-ink:#ffffff;',
        system: '--tile-card:rgba(124,58,237,0.22);--tile-a1:#a855f7;--tile-a2:#0ea5e9;--tile-ink:#94a3b8;',
      }[key];
      const extraClass = key === 'system' ? ' theme-tile-split' : '';
      return `
        <button type="button" class="theme-preset-tile" data-theme-choice="${key}" aria-pressed="false">
          <span class="theme-preview-box${extraClass}" style="${previewStyles}">
            <span class="theme-preview-bar"><span class="theme-preview-dot theme-preview-dot--a"></span><span class="theme-preview-dot theme-preview-dot--b"></span><span class="theme-preview-dot theme-preview-dot--c"></span></span>
            <span class="theme-preview-surface"></span>
          </span>
          <span class="theme-preset-name">${label}</span>
          <span class="theme-check-badge" aria-hidden="true"><i class="fa-solid fa-check"></i></span>
        </button>`;
    }).join('');

    const accentSwatches = [
      { id: 'theme', cls: ' accent-swatch-btn--theme', bg: 'conic-gradient(from 45deg,#a855f7,#0ea5e9,#10b981,#f59e0b,#f43f5e,#a855f7)' },
      { id: 'violet', cls: '', bg: 'linear-gradient(135deg,#a855f7,#7c3aed)' },
      { id: 'cyan', cls: '', bg: 'linear-gradient(135deg,#38bdf8,#0284c7)' },
      { id: 'emerald', cls: '', bg: 'linear-gradient(135deg,#34d399,#059669)' },
      { id: 'gold', cls: '', bg: 'linear-gradient(135deg,#fbbf24,#d97706)' },
      { id: 'crimson', cls: '', bg: 'linear-gradient(135deg,#fb7185,#be123c)' },
      { id: 'indigo', cls: '', bg: 'linear-gradient(135deg,#818cf8,#4338ca)' },
    ].map((s) => `<button type="button" class="accent-swatch-btn${s.cls}" data-accent-choice="${s.id}" aria-pressed="false" aria-label="${ACCENT_LABELS[s.id]} accent" style="--swatch-bg:${s.bg};"></button>`).join('');

    drawer.innerHTML = `
      <div class="theme-drawer-header">
        <div class="theme-drawer-title-group">
          <span class="theme-drawer-badge" aria-hidden="true"><i class="fa-solid fa-sliders"></i></span>
          <div>
            <h2 id="theme-drawer-title" class="theme-drawer-title">Theme Studio</h2>
            <p class="theme-drawer-subtitle">Color themes, accents &amp; visual effects</p>
          </div>
        </div>
        <button type="button" class="search-dialog-close" id="theme-drawer-close" aria-label="Close Theme Studio" autofocus>
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      <div class="theme-drawer-body">
        <section aria-labelledby="theme-presets-label">
          <div class="theme-section-heading">
            <span id="theme-presets-label" class="theme-section-label">Themes</span>
            <span class="theme-section-meta" id="theme-current-badge"></span>
          </div>
          <div class="theme-presets-grid" role="group" aria-labelledby="theme-presets-label">${themeCards}</div>
        </section>
        <section aria-labelledby="accent-swatches-label">
          <div class="theme-section-heading">
            <span id="accent-swatches-label" class="theme-section-label">Accent Color</span>
            <span class="theme-section-meta" id="accent-current-badge"></span>
          </div>
          <div class="accent-swatches-row" role="group" aria-labelledby="accent-swatches-label">${accentSwatches}</div>
        </section>
        <section aria-labelledby="studio-controls-label">
          <div class="theme-section-heading">
            <span id="studio-controls-label" class="theme-section-label">Environment &amp; Motion</span>
          </div>
          <div class="theme-controls-list">
            <div class="theme-control-row">
              <div class="theme-control-info">
                <span class="theme-control-icon" aria-hidden="true"><i class="fa-solid fa-lightbulb"></i></span>
                <div>
                  <span class="theme-control-title" id="ctrl-ambient-label">Ambient Lighting</span>
                  <span class="theme-control-desc">Background ambient glow mesh</span>
                </div>
              </div>
              <button type="button" class="theme-switch" role="switch" aria-checked="true" aria-labelledby="ctrl-ambient-label" data-pref-toggle="ambient"></button>
            </div>
            <div class="theme-control-row">
              <div class="theme-control-info">
                <span class="theme-control-icon" aria-hidden="true"><i class="fa-solid fa-border-all"></i></span>
                <div>
                  <span class="theme-control-title" id="ctrl-grid-label">Background Grid</span>
                  <span class="theme-control-desc">Architectural mesh overlay</span>
                </div>
              </div>
              <button type="button" class="theme-switch" role="switch" aria-checked="true" aria-labelledby="ctrl-grid-label" data-pref-toggle="grid"></button>
            </div>
            <div class="theme-control-row">
              <div class="theme-control-info">
                <span class="theme-control-icon" aria-hidden="true"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
                <div>
                  <span class="theme-control-title" id="ctrl-animations-label">Website Animations</span>
                  <span class="theme-control-desc">Reveals &amp; interactive motion</span>
                </div>
              </div>
              <button type="button" class="theme-switch" role="switch" aria-checked="true" aria-labelledby="ctrl-animations-label" data-pref-toggle="animations"></button>
            </div>
          </div>
        </section>
      </div>
      <div class="theme-drawer-footer">
        <div class="theme-active-summary">Saved locally in browser.<br>Active: <strong id="theme-footer-summary"></strong></div>
        <button type="button" class="btn btn-secondary btn-sm" id="theme-reset-btn">
          <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
          <span>Reset Default</span>
        </button>
      </div>
    `;

    document.body.append(trigger, tip, drawer);
  }

  function syncStudioUI() {
    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      const selected = btn.getAttribute('data-theme-choice') === prefs.theme;
      btn.setAttribute('aria-pressed', String(selected));
    });

    document.querySelectorAll('[data-accent-choice]').forEach((btn) => {
      const selected = btn.getAttribute('data-accent-choice') === prefs.accent;
      btn.setAttribute('aria-pressed', String(selected));
    });

    document.querySelectorAll('[data-pref-toggle]').forEach((btn) => {
      const key = btn.getAttribute('data-pref-toggle');
      if (key in prefs) {
        btn.setAttribute('aria-checked', String(Boolean(prefs[key])));
      }
    });

    const themeName = THEME_LABELS[prefs.theme] || 'Midnight Purple';
    const accentName = ACCENT_LABELS[prefs.accent] || 'Theme Default';

    const themeBadge = document.getElementById('theme-current-badge');
    const accentBadge = document.getElementById('accent-current-badge');
    const summaryEl = document.getElementById('theme-footer-summary');

    if (themeBadge) themeBadge.textContent = themeName;
    if (accentBadge) accentBadge.textContent = accentName;
    if (summaryEl) {
      summaryEl.textContent = prefs.accent === 'theme' ? themeName : `${themeName} · ${accentName}`;
    }
  }

  function getClickCoords(originEl, event) {
    if (event && typeof event.clientX === 'number' && event.clientX > 0 && event.clientY > 0) {
      return { x: event.clientX, y: event.clientY };
    }
    if (originEl) {
      const rect = originEl.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
    return { x: window.innerWidth - 40, y: 40 };
  }

  let activeTransition = null;
  let transitionSafetyTimer = null;

  function applyLatestState() {
    applyAttributes(prefs);
    savePrefs(prefs);
    syncStudioUI();
    dispatchThemeEvent(prefs);
  }

  function clearActiveTransition() {
    activeTransition = null;
    if (transitionSafetyTimer) {
      window.clearTimeout(transitionSafetyTimer);
      transitionSafetyTimer = null;
    }
  }

  function runWithCircularReveal(originEl, event, mutateFn) {
    const canAnimate = !reducedMotionMedia.matches && prefs.animations;

    if (!canAnimate || activeTransition) {
      mutateFn();
      return;
    }

    if (typeof document.startViewTransition === 'function') {
      const { x, y } = getClickCoords(originEl, event);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        mutateFn();
      });
      activeTransition = transition;
      transitionSafetyTimer = window.setTimeout(clearActiveTransition, 1500);

      transition.ready.then(() => {
        if (activeTransition !== transition) return;
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 400,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      }).catch(() => {});

      transition.finished.finally(() => {
        if (activeTransition === transition) clearActiveTransition();
      }).catch(() => {});
      return;
    }

    // Smooth CSS crossfade fallback on unsupported engines
    root.classList.add('theme-fallback-fade');
    mutateFn();
    window.setTimeout(() => {
      root.classList.remove('theme-fallback-fade');
    }, 340);
  }

  function commitPrefs(nextPrefs, { animate = false, originEl = null, event = null } = {}) {
    prefs = nextPrefs;
    savePrefs(prefs);

    if (animate) {
      runWithCircularReveal(originEl, event, applyLatestState);
    } else {
      applyLatestState();
    }
  }

  function initThemeStudio() {
    ensureSubpageStudioMarkup();
    applyAttributes(prefs);
    syncStudioUI();
    dispatchThemeEvent(prefs);

    const trigger = document.getElementById('theme-studio-trigger');
    const drawer = document.getElementById('theme-studio-drawer');
    const closeBtn = document.getElementById('theme-drawer-close');
    const resetBtn = document.getElementById('theme-reset-btn');

    if (!trigger || !drawer) return;

    const closeDrawer = () => {
      if (drawer.open) drawer.close();
    };

    trigger.addEventListener('click', () => {
      if (drawer.open) {
        closeDrawer();
      } else {
        syncStudioUI();
        drawer.showModal();
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    // Outside click backdrop close (fallback alongside HTML closedby="any")
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) {
        closeDrawer();
      }
    });

    drawer.addEventListener('close', () => {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus({ preventScroll: true });
    });

    drawer.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const chosen = btn.getAttribute('data-theme-choice');
        if (!THEME_LABELS[chosen] || prefs.theme === chosen) return;
        commitPrefs(
          { ...prefs, theme: chosen },
          { animate: true, originEl: btn, event: e }
        );
      });
    });

    drawer.querySelectorAll('[data-accent-choice]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const chosen = btn.getAttribute('data-accent-choice');
        if (!ACCENT_LABELS[chosen] || prefs.accent === chosen) return;
        commitPrefs(
          { ...prefs, accent: chosen },
          { animate: true, originEl: btn, event: e }
        );
      });
    });

    drawer.querySelectorAll('[data-pref-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pref-toggle');
        if (!(key in prefs)) return;
        commitPrefs({ ...prefs, [key]: !prefs[key] }, { animate: false });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', (e) => {
        const changed =
          prefs.theme !== DEFAULT_PREFS.theme ||
          prefs.accent !== DEFAULT_PREFS.accent;
        commitPrefs(
          { ...DEFAULT_PREFS },
          { animate: changed, originEl: resetBtn, event: e }
        );
      });
    }

    colorSchemeMedia.addEventListener('change', () => {
      if (prefs.theme === 'system') {
        syncStudioUI();
        dispatchThemeEvent(prefs);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeStudio);
  } else {
    initThemeStudio();
  }
})();

/**
 * GEDION-UI.JS - Interface Controller, Safe Markdown Renderer, Memory & Voice
 * Vishwas J Portfolio ("GEDION — Intelligence Beyond Code.")
 */

(function () {
  'use strict';

  const HISTORY_KEY = 'gedion_chat_history_v1';
  const PREFS_KEY = 'gedion_prefs_v1';
  const MAX_HISTORY_ITEMS = 24; // 12 user+bot turns kept locally on visitor device

  const WELCOME_MESSAGE =
    "Hello, I'm GEDION — Vishwas's personal digital assistant. I can help you explore his portfolio, solve problems and navigate this website. Enable Advanced AI mode to unlock local generative intelligence.";

  const STARTER_PROMPTS = [
    'Who is Vishwas?',
    'What is 125 multiplied by 48?',
    'Explain CyberOptimus.',
    'Change the theme to Ocean Blue.',
    'Download his resume.',
    'Explain Python classes and objects.',
  ];

  /* --------------------------------------------------------------------------
     1. Safe Markdown & Fenced Code Block DOM Renderer (Zero innerHTML)
     -------------------------------------------------------------------------- */
  function appendInlineSegments(parent, text) {
    const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[([^\]]+)\]\((https:\/\/[^)\s]+)\))/g;
    let lastIdx = 0;
    let match;

    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parent.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        const strong = document.createElement('strong');
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      } else if (token.startsWith('`') && token.endsWith('`')) {
        const code = document.createElement('code');
        code.textContent = token.slice(1, -1);
        parent.appendChild(code);
      } else if (match[2] && match[3]) {
        const a = document.createElement('a');
        a.href = match[3];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = match[2];
        parent.appendChild(a);
      }
      lastIdx = match.index + token.length;
    }

    if (lastIdx < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  function createCodeBlockElement(lang, codeText, onCopyFeedback) {
    const wrap = document.createElement('div');
    wrap.className = 'gedion-code-block';

    const head = document.createElement('div');
    head.className = 'gedion-code-head';

    const langLabel = document.createElement('span');
    langLabel.textContent = (lang || 'code').trim().toLowerCase();

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'gedion-code-copy-btn';

    const icon = document.createElement('i');
    icon.className = 'fa-regular fa-copy';
    icon.setAttribute('aria-hidden', 'true');
    const txt = document.createElement('span');
    txt.textContent = 'Copy';
    copyBtn.append(icon, txt);

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(codeText);
        txt.textContent = 'Copied';
        icon.className = 'fa-solid fa-check';
        window.setTimeout(() => {
          txt.textContent = 'Copy';
          icon.className = 'fa-regular fa-copy';
        }, 1600);
        if (onCopyFeedback) onCopyFeedback('Code snippet copied to clipboard.');
      } catch {
        txt.textContent = 'Failed';
        window.setTimeout(() => { txt.textContent = 'Copy'; }, 1400);
      }
    });

    head.append(langLabel, copyBtn);

    const pre = document.createElement('pre');
    pre.className = 'gedion-code-pre';
    const code = document.createElement('code');
    code.textContent = codeText;
    pre.appendChild(code);

    wrap.append(head, pre);
    return wrap;
  }

  function appendProseBlock(container, blockText) {
    const lines = blockText.split('\n');
    let listEl = null;
    let listTag = null;

    const flushList = () => {
      if (listEl) {
        container.appendChild(listEl);
        listEl = null;
        listTag = null;
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        continue;
      }

      const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
      if (headingMatch) {
        flushList();
        const h = document.createElement('h3');
        appendInlineSegments(h, headingMatch[1]);
        container.appendChild(h);
        continue;
      }

      const ulMatch = line.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        if (listTag !== 'ul') {
          flushList();
          listTag = 'ul';
          listEl = document.createElement('ul');
        }
        const li = document.createElement('li');
        appendInlineSegments(li, ulMatch[1]);
        listEl.appendChild(li);
        continue;
      }

      const olMatch = line.match(/^\d+[.)]\s+(.+)$/);
      if (olMatch) {
        if (listTag !== 'ol') {
          flushList();
          listTag = 'ol';
          listEl = document.createElement('ol');
        }
        const li = document.createElement('li');
        appendInlineSegments(li, olMatch[1]);
        listEl.appendChild(li);
        continue;
      }

      flushList();
      const p = document.createElement('p');
      appendInlineSegments(p, line);
      container.appendChild(p);
    }
    flushList();
  }

  function renderSafeMarkdown(container, markdownText, onCopyFeedback) {
    container.replaceChildren();
    const raw = String(markdownText || '');
    const fenceRe = /```([a-zA-Z0-9_+#.-]*)\r?\n([\s\S]*?)(?:```|$)/g;
    let lastIndex = 0;
    let match;

    while ((match = fenceRe.exec(raw)) !== null) {
      const proseBefore = raw.slice(lastIndex, match.index);
      if (proseBefore.trim()) appendProseBlock(container, proseBefore);
      const codeBody = match[2].replace(/\r?\n$/, '');
      container.appendChild(createCodeBlockElement(match[1], codeBody, onCopyFeedback));
      lastIndex = match.index + match[0].length;
    }

    const remaining = raw.slice(lastIndex);
    if (remaining.trim()) {
      appendProseBlock(container, remaining);
    }
  }

  function stripMarkdownForSpeech(text) {
    return String(text || '')
      .replace(/```[\s\S]*?```/g, ' Code snippet omitted from speech. ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^#{1,4}\s+/gm, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* --------------------------------------------------------------------------
     2. Main GEDION UI Controller
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const engines = window.GedionEngines;
    const llm = window.GedionLLM;
    if (!engines || !llm) return;

    const trigger = document.getElementById('gedion-trigger');
    const panel = document.getElementById('gedion-panel');
    const closeBtn = document.getElementById('gedion-close-btn');
    const clearBtn = document.getElementById('gedion-clear-btn');
    const settingsBtn = document.getElementById('gedion-settings-btn');
    const modeBadge = document.getElementById('gedion-mode-badge');
    const statusDot = document.getElementById('gedion-status-dot');
    const instantModeBtn = document.getElementById('gedion-mode-instant-btn');
    const advancedModeBtn = document.getElementById('gedion-mode-advanced-btn');

    const consentView = document.getElementById('gedion-consent-view');
    const compatSummary = document.getElementById('gedion-compat-summary');
    const consentModelInfo = document.getElementById('gedion-consent-model-info');
    const confirmDownloadBtn = document.getElementById('gedion-confirm-download');
    const cancelConsentBtn = document.getElementById('gedion-cancel-consent');

    const progressWrap = document.getElementById('gedion-progress-wrap');
    const progressLabel = document.getElementById('gedion-progress-text');
    const progressPct = document.getElementById('gedion-progress-pct');
    const progressBar = document.getElementById('gedion-progress-bar');
    const cancelDownloadBtn = document.getElementById('gedion-cancel-download');

    const settingsView = document.getElementById('gedion-settings-view');
    const modelSelect = document.getElementById('gedion-model-select');
    const cacheStatusEl = document.getElementById('gedion-cache-status');
    const unloadModelBtn = document.getElementById('gedion-unload-model');
    const clearCacheBtn = document.getElementById('gedion-clear-cache');
    const voiceCompatStatus = document.getElementById('gedion-voice-compat-status');
    const voiceCloudConsentChk = document.getElementById('gedion-voice-cloud-consent');
    const voiceAutoChk = document.getElementById('gedion-voice-auto');
    const deleteHistoryBtn = document.getElementById('gedion-delete-history');
    const settingsBackBtn = document.getElementById('gedion-settings-back');

    const messagesEl = document.getElementById('gedion-messages');
    const liveEl = document.getElementById('gedion-live');
    const genBar = document.getElementById('gedion-gen-bar');
    const genStatus = document.getElementById('gedion-gen-status');
    const stopGenBtn = document.getElementById('gedion-stop-gen');

    const form = document.getElementById('gedion-form');
    const micBtn = document.getElementById('gedion-mic-btn');
    const voiceStopBtn = document.getElementById('gedion-voice-stop');
    const input = document.getElementById('gedion-input');
    const sendBtn = document.getElementById('gedion-send-btn');

    if (!trigger || !panel || !messagesEl || !form || !input || !sendBtn) return;

    function loadPrefs() {
      try {
        const raw = localStorage.getItem(PREFS_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return {
          selectedModelId: llm.MODEL_CATALOG[parsed.selectedModelId] ? parsed.selectedModelId : llm.DEFAULT_MODEL_ID,
          allowCloudVoiceFallback: parsed.allowCloudVoiceFallback === true,
          autoSpeak: parsed.autoSpeak === true,
        };
      } catch {
        return {
          selectedModelId: llm.DEFAULT_MODEL_ID,
          allowCloudVoiceFallback: false,
          autoSpeak: false,
        };
      }
    }

    function savePrefs() {
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(state.prefs));
      } catch {}
    }

    function loadStoredHistory() {
      try {
        const raw = localStorage.getItem(HISTORY_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && Array.isArray(parsed.turns)) {
          return {
            turns: parsed.turns.slice(-MAX_HISTORY_ITEMS),
            memory: parsed.memory || { lastTopic: null, lastEntity: null },
          };
        }
      } catch {}
      return { turns: [], memory: { lastTopic: null, lastEntity: null } };
    }

    function persistHistory() {
      try {
        localStorage.setItem(
          HISTORY_KEY,
          JSON.stringify({
            turns: state.turns.slice(-MAX_HISTORY_ITEMS),
            memory: state.memory,
          })
        );
      } catch {}
    }

    const stored = loadStoredHistory();
    const state = {
      isOpen: false,
      mode: 'instant', // 'instant' | 'advanced'
      isBusy: false,
      generationAborted: false,
      turns: stored.turns,
      memory: stored.memory,
      prefs: loadPrefs(),
      lastCompositionEndAt: null,
      subview: 'chat', // 'chat' | 'consent' | 'settings'
      pendingQueryAfterEnable: null,
      speech: {
        ctor: window.SpeechRecognition || window.webkitSpeechRecognition || null,
        hasLocalApi: false,
        localAvailability: 'unavailable',
        recognition: null,
        isListening: false,
      },
    };

    let typingTimer = null;
    let closeHideTimer = null;
    let openFocusTimer = null;

    const prefersReducedMotion = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.getAttribute('data-animations') === 'off';

    function scrollToLatest() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function autoSizeInput() {
      input.style.height = 'auto';
      input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
    }

    function announceStatus(text) {
      if (!liveEl) return;
      liveEl.textContent = '';
      window.requestAnimationFrame(() => {
        liveEl.textContent = text;
      });
    }

    function updateModeUI() {
      const isAdv = state.mode === 'advanced' && llm.isLoaded();
      if (modeBadge) {
        modeBadge.textContent = isAdv ? 'Advanced' : 'Instant';
        modeBadge.classList.toggle('is-advanced', isAdv);
      }
      if (statusDot) statusDot.classList.toggle('is-advanced', isAdv);
      if (instantModeBtn) {
        instantModeBtn.classList.toggle('is-active', !isAdv);
        instantModeBtn.setAttribute('aria-pressed', String(!isAdv));
      }
      if (advancedModeBtn) {
        advancedModeBtn.classList.toggle('is-active', isAdv);
        advancedModeBtn.setAttribute('aria-pressed', String(isAdv));
      }
      if (unloadModelBtn) unloadModelBtn.hidden = !llm.isLoaded();
    }

    function setSubview(viewName) {
      state.subview = viewName;
      if (consentView) consentView.hidden = viewName !== 'consent';
      if (settingsView) settingsView.hidden = viewName !== 'settings';
      messagesEl.hidden = viewName !== 'chat';
      form.hidden = viewName !== 'chat';
      if (settingsBtn) settingsBtn.setAttribute('aria-expanded', String(viewName === 'settings'));
      if (viewName === 'chat') scrollToLatest();
    }

    /* --------------------------------------------------------------------------
       3. Voice Input & Voice Output (Privacy-First On-Device Detection)
       -------------------------------------------------------------------------- */
    async function refreshSpeechCapabilities() {
      const Ctor = state.speech.ctor;
      if (!Ctor) {
        state.speech.hasLocalApi = false;
        state.speech.localAvailability = 'unsupported';
      } else {
        const supportsProcessLocally = 'processLocally' in Ctor.prototype;
        if (typeof Ctor.available === 'function') {
          try {
            const avail = await Ctor.available({ langs: ['en-US'] });
            state.speech.localAvailability = avail;
            state.speech.hasLocalApi = avail === 'available';
          } catch {
            state.speech.localAvailability = supportsProcessLocally ? 'unknown' : 'cloud-only';
            state.speech.hasLocalApi = false;
          }
        } else if (supportsProcessLocally) {
          state.speech.localAvailability = 'local-flag';
          state.speech.hasLocalApi = true;
        } else {
          state.speech.localAvailability = 'cloud-only';
          state.speech.hasLocalApi = false;
        }
      }

      updateMicUI();
    }

    function canUseVoiceInput() {
      if (!state.speech.ctor) return false;
      if (state.speech.hasLocalApi) return true;
      return state.prefs.allowCloudVoiceFallback;
    }

    function updateMicUI() {
      const synthSupported = 'speechSynthesis' in window;
      if (voiceCompatStatus) {
        if (!state.speech.ctor) {
          voiceCompatStatus.textContent =
            'Speech recognition is unavailable in this browser. Voice playback: ' +
            (synthSupported ? 'Available.' : 'Unavailable.');
        } else if (state.speech.hasLocalApi) {
          voiceCompatStatus.textContent = 'On-device speech recognition is supported cleanly in this browser.';
        } else {
          voiceCompatStatus.textContent =
            'On-device speech recognition is unavailable or unverified here. Disabled by default to keep audio off remote servers unless you opt in below.';
        }
      }

      if (!micBtn) return;
      const enabled = canUseVoiceInput();
      micBtn.classList.toggle('is-listening', state.speech.isListening);
      if (!state.speech.ctor) {
        micBtn.setAttribute('aria-disabled', 'true');
        micBtn.setAttribute('aria-label', 'Voice input unsupported in this browser');
      } else if (!enabled) {
        micBtn.setAttribute('aria-disabled', 'true');
        micBtn.setAttribute('aria-label', 'Voice input disabled until on-device speech is ready or fallback is enabled in Settings');
      } else {
        micBtn.removeAttribute('aria-disabled');
        micBtn.setAttribute('aria-label', state.speech.isListening ? 'Stop voice listening' : 'Start voice input');
      }
    }

    function stopVoicePlayback() {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (voiceStopBtn) voiceStopBtn.hidden = true;
    }

    function speakText(rawText) {
      if (!('speechSynthesis' in window)) {
        announceStatus('Speech synthesis is unavailable in this browser.');
        return;
      }
      const clean = stripMarkdownForSpeech(rawText);
      if (!clean) return;

      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      const voices = window.speechSynthesis.getVoices();
      const localEnglish = voices.find((v) => v.localService && /^en\b/i.test(v.lang)) || voices.find((v) => /^en\b/i.test(v.lang));
      if (localEnglish) utter.voice = localEnglish;
      utter.rate = 1.02;

      if (voiceStopBtn) voiceStopBtn.hidden = false;
      utter.onend = () => { if (voiceStopBtn) voiceStopBtn.hidden = true; };
      utter.onerror = () => { if (voiceStopBtn) voiceStopBtn.hidden = true; };

      window.speechSynthesis.speak(utter);
    }

    function toggleMicrophone() {
      if (!state.speech.ctor) {
        announceStatus('Voice recognition is not supported by this browser.');
        return;
      }

      if (!canUseVoiceInput()) {
        // Open settings so user clearly sees why mic is gated and can consent if desired
        openSettingsView();
        announceStatus('On-device speech recognition is unavailable. Review voice consent options in Settings.');
        return;
      }

      if (state.speech.isListening && state.speech.recognition) {
        state.speech.recognition.stop();
        return;
      }

      try {
        const recognition = new state.speech.ctor();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = true;
        if (state.speech.hasLocalApi && 'processLocally' in recognition) {
          recognition.processLocally = true;
        }

        state.speech.recognition = recognition;
        state.speech.isListening = true;
        updateMicUI();
        announceStatus('Listening for voice input.');

        recognition.onresult = (event) => {
          let transcript = '';
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          input.value = transcript.trim();
          autoSizeInput();
          if (event.results[event.results.length - 1]?.isFinal && input.value) {
            recognition.stop();
            form.requestSubmit();
          }
        };

        recognition.onerror = () => {
          state.speech.isListening = false;
          state.speech.recognition = null;
          updateMicUI();
          announceStatus('Voice input ended or permission denied.');
        };

        recognition.onend = () => {
          state.speech.isListening = false;
          state.speech.recognition = null;
          updateMicUI();
        };

        recognition.start();
      } catch {
        state.speech.isListening = false;
        state.speech.recognition = null;
        updateMicUI();
      }
    }

    /* --------------------------------------------------------------------------
       4. Message Rendering & Interactive Action Execution
       -------------------------------------------------------------------------- */
    function createActionElement(act) {
      const isLink = act.kind === 'download' || act.kind === 'external';
      const el = document.createElement(isLink ? 'a' : 'button');
      el.className = 'gedion-quick-action';

      const icon = document.createElement('i');
      icon.className = act.icon || 'fa-solid fa-arrow-right';
      icon.setAttribute('aria-hidden', 'true');

      const span = document.createElement('span');
      span.textContent = act.label;
      el.append(icon, span);

      if (isLink) {
        el.href = act.href;
        if (act.kind === 'download') {
          el.download = act.download || '';
        } else {
          el.target = '_blank';
          el.rel = 'noopener noreferrer';
        }
      } else {
        el.type = 'button';
        el.addEventListener('click', () => handleActionPillClick(act));
      }
      return el;
    }

    function handleActionPillClick(act) {
      const reduced = prefersReducedMotion();
      const isNarrow = window.innerWidth <= 600;

      if (act.kind === 'section') {
        const el = document.querySelector(act.target);
        if (isNarrow) setOpen(false, { restoreFocus: false });
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      } else if (act.kind === 'contact') {
        if (isNarrow) setOpen(false, { restoreFocus: false });
        const el = document.getElementById('contact');
        const firstName = document.getElementById('firstName');
        if (el) {
          el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
          window.setTimeout(() => firstName?.focus({ preventScroll: true }), reduced ? 20 : 280);
        }
      } else if (act.kind === 'recruiter') {
        setOpen(false, { restoreFocus: false });
        document.getElementById('recruiter-mode-trigger')?.click();
      } else if (act.kind === 'projectDetail') {
        setOpen(false, { restoreFocus: false });
        document.querySelector(`.project-details-btn[data-project-id="${act.projectId}"]`)?.click();
      } else if (act.kind === 'highlightSkill') {
        if (isNarrow) setOpen(false, { restoreFocus: false });
        window.SkillUniverseAPI?.highlightSkill(act.skillId, { scroll: true, openUniverse: true });
      } else if (act.kind === 'filterSkillCategory') {
        if (isNarrow) setOpen(false, { restoreFocus: false });
        window.SkillUniverseAPI?.filterByCategory(act.categoryId, { scroll: true });
      } else if (act.kind === 'openSkillUniverse') {
        if (isNarrow) setOpen(false, { restoreFocus: false });
        window.SkillUniverseAPI?.openSection({ view: act.view || 'universe', scroll: true });
      } else if (act.kind === 'enableAdvanced') {
        openConsentView();
      }
    }

    function appendUserBubble(text) {
      const row = document.createElement('div');
      row.className = 'gedion-msg gedion-msg--user';
      const bubble = document.createElement('div');
      bubble.className = 'gedion-bubble gedion-bubble--user';
      bubble.textContent = text;
      row.appendChild(bubble);
      messagesEl.appendChild(row);
      scrollToLatest();
    }

    function buildBotTextFromParts(reply) {
      const parts = [];
      if (Array.isArray(reply.paragraphs)) parts.push(...reply.paragraphs);
      if (Array.isArray(reply.bullets) && reply.bullets.length > 0) {
        parts.push(reply.bullets.map((b) => `- ${b}`).join('\n'));
      }
      return parts.join('\n\n');
    }

    function updateRegenerateVisibility() {
      const tools = messagesEl.querySelectorAll('.gedion-msg-tool-btn[data-regen]');
      tools.forEach((btn, idx) => {
        btn.hidden = idx !== tools.length - 1;
      });
    }

    function appendBotBubble(turnData, options = {}) {
      const row = document.createElement('div');
      row.className = 'gedion-msg gedion-msg--bot';

      const avatar = document.createElement('div');
      avatar.className = 'gedion-msg-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = 'G';

      const stack = document.createElement('div');
      stack.className = 'gedion-msg-stack';

      const bubble = document.createElement('div');
      bubble.className = 'gedion-bubble gedion-bubble--bot';

      if (turnData.engineLabel) {
        const tag = document.createElement('div');
        tag.className = 'gedion-engine-tag';
        tag.textContent = turnData.engineLabel;
        bubble.appendChild(tag);
      }

      const mdBody = document.createElement('div');
      mdBody.className = 'gedion-md-body';
      if (options.isTyping) {
        const dots = document.createElement('div');
        dots.className = 'gedion-typing-dots';
        dots.setAttribute('aria-label', 'GEDION is thinking');
        for (let i = 0; i < 3; i++) {
          const dot = document.createElement('span');
          dot.className = 'gedion-typing-dot';
          dots.appendChild(dot);
        }
        mdBody.appendChild(dots);
      } else {
        renderSafeMarkdown(mdBody, turnData.content || '', announceStatus);
      }
      bubble.appendChild(mdBody);

      const actionsSlot = document.createElement('div');
      actionsSlot.className = 'gedion-actions-row';
      if (Array.isArray(turnData.actions) && turnData.actions.length > 0) {
        turnData.actions.forEach((act) => actionsSlot.appendChild(createActionElement(act)));
        bubble.appendChild(actionsSlot);
      }

      // Utility controls: Copy, Speak, Regenerate
      if (!options.isTyping && !options.isWelcome) {
        const tools = document.createElement('div');
        tools.className = 'gedion-msg-tools';

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'gedion-msg-tool-btn';
        const cIcon = document.createElement('i');
        cIcon.className = 'fa-regular fa-copy';
        cIcon.setAttribute('aria-hidden', 'true');
        const cLbl = document.createElement('span');
        cLbl.textContent = 'Copy';
        copyBtn.append(cIcon, cLbl);
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(mdBody.innerText || turnData.content || '');
            cLbl.textContent = 'Copied';
            window.setTimeout(() => { cLbl.textContent = 'Copy'; }, 1500);
          } catch {}
        });
        tools.appendChild(copyBtn);

        if ('speechSynthesis' in window) {
          const speakBtn = document.createElement('button');
          speakBtn.type = 'button';
          speakBtn.className = 'gedion-msg-tool-btn';
          const sIcon = document.createElement('i');
          sIcon.className = 'fa-solid fa-volume-high';
          sIcon.setAttribute('aria-hidden', 'true');
          const sLbl = document.createElement('span');
          sLbl.textContent = 'Listen';
          speakBtn.append(sIcon, sLbl);
          speakBtn.addEventListener('click', () => speakText(mdBody.innerText || turnData.content || ''));
          tools.appendChild(speakBtn);
        }

        if (turnData.promptForRegen) {
          const regenBtn = document.createElement('button');
          regenBtn.type = 'button';
          regenBtn.className = 'gedion-msg-tool-btn';
          regenBtn.dataset.regen = 'true';
          const rIcon = document.createElement('i');
          rIcon.className = 'fa-solid fa-arrows-rotate';
          rIcon.setAttribute('aria-hidden', 'true');
          const rLbl = document.createElement('span');
          rLbl.textContent = 'Regenerate';
          regenBtn.append(rIcon, rLbl);
          regenBtn.addEventListener('click', () => regenerateLastResponse(turnData.promptForRegen));
          tools.appendChild(regenBtn);
        }

        bubble.appendChild(tools);
      }

      stack.appendChild(bubble);

      const chipList = options.starterPrompts || turnData.followUps || [];
      if (chipList.length > 0) {
        const chipsWrap = document.createElement('div');
        chipsWrap.className = 'gedion-suggestions-row';
        chipsWrap.setAttribute('role', 'group');
        chipsWrap.setAttribute('aria-label', options.starterPrompts ? 'Suggested prompts' : 'Follow-up suggestions');

        chipList.forEach((pText) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'gedion-suggestion-chip';
          chip.textContent = pText;
          chip.addEventListener('click', () => submitQuestion(pText));
          chipsWrap.appendChild(chip);
        });
        stack.appendChild(chipsWrap);
      }

      row.append(avatar, stack);
      messagesEl.appendChild(row);
      updateRegenerateVisibility();
      scrollToLatest();

      return { row, mdBody, bubble };
    }

    function renderConversationFeed() {
      messagesEl.replaceChildren();
      appendBotBubble(
        {
          engineLabel: 'GEDION Instant',
          content: WELCOME_MESSAGE,
          actions: [engines.ACTION_PILLS.enableAdvanced, engines.ACTION_PILLS.recruiter, engines.ACTION_PILLS.resume],
        },
        {
          isWelcome: true,
          starterPrompts: state.turns.length === 0 ? STARTER_PROMPTS : [],
        }
      );

      state.turns.forEach((t, idx) => {
        if (t.role === 'user') {
          appendUserBubble(t.content);
        } else {
          const isLast = idx === state.turns.length - 1;
          appendBotBubble(t, { followUps: isLast ? t.followUps : [] });
        }
      });
    }

    /* --------------------------------------------------------------------------
       5. Consent, Model Initialization, Cancellation & Cache Controls
       -------------------------------------------------------------------------- */
    function renderConsentModelSummary() {
      if (!consentModelInfo) return;
      const m = llm.MODEL_CATALOG[state.prefs.selectedModelId] || llm.MODEL_CATALOG[llm.DEFAULT_MODEL_ID];
      consentModelInfo.replaceChildren();

      const strong = document.createElement('strong');
      strong.textContent = m.name;
      const details = document.createElement('div');
      details.textContent = `Model ID: ${m.id} · Estimated download: ~${m.downloadMB} MB · Est. GPU memory: ~${Math.round(m.vramMB)} MB · License: ${m.license}.`;
      const summary = document.createElement('div');
      summary.textContent = m.summary;
      consentModelInfo.append(strong, details, summary);
    }

    async function openConsentView(pendingQuery = null) {
      state.pendingQueryAfterEnable = pendingQuery;
      setSubview('consent');
      renderConsentModelSummary();

      if (compatSummary) {
        compatSummary.classList.remove('is-unsupported');
        compatSummary.textContent = 'Checking WebGPU adapter, memory, and Worker support...';
      }
      if (confirmDownloadBtn) confirmDownloadBtn.disabled = true;

      const compat = await llm.detectCompatibility();
      const cached = await llm.isModelLikelyCached(state.prefs.selectedModelId);

      if (compatSummary) {
        compatSummary.replaceChildren();
        if (!compat.supported) {
          compatSummary.classList.add('is-unsupported');
          const lead = document.createElement('strong');
          lead.textContent = 'Unsupported on this browser/device — Staying in GEDION Instant';
          const reasonP = document.createElement('div');
          reasonP.textContent = compat.reasons.join(' ');
          const reqP = document.createElement('div');
          reqP.textContent = 'Requirements: A WebGPU-capable browser (such as desktop Chrome 113+, Edge 113+, or Safari 26+) with an active GPU adapter.';
          compatSummary.append(lead, reasonP, reqP);
        } else {
          const ok = document.createElement('strong');
          ok.textContent = 'Device Ready for Local WebGPU AI';
          const info = document.createElement('div');
          const memTxt = compat.deviceMemoryGB ? ` · RAM: ~${compat.deviceMemoryGB} GB` : '';
          info.textContent = `Adapter: ${compat.adapterSummary} · shader-f16: ${compat.shaderF16 ? 'Yes' : 'No'}${memTxt}`;
          const cacheLine = document.createElement('div');
          cacheLine.textContent = cached
            ? 'Selected model weights appear cached locally in your browser.'
            : 'Model weights will download once from Hugging Face and cache in your browser.';
          compatSummary.append(ok, info, cacheLine);
          if (compat.warnings.length > 0) {
            const warn = document.createElement('div');
            warn.textContent = compat.warnings.join(' ');
            compatSummary.appendChild(warn);
          }
          if (confirmDownloadBtn) confirmDownloadBtn.disabled = false;
        }
      }
    }

    async function handleConfirmDownload() {
      const modelId = state.prefs.selectedModelId;
      setSubview('chat');
      if (progressWrap) progressWrap.hidden = false;
      if (progressBar) progressBar.value = 2;
      if (progressPct) progressPct.textContent = '2%';
      if (progressLabel) progressLabel.textContent = 'Initializing WebLLM engine...';

      const result = await llm.initializeModel(modelId, (rep) => {
        const pct = Math.min(100, Math.max(2, Math.round((rep.progress || 0) * 100)));
        if (progressBar) progressBar.value = pct;
        if (progressPct) progressPct.textContent = `${pct}%`;
        if (progressLabel) progressLabel.textContent = rep.text || 'Loading model...';
      });

      if (progressWrap) progressWrap.hidden = true;

      if (result.ok) {
        state.mode = 'advanced';
        updateModeUI();
        const modelInfo = llm.MODEL_CATALOG[result.modelId] || {};
        appendBotBubble({
          engineLabel: 'GEDION Advanced Ready',
          content: `**${modelInfo.name || result.modelId}** is loaded locally in a Web Worker with WebGPU. You can now ask general questions, coding explanations, or request Python/JS snippets.`,
        });
        announceStatus('GEDION Advanced AI mode enabled.');
        if (state.pendingQueryAfterEnable) {
          const pendingQ = state.pendingQueryAfterEnable;
          state.pendingQueryAfterEnable = null;
          submitQuestion(pendingQ);
        }
        return;
      }

      state.mode = 'instant';
      state.pendingQueryAfterEnable = null;
      updateModeUI();

      if (result.cancelled) {
        appendBotBubble({
          engineLabel: 'GEDION Instant',
          content: 'Model download cancelled. Staying in **GEDION Instant** mode without loading weights.',
        });
        announceStatus('Model download cancelled.');
      } else {
        appendBotBubble({
          engineLabel: 'GEDION Instant Fallback',
          content: `Unable to initialize Advanced AI mode: ${result.error || 'Unknown initialization failure.'}\n\nFalling back cleanly to **GEDION Instant** mode (portfolio answers, safe math, units, and navigation remain fully available).`,
        });
        announceStatus('Advanced AI initialization failed; fell back to Instant mode.');
      }
    }

    async function openSettingsView() {
      setSubview('settings');
      if (modelSelect) modelSelect.value = state.prefs.selectedModelId;
      if (voiceCloudConsentChk) voiceCloudConsentChk.checked = state.prefs.allowCloudVoiceFallback;
      if (voiceAutoChk) voiceAutoChk.checked = state.prefs.autoSpeak;
      updateModeUI();

      if (cacheStatusEl) {
        cacheStatusEl.textContent = 'Checking local browser cache...';
        const isCached = await llm.isModelLikelyCached(state.prefs.selectedModelId);
        cacheStatusEl.textContent = isCached
          ? `Cached locally: Yes (${state.prefs.selectedModelId})`
          : 'Cached locally: No model weights cached';
      }
    }

    /* --------------------------------------------------------------------------
       6. Question Submission, Streaming, Stop & Regenerate
       -------------------------------------------------------------------------- */
    function setBusyUI(busy, statusText = 'GEDION is preparing a response...') {
      state.isBusy = busy;
      sendBtn.disabled = busy;
      if (genBar) genBar.hidden = !busy;
      if (genStatus && busy) genStatus.textContent = statusText;
    }

    async function submitQuestion(rawText, options = {}) {
      const text = String(rawText || '').trim();
      if (!text || state.isBusy) return;

      if (state.subview !== 'chat') setSubview('chat');
      state.generationAborted = false;
      setBusyUI(true, 'GEDION is thinking...');

      input.value = '';
      autoSizeInput();
      messagesEl.querySelectorAll('.gedion-suggestions-row').forEach((n) => n.remove());

      if (!options.skipUserTurn) {
        appendUserBubble(text);
        state.turns.push({ role: 'user', content: text });
      }

      const typingHolder = appendBotBubble({ engineLabel: 'GEDION' }, { isTyping: true });

      try {
        const routed = await engines.routeRequest(text, {
          mode: state.mode,
          llmReady: llm.isLoaded(),
          memory: state.memory,
        });

        // Stop if user hit Stop Generation during async action wait
        if (state.generationAborted) {
          typingHolder.row.remove();
          setBusyUI(false);
          return;
        }

        if (routed.route === 'llm') {
          if (genStatus) genStatus.textContent = 'Generating locally with WebLLM...';
          typingHolder.row.remove();

          const streamCard = appendBotBubble({
            engineLabel: 'GEDION Advanced (WebLLM)',
            content: '',
            promptForRegen: text,
          });
          // Replace empty body briefly until first token arrives
          const waitDot = document.createElement('div');
          waitDot.className = 'gedion-typing-dots';
          for (let i = 0; i < 3; i++) {
            const d = document.createElement('span');
            d.className = 'gedion-typing-dot';
            waitDot.appendChild(d);
          }
          streamCard.mdBody.appendChild(waitDot);

          let accumulated = '';
          try {
            accumulated = await llm.streamGenerate({
              systemPrompt: engines.buildLlmSystemPrompt(),
              historyMessages: state.turns.slice(0, -1),
              userMessage: text,
              onToken: (full) => {
                accumulated = full;
                renderSafeMarkdown(streamCard.mdBody, full, announceStatus);
                scrollToLatest();
              },
            });

            if (state.generationAborted && accumulated) {
              accumulated += '\n\n*(Generation stopped)*';
              renderSafeMarkdown(streamCard.mdBody, accumulated, announceStatus);
            } else if (!accumulated) {
              accumulated = state.generationAborted
                ? 'Generation stopped before any output tokens were emitted.'
                : 'No response generated.';
              renderSafeMarkdown(streamCard.mdBody, accumulated, announceStatus);
            }

            state.turns.push({
              role: 'assistant',
              engineLabel: 'GEDION Advanced (WebLLM)',
              content: accumulated,
              promptForRegen: text,
            });
            persistHistory();
            announceStatus(`GEDION replied: ${stripMarkdownForSpeech(accumulated).slice(0, 220)}`);
            if (state.prefs.autoSpeak && !state.generationAborted) speakText(accumulated);
          } catch (err) {
            const errMsg = `Local WebLLM inference error: ${err?.message || 'Execution interrupted'}. Returning safely to Instant responses.`;
            renderSafeMarkdown(streamCard.mdBody, errMsg, announceStatus);
            state.turns.push({ role: 'assistant', engineLabel: 'GEDION Advanced', content: errMsg, promptForRegen: text });
            persistHistory();
          }

          setBusyUI(false);
          input.focus();
          return;
        }

        // Instant / Portfolio / Logic / Action / Needs-Advanced deterministic paths
        const delayMs = prefersReducedMotion() ? 25 : 280;
        window.clearTimeout(typingTimer);
        typingTimer = window.setTimeout(() => {
          typingHolder.row.remove();
          if (state.generationAborted) {
            appendBotBubble({
              engineLabel: 'GEDION Instant',
              content: '*(Response cancelled)*',
            });
            setBusyUI(false);
            return;
          }

          const mdContent = buildBotTextFromParts(routed);
          if (routed.topic) state.memory.lastTopic = routed.topic;
          if (routed.entity !== undefined) state.memory.lastEntity = routed.entity;

          const botTurn = {
            role: 'assistant',
            engineLabel: routed.engineLabel || 'GEDION Instant',
            content: mdContent,
            actions: routed.actions || [],
            followUps: routed.followUps || [],
            promptForRegen: text,
          };

          state.turns.push(botTurn);
          persistHistory();

          appendBotBubble(botTurn, { followUps: botTurn.followUps });
          announceStatus(`GEDION replied: ${stripMarkdownForSpeech(mdContent).slice(0, 220)}`);
          if (state.prefs.autoSpeak) speakText(mdContent);

          if (routed.shouldMinimizeMobile && window.innerWidth <= 600) {
            setOpen(false, { restoreFocus: false });
          }
          setBusyUI(false);
          input.focus();
        }, delayMs);
      } catch (err) {
        typingHolder.row.remove();
        appendBotBubble({
          engineLabel: 'GEDION',
          content: `Handled error gracefully: ${err?.message || 'Unable to process request.'}`,
        });
        setBusyUI(false);
      }
    }

    function regenerateLastResponse(promptText) {
      if (state.isBusy || !promptText) return;
      if (state.turns.length > 0 && state.turns[state.turns.length - 1].role === 'assistant') {
        state.turns.pop();
        const botNodes = messagesEl.querySelectorAll('.gedion-msg--bot');
        if (botNodes.length > 1) botNodes[botNodes.length - 1].remove();
      }
      submitQuestion(promptText, { skipUserTurn: true });
    }

    /* --------------------------------------------------------------------------
       7. Open / Close / Event Wiring
       -------------------------------------------------------------------------- */
    function setOpen(nextOpen, options = {}) {
      const restoreFocus = options.restoreFocus !== false;
      if (state.isOpen === nextOpen) return;
      state.isOpen = nextOpen;

      window.clearTimeout(closeHideTimer);
      window.clearTimeout(openFocusTimer);
      trigger.setAttribute('aria-expanded', String(nextOpen));
      trigger.classList.toggle('is-open', nextOpen);

      if (nextOpen) {
        panel.hidden = false;
        window.requestAnimationFrame(() => {
          panel.classList.add('is-open');
          scrollToLatest();
          openFocusTimer = window.setTimeout(() => {
            if (state.isOpen && state.subview === 'chat') input.focus();
          }, prefersReducedMotion() ? 20 : 180);
        });
      } else {
        panel.classList.remove('is-open');
        const waitMs = prefersReducedMotion() ? 0 : 220;
        closeHideTimer = window.setTimeout(() => {
          if (!state.isOpen) panel.hidden = true;
        }, waitMs);
        if (restoreFocus) trigger.focus();
      }
    }

    function clearConversationHistory() {
      window.clearTimeout(typingTimer);
      state.generationAborted = true;
      if (llm.isLoaded()) llm.stopGeneration();
      setBusyUI(false);
      stopVoicePlayback();
      state.turns = [];
      state.memory = { lastTopic: null, lastEntity: null };
      try {
        localStorage.removeItem(HISTORY_KEY);
      } catch {}
      setSubview('chat');
      renderConversationFeed();
      announceStatus('Conversation history cleared.');
      input.focus();
    }

    trigger.addEventListener('click', () => setOpen(!state.isOpen));
    closeBtn?.addEventListener('click', () => setOpen(false));
    clearBtn?.addEventListener('click', clearConversationHistory);
    deleteHistoryBtn?.addEventListener('click', clearConversationHistory);

    settingsBtn?.addEventListener('click', () => {
      if (state.subview === 'settings') setSubview('chat');
      else openSettingsView();
    });
    settingsBackBtn?.addEventListener('click', () => setSubview('chat'));

    instantModeBtn?.addEventListener('click', async () => {
      if (state.mode === 'instant' && !llm.isLoaded()) {
        setSubview('chat');
        return;
      }
      state.mode = 'instant';
      await llm.unloadModel();
      updateModeUI();
      setSubview('chat');
      appendBotBubble({
        engineLabel: 'GEDION Instant',
        content: 'Switched back to **GEDION Instant** and released local model resources.',
      });
    });

    advancedModeBtn?.addEventListener('click', () => {
      if (llm.isLoaded()) {
        state.mode = 'advanced';
        updateModeUI();
        setSubview('chat');
      } else {
        openConsentView();
      }
    });

    confirmDownloadBtn?.addEventListener('click', handleConfirmDownload);
    cancelConsentBtn?.addEventListener('click', () => {
      state.pendingQueryAfterEnable = null;
      setSubview('chat');
    });

    cancelDownloadBtn?.addEventListener('click', () => {
      llm.cancelDownload();
      if (progressWrap) progressWrap.hidden = true;
      state.mode = 'instant';
      updateModeUI();
    });

    modelSelect?.addEventListener('change', async () => {
      state.prefs.selectedModelId = modelSelect.value;
      savePrefs();
      if (cacheStatusEl) {
        const cached = await llm.isModelLikelyCached(state.prefs.selectedModelId);
        cacheStatusEl.textContent = cached
          ? `Cached locally: Yes (${state.prefs.selectedModelId})`
          : 'Cached locally: No model weights cached';
      }
    });

    unloadModelBtn?.addEventListener('click', async () => {
      state.mode = 'instant';
      await llm.unloadModel();
      updateModeUI();
      if (cacheStatusEl) cacheStatusEl.textContent = 'Model unloaded from GPU/Worker memory.';
    });

    clearCacheBtn?.addEventListener('click', async () => {
      const res = await llm.clearModelCache(state.prefs.selectedModelId);
      if (cacheStatusEl) {
        cacheStatusEl.textContent = res.ok
          ? 'Cached model files deleted from browser storage.'
          : `Unable to clear cache: ${res.error}`;
      }
    });

    voiceCloudConsentChk?.addEventListener('change', () => {
      state.prefs.allowCloudVoiceFallback = voiceCloudConsentChk.checked;
      savePrefs();
      updateMicUI();
    });

    voiceAutoChk?.addEventListener('change', () => {
      state.prefs.autoSpeak = voiceAutoChk.checked;
      savePrefs();
    });

    micBtn?.addEventListener('click', toggleMicrophone);
    voiceStopBtn?.addEventListener('click', stopVoicePlayback);

    stopGenBtn?.addEventListener('click', () => {
      state.generationAborted = true;
      if (llm.isLoaded()) llm.stopGeneration();
      window.clearTimeout(typingTimer);
      setBusyUI(false);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitQuestion(input.value);
    });

    input.addEventListener('input', autoSizeInput);
    input.addEventListener('compositionend', (event) => {
      state.lastCompositionEndAt = event.timeStamp;
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        if (event.isComposing || event.keyCode === 229) return;
        if (state.lastCompositionEndAt !== null && Math.abs(event.timeStamp - state.lastCompositionEndAt) < 50) return;
        form.requestSubmit();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && state.isOpen) {
        event.preventDefault();
        setOpen(false);
      }
    });

    document.addEventListener('pointerdown', (event) => {
      if (!state.isOpen) return;
      const gedionRoot = document.getElementById('gedion-root');
      if (gedionRoot && gedionRoot.contains(event.target)) return;
      setOpen(false, { restoreFocus: false });
    });

    renderConversationFeed();
    updateModeUI();
    refreshSpeechCapabilities();
  });
})();

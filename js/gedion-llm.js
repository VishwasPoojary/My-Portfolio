/**
 * GEDION-LLM.JS - Hardware Compatibility, Lazy WebLLM Loader & Resource Manager
 * Strictly zero network/model activity on initial portfolio load.
 */

(function (global) {
  'use strict';

  const WEBLLM_VERSION = '0.2.89';
  const WEBLLM_MODULE_URL = `https://esm.run/@mlc-ai/web-llm@${WEBLLM_VERSION}`;

  const MODEL_CATALOG = Object.freeze({
    'Qwen2.5-0.5B-Instruct-q4f16_1-MLC': {
      id: 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC',
      name: 'Qwen2.5 0.5B Instruct (Balanced)',
      downloadMB: 276.3,
      vramMB: 944.62,
      license: 'Apache-2.0',
      requiresF16: false,
      summary: 'Recommended: strong reasoning & Python/JS explanations under 280 MB.',
    },
    'SmolLM2-360M-Instruct-q4f32_1-MLC': {
      id: 'SmolLM2-360M-Instruct-q4f32_1-MLC',
      name: 'SmolLM2 360M Instruct (Ultra-Light)',
      downloadMB: 197.8,
      vramMB: 579.61,
      license: 'Apache-2.0',
      requiresF16: false,
      summary: 'Smaller footprint (~198 MB) for lower-VRAM WebGPU devices.',
    },
    'SmolLM2-360M-Instruct-q4f16_1-MLC': {
      id: 'SmolLM2-360M-Instruct-q4f16_1-MLC',
      name: 'SmolLM2 360M Instruct (Fast FP16)',
      downloadMB: 197.6,
      vramMB: 376.06,
      license: 'Apache-2.0',
      requiresF16: true,
      summary: 'Lowest VRAM (~376 MB) on GPUs supporting WebGPU shader-f16.',
    },
  });

  const DEFAULT_MODEL_ID = 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC';

  let webllmMod = null;
  let activeWorker = null;
  let activeEngine = null;
  let loadedModelId = null;
  let isLoading = false;
  let cancelRequested = false;
  let rejectPendingCancel = null;

  async function detectCompatibility() {
    const hasWorker = typeof Worker !== 'undefined';
    const hasWasm = typeof WebAssembly === 'object';
    const hasCache = 'caches' in window;
    const hasGpu = typeof navigator !== 'undefined' && 'gpu' in navigator && Boolean(navigator.gpu);
    const deviceMemoryGB = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : null;
    const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : null;

    const reasons = [];
    const warnings = [];
    let adapter = null;
    let shaderF16 = false;
    let maxStorageBindingMB = 0;
    let maxBufferMB = 0;
    let adapterSummary = 'None detected';

    if (!hasWorker) reasons.push('Web Workers are unavailable in this browser.');
    if (!hasWasm) reasons.push('WebAssembly is required but unavailable.');

    if (!hasGpu) {
      reasons.push('WebGPU is not supported in this browser or context.');
    } else {
      try {
        adapter = await navigator.gpu.requestAdapter();
        if (!adapter) {
          reasons.push('No active WebGPU hardware/software GPU adapter was found.');
        } else {
          shaderF16 = adapter.features.has('shader-f16');
          maxStorageBindingMB = Math.round((adapter.limits?.maxStorageBufferBindingSize || 0) / (1024 * 1024));
          maxBufferMB = Math.round((adapter.limits?.maxBufferSize || 0) / (1024 * 1024));
          const info = adapter.info;
          if (info && (info.vendor || info.architecture || info.description)) {
            adapterSummary = [info.vendor, info.architecture, info.description].filter(Boolean).join(' · ');
          } else {
            adapterSummary = `WebGPU Adapter (${shaderF16 ? 'shader-f16 ready' : 'f32 mode'})`;
          }
          if (maxStorageBindingMB > 0 && maxStorageBindingMB < 128) {
            reasons.push(`GPU maxStorageBufferBindingSize (${maxStorageBindingMB} MB) is below 128 MB.`);
          }
        }
      } catch (err) {
        reasons.push(`WebGPU adapter query failed: ${err?.message || 'Unknown error'}.`);
      }
    }

    if (deviceMemoryGB !== null && deviceMemoryGB < 4) {
      warnings.push(`Reported device RAM is ${deviceMemoryGB} GB; consider the SmolLM2 360M option for lower memory pressure.`);
    }
    if (!hasCache) {
      warnings.push('Cache API is unavailable; downloaded weights may not persist between reloads.');
    }

    return {
      supported: reasons.length === 0,
      hasGpu,
      hasAdapter: Boolean(adapter),
      shaderF16,
      hasWorker,
      hasWasm,
      hasCache,
      maxStorageBindingMB,
      maxBufferMB,
      deviceMemoryGB,
      cores,
      adapterSummary,
      reasons,
      warnings,
    };
  }

  async function isModelLikelyCached(modelId = DEFAULT_MODEL_ID) {
    try {
      if (webllmMod && typeof webllmMod.hasModelInCache === 'function') {
        return await webllmMod.hasModelInCache(modelId, webllmMod.prebuiltAppConfig);
      }
      if (!('caches' in window)) return false;
      const cache = await caches.open('webllm/model');
      const keys = await cache.keys();
      const lowerId = String(modelId).toLowerCase();
      return keys.some((req) => req.url.toLowerCase().includes(lowerId));
    } catch {
      return false;
    }
  }

  async function clearModelCache(modelId = loadedModelId || DEFAULT_MODEL_ID) {
    const removed = [];
    try {
      if (webllmMod && typeof webllmMod.deleteModelAllInfoInCache === 'function') {
        await webllmMod.deleteModelAllInfoInCache(modelId, webllmMod.prebuiltAppConfig);
        removed.push('WebLLM model & WASM cache');
      } else if ('caches' in window) {
        for (const scope of ['webllm/model', 'webllm/config', 'webllm/wasm']) {
          const deleted = await caches.delete(scope);
          if (deleted) removed.push(scope);
        }
      }
    } catch (err) {
      return { ok: false, error: err?.message || 'Unable to clear model cache.' };
    }
    return { ok: true, removed };
  }

  async function loadWebLLMModule() {
    if (!webllmMod) {
      webllmMod = await import(WEBLLM_MODULE_URL);
    }
    return webllmMod;
  }

  function cleanupWorkerAndEngine() {
    if (activeWorker) {
      try {
        activeWorker.terminate();
      } catch {}
      activeWorker = null;
    }
    activeEngine = null;
    loadedModelId = null;
  }

  async function initializeModel(modelId = DEFAULT_MODEL_ID, onProgress = () => {}) {
    if (isLoading) {
      return { ok: false, error: 'Model initialization is already in progress.' };
    }
    if (activeEngine && loadedModelId === modelId) {
      return { ok: true, modelId, alreadyLoaded: true };
    }

    const compat = await detectCompatibility();
    if (!compat.supported) {
      return {
        ok: false,
        unsupported: true,
        compat,
        error: compat.reasons.join(' '),
      };
    }

    const modelMeta = MODEL_CATALOG[modelId] || MODEL_CATALOG[DEFAULT_MODEL_ID];
    if (modelMeta.requiresF16 && !compat.shaderF16) {
      modelId = DEFAULT_MODEL_ID;
    }

    await unloadModel();
    isLoading = true;
    cancelRequested = false;

    try {
      onProgress({ progress: 0.02, text: 'Loading WebLLM runtime module...' });
      const mod = await loadWebLLMModule();
      if (cancelRequested) {
        isLoading = false;
        return { ok: false, cancelled: true };
      }

      onProgress({ progress: 0.05, text: 'Starting isolated Web Worker...' });
      const worker = new Worker('js/gedion-worker.js', { type: 'module' });
      activeWorker = worker;

      const workerErrorPromise = new Promise((_, reject) => {
        worker.addEventListener('error', (ev) => {
          reject(new Error(ev?.message || 'WebLLM Worker failed to initialize.'));
        }, { once: true });
      });

      const cancelPromise = new Promise((_, reject) => {
        rejectPendingCancel = () => reject(new Error('__GEDION_CANCELLED__'));
      });

      const initPromise = mod.CreateWebWorkerMLCEngine(
        worker,
        modelId,
        {
          initProgressCallback: (report) => {
            if (!cancelRequested) {
              onProgress({
                progress: Math.max(0.05, Number(report?.progress) || 0),
                text: report?.text || 'Preparing local weights...',
              });
            }
          },
        },
        {
          context_window_size: 2048,
        }
      );

      const engine = await Promise.race([initPromise, workerErrorPromise, cancelPromise]);
      rejectPendingCancel = null;

      if (cancelRequested) {
        try {
          await engine.unload();
        } catch {}
        cleanupWorkerAndEngine();
        isLoading = false;
        return { ok: false, cancelled: true };
      }

      activeEngine = engine;
      loadedModelId = modelId;
      isLoading = false;
      return { ok: true, modelId, compat };
    } catch (err) {
      rejectPendingCancel = null;
      const wasCancelled = cancelRequested || err?.message === '__GEDION_CANCELLED__';
      cleanupWorkerAndEngine();
      isLoading = false;
      cancelRequested = false;
      if (wasCancelled) {
        return { ok: false, cancelled: true };
      }
      return {
        ok: false,
        error: err?.message || 'Local AI initialization failed cleanly.',
      };
    }
  }

  function cancelDownload() {
    cancelRequested = true;
    isLoading = false;
    cleanupWorkerAndEngine();
    if (rejectPendingCancel) {
      const fn = rejectPendingCancel;
      rejectPendingCancel = null;
      fn();
    }
  }

  async function unloadModel() {
    cancelRequested = false;
    if (activeEngine) {
      try {
        await activeEngine.unload();
      } catch {}
    }
    cleanupWorkerAndEngine();
  }

  async function streamGenerate({ systemPrompt, historyMessages, userMessage, onToken }) {
    if (!activeEngine) {
      throw new Error('Local AI engine is not loaded.');
    }

    // Enforce bounded context history (last 6 messages / <= 2400 chars) to protect VRAM & latency
    const boundedHistory = [];
    let charBudget = 2400;
    for (let i = historyMessages.length - 1; i >= 0 && boundedHistory.length < 6; i--) {
      const m = historyMessages[i];
      if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
      const content = String(m.content || '').slice(0, 700);
      if (charBudget - content.length < 0 && boundedHistory.length > 0) break;
      charBudget -= content.length;
      boundedHistory.unshift({ role: m.role, content });
    }

    const messages = [
      { role: 'system', content: systemPrompt },
      ...boundedHistory,
      { role: 'user', content: String(userMessage || '').slice(0, 800) },
    ];

    const stream = await activeEngine.chat.completions.create({
      messages,
      stream: true,
      max_tokens: 420,
      temperature: 0.55,
      top_p: 0.9,
    });

    let fullText = '';
    for await (const chunk of stream) {
      const delta = chunk?.choices?.[0]?.delta?.content || '';
      if (delta) {
        fullText += delta;
        if (onToken) onToken(fullText, delta);
      }
    }
    return fullText.trim();
  }

  async function stopGeneration() {
    if (activeEngine && typeof activeEngine.interruptGeneration === 'function') {
      try {
        await activeEngine.interruptGeneration();
      } catch {}
    }
  }

  global.GedionLLM = Object.freeze({
    MODEL_CATALOG,
    DEFAULT_MODEL_ID,
    detectCompatibility,
    isModelLikelyCached,
    clearModelCache,
    initializeModel,
    cancelDownload,
    unloadModel,
    streamGenerate,
    stopGeneration,
    isLoaded: () => Boolean(activeEngine),
    isLoading: () => isLoading,
    getLoadedModelId: () => loadedModelId,
  });
})(window);

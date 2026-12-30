const LANGUAGES = [
  { code: 'auto', name: 'Detect language', bcp47: 'en-US', rtl: false, sourceOnly: true },
  { code: 'en', name: 'English', bcp47: 'en-US', rtl: false },
  { code: 'es', name: 'Spanish (Español)', bcp47: 'es-ES', rtl: false },
  { code: 'fr', name: 'French (Français)', bcp47: 'fr-FR', rtl: false },
  { code: 'de', name: 'German (Deutsch)', bcp47: 'de-DE', rtl: false },
  { code: 'it', name: 'Italian (Italiano)', bcp47: 'it-IT', rtl: false },
  { code: 'pt', name: 'Portuguese (Português)', bcp47: 'pt-BR', rtl: false },
  { code: 'hi', name: 'Hindi (हिन्दी)', bcp47: 'hi-IN', rtl: false },
  { code: 'ta', name: 'Tamil (தமிழ்)', bcp47: 'ta-IN', rtl: false },
  { code: 'te', name: 'Telugu (తెలుగు)', bcp47: 'te-IN', rtl: false },
  { code: 'kn', name: 'Kannada (ಕನ್ನಡ)', bcp47: 'kn-IN', rtl: false },
  { code: 'ml', name: 'Malayalam (മലയാളം)', bcp47: 'ml-IN', rtl: false },
  { code: 'bn', name: 'Bengali (বাংলা)', bcp47: 'bn-IN', rtl: false },
  { code: 'mr', name: 'Marathi (मराठी)', bcp47: 'mr-IN', rtl: false },
  { code: 'gu', name: 'Gujarati (ગુજરાતી)', bcp47: 'gu-IN', rtl: false },
  { code: 'pa', name: 'Punjabi (ਪੰਜਾਬੀ)', bcp47: 'pa-IN', rtl: false },
  { code: 'ur', name: 'Urdu (اردو)', bcp47: 'ur-PK', rtl: true },
  { code: 'ar', name: 'Arabic (العربية)', bcp47: 'ar-SA', rtl: true },
  { code: 'he', name: 'Hebrew (עברית)', bcp47: 'he-IL', rtl: true },
  { code: 'fa', name: 'Persian (فارسی)', bcp47: 'fa-IR', rtl: true },
  { code: 'zh-CN', name: 'Chinese Simplified (简体中文)', bcp47: 'zh-CN', msCode: 'zh-Hans', rtl: false },
  { code: 'zh-TW', name: 'Chinese Traditional (繁體中文)', bcp47: 'zh-TW', msCode: 'zh-Hant', rtl: false },
  { code: 'ja', name: 'Japanese (日本語)', bcp47: 'ja-JP', rtl: false },
  { code: 'ko', name: 'Korean (한국어)', bcp47: 'ko-KR', rtl: false },
  { code: 'ru', name: 'Russian (Русский)', bcp47: 'ru-RU', rtl: false },
  { code: 'uk', name: 'Ukrainian (Українська)', bcp47: 'uk-UA', rtl: false },
  { code: 'nl', name: 'Dutch (Nederlands)', bcp47: 'nl-NL', rtl: false },
  { code: 'pl', name: 'Polish (Polski)', bcp47: 'pl-PL', rtl: false },
  { code: 'tr', name: 'Turkish (Türkçe)', bcp47: 'tr-TR', rtl: false },
  { code: 'vi', name: 'Vietnamese (Tiếng Việt)', bcp47: 'vi-VN', rtl: false },
  { code: 'th', name: 'Thai (ไทย)', bcp47: 'th-TH', rtl: false },
  { code: 'id', name: 'Indonesian (Bahasa Indonesia)', bcp47: 'id-ID', rtl: false },
  { code: 'sv', name: 'Swedish (Svenska)', bcp47: 'sv-SE', rtl: false },
  { code: 'el', name: 'Greek (Ελληνικά)', bcp47: 'el-GR', rtl: false },
];

const STORAGE_KEYS = {
  settings: 'linguaflow.settings.v1',
  history: 'linguaflow.history.v1',
  langs: 'linguaflow.langs.v1',
  theme: 'color-scheme',
};

const PROVIDER_LABELS = {
  mymemory: 'MyMemory API',
  google: 'Google Translate API',
  microsoft: 'Microsoft Translator',
};

const DEFAULT_SETTINGS = {
  provider: 'mymemory',
  googleApiKey: '',
  microsoftApiKey: '',
  microsoftRegion: 'global',
  autoTranslate: false,
  speechRate: 1.0,
};

const MAX_HISTORY = 15;
const MYMEMORY_CHUNK_LIMIT = 450;

const el = {
  form: document.getElementById('translate-form'),
  sourceLang: document.getElementById('source-lang'),
  targetLang: document.getElementById('target-lang'),
  swapBtn: document.getElementById('swap-btn'),
  sourceText: document.getElementById('source-text'),
  translatedText: document.getElementById('translated-text'),
  clearBtn: document.getElementById('clear-btn'),
  pasteBtn: document.getElementById('paste-btn'),
  speakSourceBtn: document.getElementById('speak-source-btn'),
  speakTargetBtn: document.getElementById('speak-target-btn'),
  translateBtn: document.getElementById('translate-btn'),
  charCount: document.getElementById('char-count'),
  detectedPill: document.getElementById('detected-pill'),
  translationMeta: document.getElementById('translation-meta'),
  loadingOverlay: document.getElementById('loading-overlay'),
  errorBanner: document.getElementById('error-banner'),
  statusRegion: document.getElementById('status-region'),
  providerBadge: document.getElementById('active-provider-badge'),
  historyScrollBtn: document.getElementById('history-scroll-btn'),
  historySection: document.getElementById('history-section'),
  historyEmpty: document.getElementById('history-empty'),
  historyList: document.getElementById('history-list'),
  clearHistoryBtn: document.getElementById('clear-history-btn'),
  openSettingsBtn: document.getElementById('open-settings-btn'),
  settingsDialog: document.getElementById('settings-dialog'),
  settingsForm: document.getElementById('settings-form'),
  googleConfig: document.getElementById('google-config'),
  microsoftConfig: document.getElementById('microsoft-config'),
  googleApiKey: document.getElementById('google-api-key'),
  microsoftApiKey: document.getElementById('microsoft-api-key'),
  microsoftRegion: document.getElementById('microsoft-region'),
  autoTranslateToggle: document.getElementById('auto-translate-toggle'),
  speechRate: document.getElementById('speech-rate'),
  speechRateOutput: document.getElementById('speech-rate-output'),
  themeSystemLabel: document.getElementById('theme-system-label'),
  colorSchemeMeta: document.querySelector('meta[name="color-scheme"]'),
};

let settings = loadJSON(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
settings = { ...DEFAULT_SETTINGS, ...settings };
let history = loadJSON(STORAGE_KEYS.history, []);
let lastDetectedCode = null;
let activeController = null;
let autoTranslateTimer = null;
let lastCompositionEndAt = null;
let activeSpeechButton = null;
let availableVoices = [];
let lastCopyMessage = '';
const copyTimers = new WeakMap();

const colorSchemeMedia = window.matchMedia('(prefers-color-scheme: dark)');

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

function getLang(code) {
  if (!code) return null;
  const normalized = code.toLowerCase();
  return (
    LANGUAGES.find((l) => l.code.toLowerCase() === normalized) ||
    LANGUAGES.find((l) => l.msCode && l.msCode.toLowerCase() === normalized) ||
    LANGUAGES.find((l) => l.code.split('-')[0].toLowerCase() === normalized.split('-')[0]) ||
    null
  );
}

function getLangName(code) {
  const match = getLang(code);
  return match ? match.name.replace(/\s*\(.+\)$/, '') : code.toUpperCase();
}

function populateLanguages() {
  const savedLangs = loadJSON(STORAGE_KEYS.langs, { source: 'en', target: 'es' });

  for (const lang of LANGUAGES) {
    const sourceOpt = new Option(lang.name, lang.code);
    el.sourceLang.add(sourceOpt);
    if (!lang.sourceOnly) {
      el.targetLang.add(new Option(lang.name, lang.code));
    }
  }

  el.sourceLang.value = getLang(savedLangs.source) ? savedLangs.source : 'en';
  el.targetLang.value = getLang(savedLangs.target) && savedLangs.target !== 'auto' ? savedLangs.target : 'es';
  applyTextDirectionAndLang();
}

function applyTextDirectionAndLang() {
  const srcLang = getLang(el.sourceLang.value === 'auto' ? lastDetectedCode || 'en' : el.sourceLang.value);
  const tgtLang = getLang(el.targetLang.value);

  el.sourceText.lang = srcLang ? srcLang.code : 'en';
  el.sourceText.dir = srcLang?.rtl ? 'rtl' : 'ltr';

  el.translatedText.lang = tgtLang ? tgtLang.code : 'es';
  el.translatedText.dir = tgtLang?.rtl ? 'rtl' : 'ltr';
}

function persistLanguagePair() {
  saveJSON(STORAGE_KEYS.langs, {
    source: el.sourceLang.value,
    target: el.targetLang.value,
  });
}

function updateCharCount() {
  const length = el.sourceText.value.length;
  const max = el.sourceText.maxLength;
  el.charCount.textContent = `${length} / ${max}`;
  el.clearBtn.hidden = length === 0;
}

function showError(message) {
  el.errorBanner.textContent = message;
  el.errorBanner.hidden = false;
  el.sourceText.setAttribute('aria-invalid', message.toLowerCase().includes('enter text') ? 'true' : 'false');
}

function clearError() {
  el.errorBanner.hidden = true;
  el.errorBanner.textContent = '';
  el.sourceText.removeAttribute('aria-invalid');
}

function setStatus(message) {
  el.statusRegion.textContent = '';
  requestAnimationFrame(() => {
    el.statusRegion.textContent = message;
  });
}

function setLoading(isLoading) {
  el.loadingOverlay.hidden = !isLoading;
  el.translateBtn.disabled = isLoading;
  el.translatedText.setAttribute('aria-busy', String(isLoading));
}

function updateProviderBadge() {
  el.providerBadge.textContent = PROVIDER_LABELS[settings.provider] || PROVIDER_LABELS.mymemory;
}

/* Split long text into natural chunks <= maxLen for MyMemory's query limit */
function splitIntoChunks(text, maxLen = MYMEMORY_CHUNK_LIMIT) {
  if (text.length <= maxLen) return [text];
  const paragraphs = text.split(/(\n+)/);
  const chunks = [];
  let current = '';

  const pushPiece = (piece) => {
    if (current.length + piece.length <= maxLen) {
      current += piece;
      return;
    }
    if (current) {
      chunks.push(current);
      current = '';
    }
    if (piece.length <= maxLen) {
      current = piece;
      return;
    }
    // Split oversized paragraph by sentences, then words
    const sentences = piece.match(/[^.!?।。！？]+[.!?।。！？]*\s*/g) || [piece];
    for (const sentence of sentences) {
      if (current.length + sentence.length <= maxLen) {
        current += sentence;
      } else if (sentence.length <= maxLen) {
        if (current) chunks.push(current);
        current = sentence;
      } else {
        const words = sentence.split(/(\s+)/);
        for (const word of words) {
          if (current.length + word.length <= maxLen) {
            current += word;
          } else {
            if (current) chunks.push(current);
            if (word.length > maxLen) {
              for (let i = 0; i < word.length; i += maxLen) {
                chunks.push(word.slice(i, i + maxLen));
              }
              current = '';
            } else {
              current = word;
            }
          }
        }
      }
    }
  };

  for (const part of paragraphs) {
    pushPiece(part);
  }
  if (current) chunks.push(current);
  return chunks;
}

function decodeHtmlEntities(str) {
  const doc = new DOMParser().parseFromString(str, 'text/html');
  return doc.documentElement.textContent || str;
}

async function translateWithMyMemory(text, source, target, signal) {
  const from = source === 'auto' ? 'autodetect' : source;
  const chunks = splitIntoChunks(text);
  const translatedParts = [];
  let detected = null;
  let matchQuality = null;

  for (const chunk of chunks) {
    if (!chunk.trim()) {
      translatedParts.push(chunk);
      continue;
    }
    const url = new URL('https://api.mymemory.translated.net/get');
    url.searchParams.set('q', chunk);
    url.searchParams.set('langpair', `${from}|${target}`);

    const response = await fetch(url.toString(), { signal });
    if (!response.ok) {
      throw new Error(`Translation service returned HTTP ${response.status}. Please try again.`);
    }

    const data = await response.json();
    if (data.responseStatus && Number(data.responseStatus) >= 400) {
      const msg = data.responseDetails || 'Translation failed.';
      throw new Error(msg);
    }

    const translated = data?.responseData?.translatedText;
    if (typeof translated !== 'string') {
      throw new Error('Unexpected response format from MyMemory API.');
    }

    translatedParts.push(decodeHtmlEntities(translated));
    if (!detected && data?.responseData?.detectedLanguage) {
      detected = data.responseData.detectedLanguage;
    }
    if (matchQuality === null && typeof data?.responseData?.match === 'number') {
      matchQuality = data.responseData.match;
    }
  }

  return {
    text: translatedParts.join(''),
    detectedLanguage: source === 'auto' ? detected : null,
    meta: matchQuality !== null ? `Match ${Math.round(matchQuality * 100)}%` : 'MyMemory API',
  };
}

async function translateWithGoogle(text, source, target, signal) {
  if (!settings.googleApiKey.trim()) {
    throw new Error('Add your Google Translate API key in Settings, or switch back to MyMemory.');
  }

  const url = new URL('https://translation.googleapis.com/language/translate/v2');
  url.searchParams.set('key', settings.googleApiKey.trim());

  const body = { q: text, target, format: 'text' };
  if (source !== 'auto') body.source = source;

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const apiMsg = data?.error?.message || `Google Translate returned HTTP ${response.status}.`;
    throw new Error(apiMsg);
  }

  const first = data?.data?.translations?.[0];
  if (!first?.translatedText) {
    throw new Error('Unexpected response format from Google Translate API.');
  }

  return {
    text: first.translatedText,
    detectedLanguage: source === 'auto' ? first.detectedSourceLanguage || null : null,
    meta: 'Google Translate API',
  };
}

async function translateWithMicrosoft(text, source, target, signal) {
  if (!settings.microsoftApiKey.trim()) {
    throw new Error('Add your Azure Translator key in Settings, or switch back to MyMemory.');
  }

  const tgtMeta = getLang(target);
  const srcMeta = getLang(source);
  const toParam = tgtMeta?.msCode || target;
  const fromParam = source === 'auto' ? null : srcMeta?.msCode || source;

  const url = new URL('https://api.cognitive.microsofttranslator.com/translate');
  url.searchParams.set('api-version', '3.0');
  url.searchParams.set('to', toParam);
  if (fromParam) url.searchParams.set('from', fromParam);

  const headers = {
    'Content-Type': 'application/json',
    'Ocp-Apim-Subscription-Key': settings.microsoftApiKey.trim(),
  };
  if (settings.microsoftRegion.trim()) {
    headers['Ocp-Apim-Subscription-Region'] = settings.microsoftRegion.trim();
  }

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers,
    body: JSON.stringify([{ Text: text }]),
    signal,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const apiMsg = data?.error?.message || `Microsoft Translator returned HTTP ${response.status}.`;
    throw new Error(apiMsg);
  }

  const item = Array.isArray(data) ? data[0] : null;
  const translated = item?.translations?.[0]?.text;
  if (typeof translated !== 'string') {
    throw new Error('Unexpected response format from Microsoft Translator API.');
  }

  return {
    text: translated,
    detectedLanguage: source === 'auto' ? item?.detectedLanguage?.language || null : null,
    meta: 'Microsoft Translator',
  };
}

async function runTranslation() {
  const text = el.sourceText.value.trim();
  clearError();

  if (!text) {
    showError('Please enter text to translate.');
    el.sourceText.focus();
    return;
  }

  const source = el.sourceLang.value;
  const target = el.targetLang.value;

  if (source !== 'auto' && source === target) {
    el.translatedText.value = el.sourceText.value;
    el.detectedPill.hidden = true;
    el.translationMeta.textContent = 'Same language';
    setStatus('Source and target languages are identical.');
    return;
  }

  if (activeController) {
    activeController.abort();
  }
  activeController = new AbortController();
  const { signal } = activeController;

  stopSpeech();
  setLoading(true);
  setStatus('Translating…');
  const startTime = performance.now();

  try {
    let result;
    if (settings.provider === 'google') {
      result = await translateWithGoogle(text, source, target, signal);
    } else if (settings.provider === 'microsoft') {
      result = await translateWithMicrosoft(text, source, target, signal);
    } else {
      result = await translateWithMyMemory(text, source, target, signal);
    }

    if (signal.aborted) return;

    const elapsedMs = Math.round(performance.now() - startTime);
    el.translatedText.value = result.text;

    if (result.detectedLanguage) {
      lastDetectedCode = result.detectedLanguage;
      el.detectedPill.textContent = `Detected: ${getLangName(result.detectedLanguage)}`;
      el.detectedPill.hidden = false;
    } else {
      lastDetectedCode = null;
      el.detectedPill.hidden = true;
    }

    applyTextDirectionAndLang();
    el.translationMeta.textContent = `${result.meta} · ${elapsedMs} ms`;
    setStatus(`Translated to ${getLangName(target)}.`);

    addHistoryItem({
      id: Date.now().toString(36),
      sourceLang: result.detectedLanguage || source,
      targetLang: target,
      sourceText: text,
      translatedText: result.text,
      timestamp: Date.now(),
    });
  } catch (error) {
    if (error.name === 'AbortError') return;
    const message =
      error instanceof TypeError
        ? 'Network error — check your internet connection or API settings and try again.'
        : error.message || 'Unable to translate right now.';
    showError(message);
    setStatus('Translation failed.');
  } finally {
    if (activeController?.signal === signal) {
      activeController = null;
      setLoading(false);
    }
  }
}

/* History */
function addHistoryItem(item) {
  history = [
    item,
    ...history.filter(
      (existing) =>
        !(
          existing.sourceText === item.sourceText &&
          existing.targetLang === item.targetLang &&
          existing.sourceLang === item.sourceLang
        ),
    ),
  ].slice(0, MAX_HISTORY);

  saveJSON(STORAGE_KEYS.history, history);
  renderHistory();
}

function renderHistory() {
  el.historyList.innerHTML = '';
  const hasItems = history.length > 0;
  el.historyEmpty.hidden = hasItems;
  el.historyList.hidden = !hasItems;
  el.clearHistoryBtn.hidden = !hasItems;

  if (!hasItems) return;

  for (const item of history) {
    const li = document.createElement('li');
    li.className = 'history-item';

    const content = document.createElement('div');
    content.className = 'history-content';

    const langs = document.createElement('div');
    langs.className = 'history-langs';
    langs.textContent = `${getLangName(item.sourceLang)} → ${getLangName(item.targetLang)}`;

    const texts = document.createElement('div');
    texts.className = 'history-texts';

    const srcP = document.createElement('p');
    srcP.className = 'history-source';
    srcP.textContent = item.sourceText;
    srcP.lang = getLang(item.sourceLang)?.code || 'en';
    srcP.dir = getLang(item.sourceLang)?.rtl ? 'rtl' : 'ltr';

    const tgtP = document.createElement('p');
    tgtP.className = 'history-target';
    tgtP.textContent = item.translatedText;
    tgtP.lang = getLang(item.targetLang)?.code || 'en';
    tgtP.dir = getLang(item.targetLang)?.rtl ? 'rtl' : 'ltr';

    texts.append(srcP, tgtP);
    content.append(langs, texts);

    const actions = document.createElement('div');
    actions.className = 'history-actions';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'secondary-btn';
    loadBtn.textContent = 'Load';
    loadBtn.addEventListener('click', () => {
      if (getLang(item.sourceLang)) el.sourceLang.value = item.sourceLang;
      if (getLang(item.targetLang) && item.targetLang !== 'auto') el.targetLang.value = item.targetLang;
      el.sourceText.value = item.sourceText;
      el.translatedText.value = item.translatedText;
      el.detectedPill.hidden = true;
      el.translationMeta.textContent = 'From history';
      clearError();
      updateCharCount();
      applyTextDirectionAndLang();
      persistLanguagePair();
      el.sourceText.focus();
      setStatus('Loaded translation from history.');
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'subtle-btn';
    delBtn.setAttribute('aria-label', 'Remove item from history');
    delBtn.textContent = 'Remove';
    delBtn.addEventListener('click', () => {
      history = history.filter((entry) => entry.id !== item.id);
      saveJSON(STORAGE_KEYS.history, history);
      renderHistory();
    });

    actions.append(loadBtn, delBtn);
    li.append(content, actions);
    el.historyList.append(li);
  }
}

/* Copy button (Invoker Commands with click fallback + VoiceOver dedup + legacyCopy fallback) */
function legacyCopy(text) {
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
}

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');

  let message = ok ? 'Copied' : 'Copy failed';
  if (message === lastCopyMessage) message += '\u00A0';
  lastCopyMessage = message;

  if (tip) tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  if (tip) requestAnimationFrame(() => (tip.textContent = message));

  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (tip) tip.textContent = '';
    }, 2000),
  );
}

async function copyFromTarget(button, target) {
  if (!target) return;
  const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
  if (!text) {
    setStatus('Nothing to copy yet.');
    return;
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!legacyCopy(text)) {
      throw new Error('Copy failed');
    }
    reportCopy(button, true);
  } catch {
    if (legacyCopy(text)) {
      reportCopy(button, true);
    } else {
      reportCopy(button, false);
    }
  }
}

document.addEventListener(
  'command',
  (event) => {
    if (event.command === '--copy') {
      copyFromTarget(event.source, event.target);
    }
  },
  true,
);

if (!('CommandEvent' in window)) {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute('commandfor'));
    if (target) copyFromTarget(button, target);
  });
}

/* Text-to-Speech via Web Speech API */
function refreshVoices() {
  if ('speechSynthesis' in window) {
    availableVoices = window.speechSynthesis.getVoices();
  }
}

if ('speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
}

function resetSpeechButtons() {
  for (const btn of [el.speakSourceBtn, el.speakTargetBtn]) {
    btn.setAttribute('aria-pressed', 'false');
    btn.querySelector('.speak-label').textContent = 'Listen';
  }
  activeSpeechButton = null;
}

function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  resetSpeechButtons();
}

function pickVoice(bcp47) {
  if (!availableVoices.length) refreshVoices();
  const exact = availableVoices.find((v) => v.lang.toLowerCase() === bcp47.toLowerCase());
  if (exact) return exact;
  const prefix = bcp47.split('-')[0].toLowerCase();
  return availableVoices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null;
}

function speakText(text, langCode, button) {
  if (!('speechSynthesis' in window)) {
    showError('Text-to-speech is not supported in this browser.');
    return;
  }

  if (activeSpeechButton === button && window.speechSynthesis.speaking) {
    stopSpeech();
    setStatus('Playback stopped.');
    return;
  }

  const trimmed = text.trim();
  if (!trimmed) {
    setStatus('Enter or translate text before listening.');
    return;
  }

  stopSpeech();
  clearError();

  const langObj = getLang(langCode === 'auto' ? lastDetectedCode || 'en' : langCode);
  const bcp47 = langObj?.bcp47 || 'en-US';
  const utterance = new SpeechSynthesisUtterance(trimmed);
  utterance.lang = bcp47;
  utterance.rate = Number(settings.speechRate) || 1;

  const voice = pickVoice(bcp47);
  if (voice) utterance.voice = voice;

  utterance.addEventListener('start', () => {
    activeSpeechButton = button;
    button.setAttribute('aria-pressed', 'true');
    button.querySelector('.speak-label').textContent = 'Stop';
    setStatus(`Playing ${getLangName(langObj?.code || 'en')} audio.`);
  });

  utterance.addEventListener('end', () => {
    if (activeSpeechButton === button) resetSpeechButtons();
  });

  utterance.addEventListener('error', (e) => {
    if (e.error !== 'interrupted' && e.error !== 'canceled') {
      showError('Could not play audio for this language on your device.');
    }
    resetSpeechButtons();
  });

  window.speechSynthesis.speak(utterance);
}

/* Theme (3-state in Settings dialog) */
function getStoredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system';
  }
}

function applyTheme(theme) {
  try {
    if (theme === 'light' || theme === 'dark') {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
      el.colorSchemeMeta.content = theme;
    } else {
      localStorage.removeItem(STORAGE_KEYS.theme);
      el.colorSchemeMeta.content = 'light dark';
    }
  } catch {
    el.colorSchemeMeta.content = theme === 'light' || theme === 'dark' ? theme : 'light dark';
  }
}

function updateSystemThemeLabel() {
  const current = colorSchemeMedia.matches ? 'dark' : 'light';
  el.themeSystemLabel.textContent = `System (${current})`;
}

colorSchemeMedia.addEventListener('change', updateSystemThemeLabel);
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEYS.theme) {
    el.colorSchemeMeta.content =
      event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'light dark';
  }
});

/* Settings Dialog */
function syncProviderConfigVisibility() {
  const selected = el.settingsForm.elements.provider.value;
  el.googleConfig.hidden = selected !== 'google';
  el.microsoftConfig.hidden = selected !== 'microsoft';
}

function hydrateSettingsForm() {
  el.settingsForm.elements.provider.value = settings.provider;
  el.googleApiKey.value = settings.googleApiKey;
  el.microsoftApiKey.value = settings.microsoftApiKey;
  el.microsoftRegion.value = settings.microsoftRegion;
  el.autoTranslateToggle.checked = Boolean(settings.autoTranslate);
  el.speechRate.value = String(settings.speechRate);
  el.speechRateOutput.textContent = `${Number(settings.speechRate).toFixed(1)}×`;
  el.settingsForm.elements.theme.value = getStoredTheme();
  updateSystemThemeLabel();
  syncProviderConfigVisibility();
}

el.settingsForm.querySelectorAll('input[name="provider"]').forEach((r) => {
  r.addEventListener('change', syncProviderConfigVisibility);
});

el.speechRate.addEventListener('input', () => {
  el.speechRateOutput.textContent = `${Number(el.speechRate.value).toFixed(1)}×`;
});

el.openSettingsBtn.addEventListener('click', () => {
  hydrateSettingsForm();
  // Fallback when Invoker Commands aren't natively supported
  if (!('commandForElement' in HTMLButtonElement.prototype) && !el.settingsDialog.open) {
    el.settingsDialog.showModal();
  }
});

el.settingsDialog.addEventListener('close', () => {
  const action = el.settingsDialog.returnValue;
  el.settingsDialog.returnValue = '';

  if (action !== 'save') return;

  settings = {
    provider: el.settingsForm.elements.provider.value,
    googleApiKey: el.googleApiKey.value.trim(),
    microsoftApiKey: el.microsoftApiKey.value.trim(),
    microsoftRegion: el.microsoftRegion.value.trim() || 'global',
    autoTranslate: el.autoTranslateToggle.checked,
    speechRate: Number(el.speechRate.value) || 1,
  };

  saveJSON(STORAGE_KEYS.settings, settings);
  applyTheme(el.settingsForm.elements.theme.value);
  updateProviderBadge();
  setStatus(`Settings saved (${PROVIDER_LABELS[settings.provider]}).`);
});

// Fallback light-dismiss for browsers without <dialog closedby="any">
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (event, dialog) => {
    const r = dialog.getBoundingClientRect();
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
  };
  let pressedOutside = false;
  el.settingsDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, el.settingsDialog);
  });
  el.settingsDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, el.settingsDialog)) {
      el.settingsDialog.close();
    }
  });
}

/* Swap languages */
function swapLanguages() {
  const currentSource = el.sourceLang.value;
  const currentTarget = el.targetLang.value;
  const resolvedSource = currentSource === 'auto' ? lastDetectedCode || 'en' : currentSource;

  if (!getLang(resolvedSource) || resolvedSource === 'auto') {
    setStatus('Select a source language before swapping.');
    return;
  }

  el.sourceLang.value = currentTarget;
  el.targetLang.value = resolvedSource;

  const currentTranslated = el.translatedText.value;
  if (currentTranslated.trim()) {
    el.sourceText.value = currentTranslated;
    el.translatedText.value = '';
    el.detectedPill.hidden = true;
    el.translationMeta.textContent = '';
    updateCharCount();
    applyTextDirectionAndLang();
    persistLanguagePair();
    runTranslation();
  } else {
    applyTextDirectionAndLang();
    persistLanguagePair();
  }
}

/* Event wiring */
el.form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearTimeout(autoTranslateTimer);
  runTranslation();
});

// IME-safe Enter-to-translate (with Safari timestamp fallback)
el.sourceText.addEventListener('compositionend', (event) => {
  lastCompositionEndAt = event.timeStamp;
});

el.sourceText.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    if (event.isComposing || event.keyCode === 229) return;
    if (lastCompositionEndAt !== null && Math.abs(event.timeStamp - lastCompositionEndAt) < 50) return;
    el.form.requestSubmit();
  }
});

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 's') {
    event.preventDefault();
    swapLanguages();
  }
});

el.sourceText.addEventListener('input', () => {
  updateCharCount();
  if (el.errorBanner.hidden === false && el.sourceText.value.trim()) {
    clearError();
  }
  if (!el.sourceText.value.trim()) {
    el.translatedText.value = '';
    el.detectedPill.hidden = true;
    el.translationMeta.textContent = '';
    clearTimeout(autoTranslateTimer);
    return;
  }

  if (settings.autoTranslate) {
    clearTimeout(autoTranslateTimer);
    autoTranslateTimer = setTimeout(() => {
      runTranslation();
    }, 650);
  }
});

el.sourceLang.addEventListener('change', () => {
  lastDetectedCode = null;
  el.detectedPill.hidden = true;
  applyTextDirectionAndLang();
  persistLanguagePair();
});

el.targetLang.addEventListener('change', () => {
  applyTextDirectionAndLang();
  persistLanguagePair();
});

el.swapBtn.addEventListener('click', swapLanguages);

el.clearBtn.addEventListener('click', () => {
  stopSpeech();
  clearTimeout(autoTranslateTimer);
  el.sourceText.value = '';
  el.translatedText.value = '';
  el.detectedPill.hidden = true;
  el.translationMeta.textContent = '';
  clearError();
  updateCharCount();
  el.sourceText.focus();
  setStatus('Cleared text.');
});

el.pasteBtn.addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (!text) {
      setStatus('Clipboard is empty.');
      return;
    }
    el.sourceText.value = text.slice(0, el.sourceText.maxLength);
    updateCharCount();
    clearError();
    el.sourceText.focus();
    setStatus('Pasted text from clipboard.');
    if (settings.autoTranslate) runTranslation();
  } catch {
    showError('Clipboard access was blocked. Use Ctrl+V (or Cmd+V) to paste directly.');
  }
});

el.speakSourceBtn.addEventListener('click', () => {
  speakText(el.sourceText.value, el.sourceLang.value, el.speakSourceBtn);
});

el.speakTargetBtn.addEventListener('click', () => {
  speakText(el.translatedText.value, el.targetLang.value, el.speakTargetBtn);
});

el.form.querySelectorAll('.chip-btn').forEach((chip) => {
  chip.addEventListener('click', () => {
    el.sourceText.value = chip.dataset.phrase || '';
    updateCharCount();
    clearError();
    runTranslation();
  });
});

el.historyScrollBtn.addEventListener('click', () => {
  el.historySection.scrollIntoView({ behavior: 'smooth' });
});

el.clearHistoryBtn.addEventListener('click', () => {
  history = [];
  saveJSON(STORAGE_KEYS.history, history);
  renderHistory();
  setStatus('Translation history cleared.');
});

/* Initialize */
populateLanguages();
updateCharCount();
updateProviderBadge();
updateSystemThemeLabel();
renderHistory();

# LinguaFlow — Language Translation Tool

A clean, responsive, zero-dependency web application for translating text across **33 languages** (plus automatic source-language detection). Built with vanilla HTML5, CSS3, and ES modules, it works out of the box with the free **MyMemory Translation API** and supports optional **Google Cloud Translate API v2** and **Microsoft Translator API v3** integration.

---

## Table of Contents

- [Features](#features)
- [Supported Languages](#supported-languages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuring Translation APIs](#configuring-translation-apis)
- [Usage & Keyboard Shortcuts](#usage--keyboard-shortcuts)
- [Accessibility & Privacy](#accessibility--privacy)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)

---

## Features

- **Instant Language Translation**: Translate up to **2,500 characters** per request across 33 languages with optional source auto-detection.
- **Multi-Provider API Support**:
  - **MyMemory Translation API** *(default)* — works immediately with no API key and automatically splits text longer than 450 characters into chunks to respect query limits.
  - **Google Cloud Translate API v2** *(optional)* — configurable directly in Settings.
  - **Microsoft Translator API v3** *(optional)* — configurable in Settings with Azure key and region.
- **One-Click Copy**: Copy source or translated text to the clipboard with visual icon feedback, screen-reader status confirmation, and a fallback for restricted browser contexts.
- **Text-to-Speech (TTS)**: Listen to both source and translated text via the browser's built-in **Web Speech API**, with a configurable playback speed (`0.5×` to `1.6×`) and play/stop toggle.
- **Language Swap & Quick Actions**: Swap source and target languages (carrying the translated text back into the input), paste from clipboard, clear text, or try built-in sample phrases.
- **Optional Auto-Translate**: Toggle debounced translation (`650 ms` pause after typing) inside Settings.
- **Recent Translations History**: Automatically stores the latest **15** translations in `localStorage` so you can reload or remove entries anytime.
- **Request Cancellation**: Uses `AbortController` so rapid re-submissions never allow stale responses to overwrite newer translations.
- **Responsive Light / Dark Theme**: Follows your OS preference by default, with a 3-state override (**System**, **Light**, **Dark**) in Settings.

---

## Supported Languages

Includes **33 languages** plus **Detect language** for source text:

- **Indic**: Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Urdu *(RTL)*
- **European**: English, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Russian, Ukrainian, Swedish, Greek, Turkish
- **East & Southeast Asian**: Chinese Simplified, Chinese Traditional, Japanese, Korean, Vietnamese, Thai, Indonesian
- **Middle Eastern (RTL)**: Arabic, Hebrew, Persian *(plus Urdu)*

When an RTL language is selected, the input/output panes automatically switch `dir="rtl"` and update their `lang` attribute for proper rendering, spellcheck, and pronunciation.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Markup | Semantic HTML5, native `<dialog>`, Invoker Commands (`command` / `commandfor`) |
| Styling | Modern CSS3 (`color-scheme`, `light-dark()`, CSS Grid/Flexbox, logical properties) |
| Logic | Vanilla JavaScript (ES Modules), `fetch`, `AbortController`, `localStorage` |
| Translation APIs | MyMemory REST API (default), Google Cloud Translate v2, Microsoft Translator v3 |
| Speech | Web Speech API (`window.speechSynthesis`) |
| Clipboard | Async Clipboard API (`navigator.clipboard`) with graceful fallback |

No bundler, framework, or `npm install` step is required.

---

## Project Structure

```text
.
├── index.html   # Semantic UI layout, translator workbench, history, and Settings dialog
├── styles.css   # Light/dark theme tokens, responsive dual-pane layout, and accessibility styles
├── app.js       # Language metadata, API providers, TTS, clipboard, history, and event handlers
├── README.md    # Project documentation
└── .gitignore   # Ignores local secrets and OS/editor files
```

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, or Safari)
- An active internet connection (for live translation API calls)
- Any simple local HTTP server (required because the app uses ES modules and the Clipboard API)

### 1. Clone the Repository

```bash
git clone https://github.com/varunesz/codealpha_language-translation.git
cd codealpha_language-translation
```

### 2. Run Locally

Choose any one of the following options:

**Option A — Python**
```bash
python -m http.server 8000
```

**Option B — Node.js**
```bash
npx serve .
```

**Option C — VS Code**
1. Install the **Live Server** extension.
2. Right-click `index.html` and choose **Open with Live Server**.

### 3. Open in Browser

If using Python, open:

```text
http://localhost:8000
```

*(If using `npx serve` or Live Server, open the local URL printed in the terminal or editor.)*

---

## Configuring Translation APIs

By default, LinguaFlow uses **MyMemory Translation API** so it works immediately after launch. To switch providers:

1. Click **Settings** in the top-right header.
2. Choose your preferred provider.
3. Enter the required credentials:

| Provider | Required Fields | Notes |
| :--- | :--- | :--- |
| **MyMemory** *(default)* | None | Free public API; supports long text via automatic chunking |
| **Google Cloud Translate v2** | API Key | Enable Cloud Translation API in Google Cloud Console and restrict the key to your domain |
| **Microsoft Translator v3** | Azure Key + Region *(e.g., `eastus`, `global`)* | Created under Azure AI Translator in the Azure Portal |

4. Click **Save settings**.

> **Security Note**: API keys entered in Settings are stored strictly in your browser's `localStorage` and are never written to source files or version control. For public production deployments, route paid API requests through a backend proxy so keys are not exposed to clients.

---

## Usage & Keyboard Shortcuts

| Action | Control / Shortcut |
| :--- | :--- |
| Translate text | Click **Translate** or press `Enter` *(IME-safe)* |
| Insert a new line | `Shift` + `Enter` |
| Swap languages & text | Click the swap button or press `Ctrl` + `Shift` + `S` *(macOS: `Cmd` + `Shift` + `S`)* |
| Listen / Stop audio | Click **Listen** (toggles to **Stop** while speaking) |
| Copy text | Click **Copy** in either pane |
| Paste text | Click **Paste** or use `Ctrl` + `V` / `Cmd` + `V` |
| Load a previous result | Scroll to **Recent translations** and click **Load** |

---

## Accessibility & Privacy

- **Keyboard & Screen-Reader Friendly**: Built with semantic landmarks, explicit `<label>` associations, visible `:focus-visible` outlines, a skip link, live status announcements (`role="status"` / `role="alert"`), and a native modal `<dialog>`.
- **IME-Safe Input**: Prevents accidental submission while composing characters in Japanese, Chinese, Korean, or Indic Input Method Editors.
- **Reduced Motion**: Respects `prefers-reduced-motion: reduce`.
- **Client-Side Storage**: Language choices, preferences, API keys, and recent history stay only in your browser's `localStorage` (`linguaflow.*` and `color-scheme`). Text is sent only to the translation provider you select.

---

## Troubleshooting

- **"Network error" or failed request**: Verify your internet connection and check that you are not offline or behind a restrictive firewall. If using Google or Microsoft, double-check your API key, billing/quota status, and region.
- **No sound or wrong accent in Text-to-Speech**: Available voices depend on your operating system and browser. Install the relevant language voice pack in your OS settings if a language isn't spoken.
- **Paste button blocked**: Some browsers require explicit permission for `clipboard.readText()`. Use `Ctrl` + `V` (`Cmd` + `V` on macOS) directly inside the input box.
- **MyMemory rate limit reached**: MyMemory applies daily limits to anonymous requests. Wait for the quota to reset, or switch to a Google Cloud Translate or Microsoft Translator key in **Settings**.
- **Opening `index.html` directly (`file://`) doesn't work**: Always serve the folder via `http://localhost` so ES modules and Clipboard APIs run in a valid origin.

---

## Future Improvements

- Optional backend proxy for securely hosting paid API keys in production
- Speech-to-text microphone input via Web Speech Recognition
- Export translation history as `.txt` or `.json`
- Transliteration / pronunciation guide for non-Latin scripts

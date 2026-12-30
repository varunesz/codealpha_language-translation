# LinguaFlow — Language Translation Tool

A clean, responsive web-based language translation tool built with vanilla HTML, CSS, and JavaScript.

## Features

- **Source & target language selection** across 30+ languages (including auto-detect for source text, Indic languages, East Asian languages, and RTL languages such as Arabic, Hebrew, Persian, and Urdu).
- **Live translation API integration**:
  - **MyMemory Translation API** (default) — works immediately with no API key required, including automatic chunking for longer text.
  - **Google Cloud Translate API v2** (optional) — configurable in **Settings**.
  - **Microsoft Translator API v3** (optional) — configurable in **Settings** with Azure key and region.
- **Usability extras**:
  - One-click **Copy** button for both source and translated text with visual and screen-reader confirmation.
  - **Text-to-Speech** playback via the browser's Web Speech API with adjustable speed.
  - **Swap languages** (`Ctrl+Shift+S`), **Paste**, **Clear**, and sample phrases.
  - **IME-safe `Enter` to translate** (`Shift+Enter` for a new line).
  - Optional **auto-translate** after pausing typing.
  - **Recent translations history** stored locally in your browser.
  - **System / Light / Dark** appearance modes in **Settings**.

## Getting Started

Because the app uses ES modules (`<script type="module">`) and the Clipboard API, serve it over HTTP on `localhost`:

```powershell
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Switching to Google Translate or Microsoft Translator

1. Open **Settings** in the top-right header.
2. Select **Google Cloud Translate API v2** or **Microsoft Translator API v3**.
3. Enter your API key (and Azure region for Microsoft Translator).
4. Click **Save settings**.

> Keys entered in Settings are stored only in your browser's `localStorage` and are never committed to source control. For production deployments, proxy API requests through a backend server so API keys are not exposed in the client.

## Linking GitHub Safely

Never hardcode or commit Personal Access Tokens to the repository. To push this project to GitHub:

```powershell
git init
git add .
git commit -m "Initial commit: Language Translation Tool"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

When prompted for credentials, authenticate with **Git Credential Manager**, GitHub CLI (`gh auth login`), or a scoped token provided securely via your credential helper.

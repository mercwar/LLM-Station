# 🌌 LLM-Station • Directory & Session Memory Hub

**LLM-Station** is a fast, offline-ready, single-page web interface for browsing, filtering, launching, and tracking **422+ Large Language Model UIs, desktop clients, local runtimes, coding agents, and RAG platforms**.

Designed with a widescreen, translucent gunmetal-and-gold HUD aesthetic over a cosmic backdrop, it turns a massive static directory into an interactive personal workbench with built-in session memory.

---

## ✨ Key Features

* **422+ Curated Tools & Frontends:** Covers local desktop clients (`LM Studio`, `Jan`, `GPT4All`), self-hosted web UIs (`Open WebUI`, `LibreChat`, `LobeChat`), inference engines (`Ollama`, `llama.cpp`, `vLLM`), coding agents, and directories.
* **Real-Time Search & Multi-Facet Filtering:** Filter instantly by category, quick-access pills (`Core UIs`, `Directories & Feeds`, `Runtimes & Agents`), favorites, or entries with active notes.
* **Persistent Session Memory (Zero Backend):** Automatically saves your **Favorites**, **Experience Notes**, **Current Tasks**, and **Status Tags** (`Active`, `Tested`, `Bookmark`) directly to browser cookies (with automatic chunking) and mirrors them to `localStorage`.
* **Inspector & Popup Launcher:** Click any card to inspect its catalog summary, launch it in a dedicated popup window (bypassing `X-Frame-Options` iframe blocks), or log benchmark notes.
* **Portable JSON Backup & Restore:** Export or import your entire favorites and session notes state with one click.
* **100% Full-Width Responsive Flexbox UI:** Stretches edge-to-edge across widescreen monitors with translucent glass panels and high-contrast text backing.

---

## 📁 Project Structure

```text
llm-station/
├── index.html       # Main widescreen HTML shell & Inspector Modal
├── style1.css       # Core theme variables, cosmic backdrop (pllmb.jpg) & scrollbars
├── styel2.css       # Full-width flex layout, translucent cards, pills & modal styles
├── catalog.js       # Embedded 422-entry LLM catalog & cookie/session state engine
├── pllmb.jpg        # Full-bleed space background image
└── README.md        # Project documentation
```

---

## 🚀 Quick Start

1. **Clone or Download** this repository into a local folder.
2. Ensure `pllmb.jpg`, `style1.css`, `styel2.css`, `catalog.js`, and `index.html` are in the same directory.
3. **Open `index.html`** directly in any modern browser (Chrome, Edge, Firefox, Brave)—no build step, Node.js server, or Docker container required.

*(Optional)* To serve it locally via Python or VS Code Live Server:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080` in your browser.

---

## 🛠️ Customization

* **Swap the Background:** Replace `pllmb.jpg` with your own image or update the `url('pllmb.jpg')` path inside `style1.css`.
* **Adjust Card Transparency:** Edit `--glass-card` and `--text-paint` inside `:root` in `style1.css` to make the catalog cards more or less transparent.
* **Add New Tools:** Append new objects to the catalog array inside `catalog.js` with `id`, `name`, `category`, `url`, and `summary` fields.

---

## 📄 License

Open-source and free to use, modify, and self-host.
# 🌌 LLM-Station • Directory & Session Memory Hub

LLM-Station is a fast, offline-ready directory and workbench for 422+ LLM UIs, desktop clients, runtimes, and AI agents. Featuring a translucent gunmetal-and-gold HUD, real-time search, popup launcher, and cookie-backed session memory to save favorites, notes, and workflow statuses with zero backend required.

---

## ✨ Key Features

* **422+ Curated Tools & Frontends:** Browse local desktop clients (`LM Studio`, `Jan`, `GPT4All`), self-hosted web UIs (`Open WebUI`, `LibreChat`, `LobeChat`), inference engines (`Ollama`, `llama.cpp`, `vLLM`), coding agents, and RAG tools.
* **Real-Time Search & Multi-Facet Filtering:** Filter instantly by category, quick-access ecosystem pills (`Core UIs`, `Directories & Feeds`, `Runtimes & Agents`), favorites, or active notes.
* **Persistent Session Memory (Zero Backend):** Automatically saves **Favorites**, **Experience Notes**, **Current Tasks**, and **Status Tags** (`Active`, `Tested`, `Bookmark`) directly to browser cookies (with automatic chunking) and mirrors them to `localStorage`.
* **Inspector & Popup Launcher:** Inspect catalog summaries, launch external interfaces in dedicated popup windows (bypassing `X-Frame-Options` iframe restrictions), and log benchmark notes on the fly.
* **Portable JSON Backup & Restore:** Export or import your entire favorites and session notes state across machines in one click.
* **100% Full-Width Responsive Flexbox UI:** Stretches edge-to-edge across widescreen monitors with translucent glass panels and high-contrast dark text backing.

---

## 📁 Project Structure

```text
llm-station/
├── index.html       # Widescreen HTML shell, header controls & Inspector Modal
├── style1.css       # Core theme variables, cosmic backdrop (pllmb.jpg) & scrollbars
├── styel2.css       # Full-width flex layout, translucent cards, pills & modal styles
├── catalog.js       # Embedded 422-entry LLM catalog & cookie/session state engine
├── favicon.png      # Gold 4-grid HUD favicon
├── pllmb.jpg        # Full-bleed space background image
└── README.md        # Project documentation
```

---

## 🚀 Quick Start

1. **Clone or Download** this repository to your local machine.
2. Ensure `index.html`, `style1.css`, `styel2.css`, `catalog.js`, `favicon.png`, and `pllmb.jpg` are in the same folder.
3. **Open `index.html`** directly in Chrome, Edge, Firefox, or Brave—no Node.js server, build step, or Docker container required.

*(Optional)* Serve locally via Python:
```bash
python -m http.server 8080
```
Then navigate to `http://localhost:8080`.

---

## 🛠️ Customization

* **Background Image:** Replace `pllmb.jpg` with your own artwork or update `url('pllmb.jpg')` inside `style1.css`.
* **Glass Transparency:** Adjust `--glass-card` and `--text-paint` in `:root` inside `style1.css` to fine-tune card opacity.
* **Add New Entries:** Append objects (`id`, `name`, `category`, `url`, `summary`) to the catalog array in `catalog.js`.

---

## 📄 License

Open-source and free to use, modify, and self-host.

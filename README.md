# ⚡ Vue 3 Chrome Extension (Side Panel + Vite)

A modern Chrome Extension template built with Vue 3, Vite, and Manifest V3 — featuring Chrome's new Side Panel API 🚀.

Use this template to quickly build productivity tools, chat assistants, or any persistent sidebar UI inside Chrome.

## ✨ Features

- 🧱 **Vue 3 + Vite** — Fast development, hot reload, and modern tooling
- 🧩 **Manifest V3** — Compatible with the latest Chrome extension APIs
- 🪟 **Side Panel Support** — Uses Chrome's side_panel API (Chrome 114+)
- ⚙️ **Background + Content Scripts** — Extend page behavior easily
- 📦 **Simple Build System** — Vite bundles everything correctly for MV3
- 🎨 **Fully Customizable** — Tailwind / Pinia / Vue Router ready

## 🏁 Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/pradeepsinghjaroliya/sample-vue3-chrome-extension.git
cd sample-vue3-chrome-extension
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run in development mode

```bash
npm run dev
```

> **⚠️ Note:** Chrome extensions don't support HMR (hot reload) directly.
> Use `npm run dev` for fast rebuilding while testing manually.

### 4. Build for Chrome

```bash
npm run build
```

The compiled extension will be generated in the `/dist` folder.

## 🧩 Load into Chrome

1. Open `chrome://extensions/`
2. Enable **Developer Mode** (top right)
3. Click **Load unpacked**
4. Select your project's `/dist` folder

You should now see your Vue 3 sidebar appear in Chrome's sidebar menu or when you click the extension icon.

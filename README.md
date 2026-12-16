# Ixmiqora Palette

> A professional, **offline-first** color palette designer that runs entirely in your browser.
> SQLite-backed, WCAG-aware, keyboard-friendly, installable as a PWA — and now runnable on a
> localhost dev server via Vite.

Ixmiqora Palette is for designers and developers who want to assemble, evaluate, and export color
systems without a server, an account, or a cloud. Everything you create lives in your browser;
nothing is uploaded anywhere. The application is fully air-gapped from the first load — every
runtime library (sql.js + WebAssembly, SortableJS, html2canvas, Font Awesome, the Inter and
JetBrains Mono fonts) is vendored locally under `vendor/`, so the app runs on a machine that
has never touched the internet.

This repository is the canonical source. It supersedes the earlier "Ixmiqora Palette contributors"
attribution: the project is maintained by **Kavin Eksith** (@kavineksith).

---

## Table of contents

- [Features](#features)
- [Quick start](#quick-start)
- [Using Ixmiqora Palette](#using-ixmiqora-palette)
- [Architecture](#architecture)
- [Data, privacy & offline](#data-privacy--offline)
- [Testing](#testing)
- [Install as a PWA](#install-as-a-pwa)
- [Accessibility](#accessibility)
- [Brand assets](#brand-assets)
- [Limitations](#limitations)
- [License](#license)
- [Contributing](#contributing)

---

## Features

**Palette management**
- Projects → palettes → colors hierarchy, with drag-to-reorder projects and palettes.
- Up to 64 colors per palette; per-color custom names that migrate correctly when a color is edited.
- Full undo/redo that restores colors **and their names together** (not just the hex values).
- Custom labels/tags to organize palettes; filter the sidebar by label.
- Export the whole workspace to a JSON backup; merge a backup back in (uuid-keyed, never duplicates or deletes).

**Color engineering**
- Live contrast checking against WCAG 2.1: text ≥ 7:1, primary ≥ 4.5:1, accent ≥ 3:1 on the background.
- Auto role assignment (`background / surface / primary / accent / text`) from any set of colors.
- Harmony generators: complementary, split-complementary, analogous, triadic, tetradic, monochrome.
- `60·30·10` rule application and balance visualization.
- Color-vision-deficiency simulation (protanopia, deuteranopia, tritanopia).
- Format conversion across HEX, RGB, RGBA, HSL, and the nearest Tailwind token.
- A natural-language **Smart Suggest** engine ("calm fintech app, trust me") that maps mood + industry to palettes.

**UX & resilience**
- **Fully air-gapped from the first load** — every library is vendored locally; no CDN request is ever made.
- **GDPR/CCPA-style consent with anonymous mode** — nothing is stored until you choose. "Essential only" keeps everything in memory and clears it on tab close; granular categories (preferences / persistent storage) are opt-in and revocable anytime.
- **Image → palette, fully local** — pick a palette from an image; the image is decoded in your browser, never uploaded or stored, and discarded after extracting the colors.
- **Runtime integrity self-check** — on load the app verifies its own script hashes against a built-in manifest and refuses to run if they mismatch (tamper detection).
- **Stale-tab and storage-full detection** — if another tab changes the data, or storage fails, you are warned before any work is lost.
- Installable as a PWA; works offline after the first load.

---

## Quick start

### Run on a localhost dev server (recommended)

Ixmiqora Palette ships with a **Vite** dev-server configuration so you can run it the modern way —
served over `http://localhost`, never from `file://` (service workers and strict CSP require a
real origin).

```bash
git clone https://github.com/kavineksith/ixmiqora-palette.git
cd ixmiqora-palette
npm install          # installs Vite (+ the sql.js devDependency used by tests)
npm run dev          # → http://localhost:3000  (HMR dev server)
```

To produce a deployable **app image** (a self-contained `dist/` folder you can drop behind any
static web server):

```bash
npm run build        # → dist/   (static app image)
npm run preview      # serve dist/ on :3000 to verify it
```

> The source itself has **no build step** — `js/`, `css/`, `vendor/` and `index.html` are the
> running application. Vite only serves and copies them; it never transforms your code.

### Run without Node (any static file server)

Because the app is a finished static bundle, you can also serve the project root with any tool:

```bash
python3 -m http.server 3000
# or: npx serve . -l 3000
```

Then open `http://localhost:3000`. See [HOSTING.md](HOSTING.md) for production nginx/Caddy configs.

---

## Using Ixmiqora Palette

1. **Consent** — on first launch you choose your privacy level. "Essential only" stores nothing;
   opt into *Preferences* and *Persistent storage* to keep your work across reloads.
2. **Create a project** — the sidebar lists projects; click **+ New** or press `Ctrl+K` and type a name.
3. **Build a palette** — add colors manually, pick from the harmony generator, or extract from an image.
4. **Check contrast** — the WCAG badge on each color shows AAA / AA / AA Large against the assigned background.
5. **Export** — download a JSON backup of your whole workspace, or export the current palette as a PNG/Tailwind/SCSS snippet.

Full keyboard shortcuts are documented in the in-app **Wizard** (the wand button).

---

## Architecture

```
ixmiqora-palette/
├── index.html              # single-page shell, strict CSP
├── manifest.json           # PWA manifest (icons, theme, scope)
├── sw.js                   # service worker — offline cache + integrity check
├── css/app.css             # the whole design system (no preprocessor)
├── js/
│   ├── app.js              # entry: wires modules, boots the UI
│   ├── color-engine.js     # ColorEngine — hex/hsl/lab/wcag/harmonies/roles
│   ├── smart-engine.js     # natural-language Smart Suggest
│   ├── image-palette.js    # local image → palette extraction
│   ├── db.js               # SQLite (sql.js) persistence layer, MAX_COLORS=64
│   ├── consent.js          # GDPR/CCPA consent manager (ConsentManager)
│   ├── undo.js             # undo/redo with names restored
│   ├── themes.js  · dragdrop.js · effects.js · export-image.js
│   ├── gradient.js · labels.js · onboarding.js · search.js
│   ├── semantic-data.js · suggest-ui.js · ui.js · integrity.js
├── icons/                  # PWA + favicon icons (branded)
├── logos/                  # horizontal + mark logos (branded)
├── vendor/                 # air-gapped runtime libs (sql.js, SortableJS,
│                           #   html2canvas, Font Awesome, Inter+JetBrains Mono)
├── scripts/                # gen_icons.py, vendor_offline.py (dev tooling)
├── tests/                  # node:test unit tests + browser (Python) E2E
└── vite.config.mjs         # localhost dev server + app-image build
```

The math is all in `js/color-engine.js` (`ColorEngine` static methods) and `js/smart-engine.js`
(`matchQuery`, `analyzePalette`). Persistence is `js/db.js` (`Database` class, sql.js/WebAssembly).
Consent is `js/consent.js` (`ConsentManager`, exported singleton `Consent`). See [API.md](API.md).

---

## Data, privacy & offline

- **No server.** The app is a static bundle; there is no backend to leak to.
- **No network at runtime.** Every asset is vendored; the service worker caches the shell for offline use.
- **Consent-gated storage.** Nothing is written to IndexedDB or localStorage until you choose a privacy level beyond "Essential only". Revoke anytime from the sidebar Privacy button — your data is wiped immediately.
- **Image → palette is ephemeral.** The image you pick is decoded in memory and discarded; it is never stored or uploaded.
- **Integrity self-check.** On boot the app hashes its own scripts and compares against a built-in manifest; a mismatch (tampering) shows a fatal error and the app refuses to run.

Full details: [PRIVACY_POLICY.md](PRIVACY_POLICY.md) · [TERMS_AND_CONDITIONS.md](TERMS_AND_CONDITIONS.md).

---

## Testing

```bash
npm test              # node:test unit tests + db test
npm run test:unit     # engine, consent, image-palette unit tests
npm run test:browser  # real-browser E2E (Python + headless Chromium)
```

The v1.0.0 release passed **47 unit tests + 61 real-browser tests**, with six new regression tests
guarding the hardening-pass fixes. See [CHANGELOG.md](CHANGELOG.md) for the full audit history.

---

## Install as a PWA

1. Open the app in a Chromium-based browser or Firefox.
2. Use the browser's **Install** action (install icon in the address bar, or menu → Install app).
3. The app launches in its own window, works offline, and appears in your application list.

The manifest declares `display: standalone`, a midnight-slate background, an indigo theme color,
and the branded maskable icon set.

---

## Accessibility

Ixmiqora Palette is keyboard-first and WCAG-aware:
- A **skip-to-main** link, full keyboard navigation, and visible focus rings.
- WCAG 2.1 contrast checking is built into the color engine, so the palettes it produces are
  auditable, not just pretty.
- Color-vision-deficiency simulation helps you design for protanopia, deuteranopia and tritanopia.
- `prefers-color-scheme` is honored for the default theme; a manual toggle overrides it.

See [ACCESSIBILITY.md](ACCESSIBILITY.md) for the conformance statement.

---

## Brand assets

The refreshed Ixmiqora Palette identity (icons, logos, favicon, maskable icon) lives in a separate
repository: **[ixmiqora-palette-brand-assets](https://github.com/kavineksith/ixmiqora-palette-brand-assets)**.
The files already vendored under `icons/` and `logos/` in this repo are drawn from that pack.

---

## Limitations

- Up to **64 colors per palette** (a deliberate cap to keep contrast checks fast).
- Image → palette works on images up to ~25 megapixels; larger images are rejected with a clear message.
- The integrity self-check uses SubtleCrypto SHA-256; very old browsers without it will fall back to a warning.
- Service workers require a real origin (`http://` or `https://`), not `file://` — that is why a dev server is recommended.

---

## License

[MIT](LICENSE) © 2026 Kavin Eksith. Ixmiqora Palette is an independent implementation and contains no code
from other palette or design-system libraries. Third-party runtime libraries vendored under
`vendor/` are attributed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Contributing

Pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first; the project is
single-maintainer, so the workflow is fork → branch → PR → review. All participation is governed
by the [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues privately via
[SECURITY.md](SECURITY.md), not in a public issue.

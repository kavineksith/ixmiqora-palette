# Privacy Policy — Ixmiqora Palette

_Effective: 2026-12-07 · Maintainer: Kavin Eksith (@kavineksith)_

Ixmiqora Palette is **offline-first and local-only**. This privacy policy explains what the app
does with your data — which is, by design, very little.

## 1. What we collect

**Nothing.** Ixmiqora Palette has no server, no analytics, no telemetry, and no advertising. It
never sends your palettes, images, settings or usage data anywhere. There is no account and no
identifier that ties you to a remote service.

## 2. What is stored on your device

Storage is **consent-gated**. On first launch you choose a privacy level:

- **Essential only** (the default) — **nothing is stored**. Your work lives in memory and is
  cleared when you close the tab. The app still works fully; you just can't keep work across reloads.
- **Preferences** (opt-in) — theme choice and UI preferences are saved to `localStorage`.
- **Persistent storage** (opt-in) — your projects, palettes and colors are saved to an
  IndexedDB-backed SQLite database (sql.js / WebAssembly).

You can change your choice or revoke consent at any time from the sidebar **Privacy** button.
Revoking **immediately deletes** the data covered by the revoked category.

## 3. Image → palette

When you extract a palette from an image, the image is **decoded in your browser's memory** and
**discarded** immediately after the colors are extracted. The image is never uploaded, never
written to disk, and never leaves your device.

## 4. Cookies

Ixmiqora Palette sets **one functional cookie** (`theme`) so the dark/light preference is applied
before first paint (avoids a flash). It is **not** a tracking cookie, it is **first-party only**,
and it is removed when you revoke the *Preferences* consent category. No third-party cookies are
ever set.

## 5. Your rights (GDPR / CCPA / similar)

Because no data leaves your device, exercising your rights is direct:
- **Access / portability** — use **Export** to download a JSON backup of everything the app stores.
- **Erasure** — revoke consent, or use the Privacy panel's **Delete all** button.
- **Correction** — edit any palette/color in the UI; changes save immediately.

## 6. Children's privacy

Ixmiqora Palette is a general-purpose design tool and is not directed at children under 16. It
collects no personal data from anyone.

## 7. Changes to this policy

Material changes will be noted in [CHANGELOG.md](CHANGELOG.md) and dated above.

## 8. Contact

Open an issue at <https://github.com/kavineksith/ixmiqora-palette/issues>, or use a GitHub security advisory
for privacy-sensitive reports.

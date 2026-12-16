# Contributing to Ixmiqora Palette

Thanks for your interest in improving Ixmiqora Palette. The project is **single-maintainer**
(Kavin Eksith, @kavineksith); pull requests are reviewed as time allows.

## Getting set up

```bash
git clone https://github.com/kavineksith/ixmiqora-palette.git
cd ixmiqora-palette
npm install        # Vite + sql.js (devDependency used by tests)
npm run dev        # http://localhost:3000 — HMR dev server
npm test           # unit + db tests
```

You need **Node.js 20+** (see `.nvmrc`). The browser E2E tests additionally need Python 3 and a
headless Chromium.

## Before you open a pull request

1. **Open an issue first** for anything beyond a small fix, so we can agree on the approach.
2. **Branch from `main`**: `git checkout -b fix/my-bug`.
3. **Keep the app offline-first.** No new runtime network requests, no new CDN dependency. If you
   genuinely need a new third-party library, vendor it locally under `vendor/`, add its license to
   [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), and say why in the PR.
4. **Pass the tests:** `npm test` (and `npm run test:browser` for UI changes).
5. **Update [CHANGELOG.md](CHANGELOG.md)** under an `[Unreleased]` heading.
6. **Don't bump the version** in `package.json` — the maintainer cuts releases.

## Code style

- Vanilla ES modules (`type: module`); no transpiler, no framework.
- 2-space indentation; trailing newline at end of file (see `.editorconfig`).
- Prefer pure functions in the engine modules (`color-engine.js`, `smart-engine.js`) so they stay unit-testable.
- UI code in `app.js`/`ui.js` may touch the DOM; keep it in its own module.

## Commit messages

Use the imperative mood: `Add LAB delta-E to ColorEngine`, not `Added`. Reference issues as
`Fixes #123`.

## Licensing

By contributing you agree your changes are licensed under the project's [MIT license](LICENSE).

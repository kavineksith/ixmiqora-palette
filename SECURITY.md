# Security Policy

## Supported versions

Only the latest release of Ixmiqora Palette receives security fixes. Update to the newest version
before reporting.

## Reporting a vulnerability

**Do not open a public GitHub issue for security problems.** Instead, use GitHub's private
vulnerability reporting: **[Report a vulnerability](
https://github.com/kavineksith/ixmiqora-palette/security/advisories/new)**. You can also email
`security@kavineksith.dev` if you have it.

Please include:
- a description of the issue and its impact,
- the steps to reproduce (a minimal HTML/JS snippet is ideal),
- the browser and OS you tested on, and
- any suggested fix.

You will receive an acknowledgement within 72 hours. Please do not disclose the issue publicly
until a fix is released.

## Threat model

Ixmiqora Palette is **offline-first and fully static**. The realistic threats are:
- **Tampering with the served files** — mitigated by the runtime integrity self-check
  (`js/integrity.js`), which hashes scripts against a built-in manifest and refuses to run on mismatch.
- **Service-worker cache poisoning** — mitigated by a strict Content-Security-Policy and
  same-origin-only `connect-src`.
- **Consent bypass** — mitigated by enforcing consent at **every** write site in `js/db.js`, not
  just in the UI.
- **Path traversal** — N/A (no server); but the Vite dev server and any production reverse proxy
  you add must enforce their own path normalization.

## Disclosure policy

- Coordinated disclosure: we agree a release date, you publish your write-up after the fix is out.
- Credit is given in the [CHANGELOG.md](CHANGELOG.md) entry unless you prefer to remain anonymous.

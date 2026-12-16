// vite.config.mjs — localhost dev server + build for Ixmiqora Palette.
//
// Ixmiqora Palette is a no-build-step PWA: the app runs directly from source
// (vendor/ libs + js/ modules + css/). Vite is used ONLY as the dev server
// and to produce a deployable app image (dist/) — the source code itself is
// never transformed or restructured. See HOSTING.md.
//
//   npm run dev      → http://localhost:3000  (HMR dev server)
//   npm run build    → dist/                  (deployable static app image)
//   npm run preview  → serve dist/ on :3000
import { defineConfig } from "vite";

export default defineConfig({
  root: ".",
  // keep the air-gapped vendor layer as static assets (never pre-bundled)
  publicDir: "public",
  server: {
    port: 3000,
    host: true,
    open: true,
    headers: {
      "Content-Security-Policy":
        "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'",
    },
  },
  build: {
    outDir: "dist",
    // the app is already a finished static bundle; just copy it through
    copyPublicDir: true,
    rollupOptions: {
      input: "index.html",
    },
  },
  optimizeDeps: {
    // vendored as classic <script> globals — never let Vite pre-bundle them
    exclude: [],
  },
});

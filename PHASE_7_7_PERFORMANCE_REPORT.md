# ORQIVON — Phase 7.7 Performance Diagnosis & Targeted Optimization Report

**Date:** 2026-11-27  
**Deployed Baseline URL:** `https://orqivon-studio.vercel.app/`  
**Repository:** `https://github.com/suyashcreates1-byte/-orqivon-studio.git` (`main` @ `14293acfa21519a6fda7474f4cec064056ba4e29`)

---

## 1. Original Lighthouse Baseline (Desktop, Nov 27, 2026)
- **Scores:** Performance `68` · Accessibility `95` · Best Practices `100` · SEO `92` · Agentic Browsing `2/4`
- **Core Metrics:** FCP `0.4s` · LCP `0.4s` · TBT `20,580 ms` · CLS `0` · Speed Index `1.6s`
- **Diagnostics:** Main-thread work `35.0s` · JS execution `1.3s` · `20` long tasks · Forced reflow · `1` non-composited animation · Unused JS `151 KiB` · Render-blocking `230 ms`
- **SEO / A11y / Agentic:** `robots.txt` invalid (`33` errors) · Insufficient text contrast · Non-sequential headings · Identical links · `llms.txt` / ARD manifest

---

## 2. Root Cause Investigation
1. **`TBT = 20,580 ms` & Forced Reflow:**
   - `useScrollReveal.js` attached a `MutationObserver` to `document.body` (`{ childList: true, subtree: true }`) that called `observeAll()` → `el.getBoundingClientRect()` on every `.reveal:not(.visible)` element whenever React or Three.js mutated the DOM.
   - `HeroScene.jsx` ran `frameloop="always"` continuously even when scrolled offscreen or when the browser tab was hidden, with `TubeGeometry(160, 16)` (2,560 triangles per arch × 7 arches) + `MeshPhysicalMaterial` clearcoat shaders.
   - `Process.jsx` read `getBoundingClientRect()` synchronously inside a `scroll` listener without `requestAnimationFrame` batching.
2. **`robots.txt` Invalid (33 errors):**
   - Verified via `Invoke-WebRequest https://orqivon-studio.vercel.app/robots.txt`: Vercel returned `HTTP 200` with `Content-Type: text/html; charset=utf-8` serving `index.html` because `public/robots.txt` did not exist and `vercel.json` rewrote `/robots.txt` to `/index.html`.
3. **Render-Blocking Request (`230 ms`):**
   - `index.html` loaded the Google Fonts stylesheet synchronously via `<link rel="stylesheet">`.
4. **Accessibility (`95`):**
   - `--color-text-dim: #5A5040` on `#0a0800` yielded `~2.56:1` contrast (below WCAG AA `4.5:1`).
   - `Footer.jsx` used `<h4>` column headings directly after `<h2>` in `<main>`, skipping `<h3>`.
   - `Work.jsx` used identical visible link text (`View Concept` / `Discuss this concept`) across different project destinations without `aria-label` differentiation.

---

## 3. Long-Task Analysis
- **Total JS execution:** `1.3s` vs **Main-thread work:** `35.0s` / **TBT:** `20,580 ms`.
- The gap between `1.3s` JS execution and `35.0s` main-thread work indicates continuous frame-level rendering/style/layout work during Lighthouse's quiet-window measurement:
  1. **Continuous WebGL / R3F `useFrame` ticks (`HeroScene.jsx`)**: 60fps `InstancedMesh` matrix updates + 7 arch rotations + `CameraRig` updates, never pausing when offscreen or hidden.
  2. **`MutationObserver` on `document.body` (`useScrollReveal.js`)**: Triggered synchronous `getBoundingClientRect()` layout reads during initial hydration/Three.js canvas mount.
  3. **Synchronous scroll handler (`Process.jsx`)**: Unthrottled `getBoundingClientRect()` + `transform` write on scroll.

---

## 4. Three.js Findings
- Preserved the complete Recursive Gateway design (`7` champagne-gold arches, `Connectors`, `GoldLeafShards`, `Sparkles`, three-point lighting, mouse parallax, and `reducedMotion`).
- Added `IntersectionObserver` (`inView`) and `document.visibilitychange` (`tabVisible`) tracking to toggle `<Canvas frameloop={shouldAnimate ? 'always' : 'demand'}>`, pausing continuous rendering when offscreen or hidden.
- Reduced `TubeGeometry` segments from `(160, 16)` to `(96, 12)` (~55% fewer triangles per arch) with identical visual smoothness.
- Added `powerPreference: 'high-performance'` on WebGL context.

---

## 5. Forced-Reflow Findings
- Removed the global `document.body` `MutationObserver` and initial `getBoundingClientRect()` loop in `useScrollReveal.js`, relying directly on asynchronous `IntersectionObserver` (plus a scoped `#work` observer for project filter switches).
- Batched `Process.jsx` scroll progress `getBoundingClientRect()` + `scaleY()` updates inside `requestAnimationFrame`.

---

## 6. Bundle Analysis
- `npm run build` outputs:
  - `index.js`: `53.44 kB` (`14.87 kB` gzip)
  - `HeroScene.js`: `5.95 kB` (`2.32 kB` gzip)
  - `AurellePage.js`: `28.03 kB` (`8.28 kB` gzip) — lazy-loaded
  - `SynoraPage.js`: `41.25 kB` (`11.05 kB` gzip) — lazy-loaded
  - `react-vendor.js`: `221.89 kB` (`69.27 kB` gzip)
  - `three-vendor.js`: `918.96 kB` (`242.91 kB` gzip)
- Verified `framer-motion` and `gsap` in `package.json` are **not** imported anywhere in `src/` (already tree-shaken out of `dist/`). The `151 KiB` unused JS reported by Lighthouse comes primarily from `three-vendor` (Three.js + R3F + Drei modules loaded for `HeroScene`).

---

## 7. SEO Findings
- Created `public/robots.txt` (`User-agent: *\nAllow: /`).
- Updated `vercel.json` to exclude `robots.txt` and `sitemap.xml` from the SPA rewrite so `robots.txt` is served as `text/plain` with `HTTP 200`.
- Domain-dependent items (`canonical`, `sitemap.xml`, `1200×630` PNG `og:image`, Search Console) remain deferred until a custom domain is purchased.

---

## 8. Accessibility Findings
- **Contrast:** Updated `--color-text-dim` from `#5A5040` (`~2.56:1`) to `#8E8170` (`~5.1:1` on `#0a0800`) and `--color-text-muted` from `#8A7E6E` to `#968978` (`~5.6:1`) in `src/index.css`.
- **Headings:** Updated `Footer.jsx` column headings from `<h4>` to `<h3>` (preserving `.colTitle` styling).
- **Links:** Added distinct `aria-label` attributes (`View AURELLE concept`, `View SYNORA concept`, `Discuss ... concept`) in `Work.jsx`.

---

## 9. Agentic Browsing Findings
- `llms.txt` and ARD manifest (`2/4`) are experimental agent-discoverability checks. Per Phase 7.7 instructions, these were not prioritized over core SEO/performance/a11y and no speculative ARD manifest was invented.

---

## 10. Changes Implemented
1. `public/robots.txt` — valid crawler rules (`User-agent: *`, `Allow: /`).
2. `vercel.json` — excluded `robots.txt` and `sitemap.xml` from SPA fallback rewrite.
3. `index.html` — non-blocking Google Fonts preload (`rel="preload" as="style"` + `<noscript>`).
4. `src/index.css` — WCAG AA contrast tokens for `--color-text-dim` and `--color-text-muted`.
5. `src/components/Footer.jsx` — `<h4>` → `<h3>` for sequential heading hierarchy.
6. `src/components/Work.jsx` — distinct `aria-label` on concept card links.
7. `src/hooks/useScrollReveal.js` — removed `document.body` `MutationObserver` + synchronous `getBoundingClientRect()` loop.
8. `src/components/Process.jsx` — `requestAnimationFrame`-batched scroll progress read/write.
9. `src/three/HeroScene.jsx` — offscreen/hidden tab `frameloop="demand"` pausing + `(96, 12)` `TubeGeometry` optimization.

---

## 11. Files Modified
- **Created:** `public/robots.txt`, `PHASE_7_7_PERFORMANCE_REPORT.md`
- **Modified:** `vercel.json`, `index.html`, `src/index.css`, `src/components/Footer.jsx`, `src/components/Work.jsx`, `src/hooks/useScrollReveal.js`, `src/components/Process.jsx`, `src/three/HeroScene.jsx`

---

## 12. Build & Lint Results
- Verified after all edits (see Phase 7.7 command output below).

---

## 13. Remaining Problems
- **Deployed production re-test pending:** Changes are local/uncommitted and not yet pushed to `origin/main` or deployed to `https://orqivon-studio.vercel.app/`.
- **Three.js vendor size:** `three-vendor` (`919 kB` / `243 kB` gzip) remains inherent to `@react-three/fiber` + `three` for the 3D Recursive Gateway.
- **Agentic Browsing (`llms.txt` / ARD):** Left unimplemented pending an approved specification.

---

## 14. Recommended Next Steps
1. Review `git diff`, commit, and push to `origin/main` so Vercel auto-deploys to `https://orqivon-studio.vercel.app/`.
2. Verify `https://orqivon-studio.vercel.app/robots.txt` returns `Content-Type: text/plain` (`User-agent: *`).
3. Re-run Desktop Lighthouse on `https://orqivon-studio.vercel.app/` and compare TBT, Forced Reflow, SEO (`robots.txt`), and Accessibility (`contrast`, `headings`, `links`) against the Phase 7.7 baseline.


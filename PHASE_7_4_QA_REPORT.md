# ORQIVON — Phase 7.4 Pre-Launch QA, Responsiveness & Reliability Report

**Date:** 2026-11-27
**Project Directory:** `C:\Users\GCSS\.gemini\antigravity\scratch\nuvora`
**Git Branch / Baseline Commit:** `main` @ `b05951960eb790967662a52b4fb340241b4d1c03`
**Remote:** `origin -> https://github.com/suyashcreates1-byte/-orqivon-studio.git`
**Overall QA Verdict:** **D. INSUFFICIENT EVIDENCE** *(Essential live-browser verification could not be completed in this environment.)*

---

## 1. Executive Summary
Source-code, production build (`vite build`), and static lint (`oxlint`) audits completed with **0 build errors** and **0 lint errors**. The user manually confirmed in Chrome that the mobile drawer `aria-hidden` warning and custom cursor `el.closest` error are gone. Chrome DevTools automation remained unavailable (`DevToolsActivePort` missing / `ENOENT`), so the remaining visual, responsive, WebGL, console/network, and interactive checks remain **BLOCKED**. Launch readiness cannot be established without the remaining browser verification.

---

## 2. Environment Details
- **OS:** Windows (PowerShell)
- **Node.js / Bundler:** Vite `v8.3.8`, React `19.3.1`, Three.js `0.187.0`
- **Dev Server:** `http://localhost:5174/` (running background task `task-53`)
- **Browser Automation Status:** Blocked — Chrome DevTools remote debugging unavailable (`C:\Users\GCSS\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` not found).

---

## 3. Git Checkpoint & Working-Tree State
- **Branch:** `main`
- **Commit:** `b05951960eb790967662a52b4fb340241b4d1c03` (`chore: checkpoint ORQIVON commercial launch baseline`)
- **Remote:** `origin` configured to `https://github.com/suyashcreates1-byte/-orqivon-studio.git`.
- **Working Tree:** Clean prior to creating `PHASE_7_4_QA_REPORT.md` (no source code files modified).

---

## 4. Build & Lint Results

### Production Build (`npm run build`)
- **Result:** **PASS** (exit code `0`)
- **Modules Transformed:** `614`
- **Duration:** `3.14s`
- **Warnings / Errors:** `0` errors; informational `[PLUGIN_TIMINGS]` notice from Rolldown/Vite only.

| Generated Asset | Uncompressed Size | Gzip Size | Notes |
|---|---:|---:|---|
| `dist/index.html` | `2.08 kB` | `0.79 kB` | Entry HTML |
| `dist/assets/index-ZwP1W4hc.js` | `53.44 kB` | `14.87 kB` | Main ORQIVON JS |
| `dist/assets/index-Bjii-DZl.css` | `38.16 kB` | `7.59 kB` | Main ORQIVON CSS |
| `dist/assets/HeroScene-pVd917Q1.js` | `5.95 kB` | `2.32 kB` | Lazy-loaded 3D hero |
| `dist/assets/AurellePage-DZ7sDCck.js` | `28.03 kB` | `8.28 kB` | Lazy-loaded AURELLE JS |
| `dist/assets/AurellePage-CHu-_Tns.css` | `16.56 kB` | `3.64 kB` | Lazy-loaded AURELLE CSS |
| `dist/assets/SynoraPage-CJuVNzcs.js` | `41.25 kB` | `11.05 kB` | Lazy-loaded SYNORA JS |
| `dist/assets/SynoraPage-k7otJX-W.css` | `21.91 kB` | `4.70 kB` | Lazy-loaded SYNORA CSS |
| `dist/assets/react-vendor-DS7EWbwX.js` | `221.89 kB` | `69.27 kB` | React / ReactDOM |
| `dist/assets/three-vendor-BHGq7kh7.js` | `918.96 kB` | `242.91 kB` | Three.js / R3F / Drei |
| AURELLE `.webp` / `-sm.webp` (8 files) | `38.11 kB` – `252.95 kB` | — | Responsive WebP variants |
| AURELLE `.jpg` fallbacks (4 files) | `781.58 kB` – `1,052.46 kB` | — | `<picture>` fallbacks |

### Lint (`npm run lint` — `oxlint`)
- **Result:** **PASS** (`0` errors, `10` warnings across `23` files).
- **Warnings observed:**
  1. `src/components/Services.jsx:97:10` — unused `hovered` state variable (`eslint(no-unused-vars)`).
  2. `src/components/Footer.jsx:28:16` — `new Date().getFullYear()` flagged by `react(purity)`.
  3. `src/three/HeroScene.jsx:186–192, 266` — `Math.random()` inside `useMemo` and `camera.position` mutation inside `useFrame` flagged by React Compiler rules (`react(purity)` / `react(immutability)`).

---

## 5. Responsive Test Matrix
*(All live viewport checks are **BLOCKED** due to unavailable Chrome DevTools connection.)*

| Test ID | Viewport | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| `RESP-01` | `1440 × 900` (Desktop) | Inspect homepage, AURELLE, SYNORA | Zero horizontal overflow, balanced 2-column Hero & Recursive Gateway | Not executed in live browser | **BLOCKED** |
| `RESP-02` | `1366 × 768` (Laptop) | Inspect above-the-fold Hero & nav | Headline, CTAs, and 3D sculpture fit cleanly | Not executed in live browser | **BLOCKED** |
| `RESP-03` | `768 × 1024` (Tablet) | Inspect grid collapse & nav | Clean 2-col/1-col wrap, no overlapping text | Not executed in live browser | **BLOCKED** |
| `RESP-04` | `390 × 844` (Mobile) | Inspect Hero, drawer, grids, forms | Mobile drawer works, zero overflow, readable type | Not executed in live browser | **BLOCKED** |
| `RESP-05` | `360 × 800` (Small Mobile) | Inspect smallest mobile layout | No clipped headlines, forms, or footers | Not executed in live browser | **BLOCKED** |

---

## 6. Main ORQIVON Website Test Matrix

| Test ID | Section | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| `HOME-01` | Header & Nav | Click links, Start a Project, Escape drawer | Smooth scroll, drawer toggle, Escape closes & restores focus | Live browser blocked | **BLOCKED** |
| `HOME-02` | Hero | Inspect `"Beyond the Expected."` & 3D scene | Full headline visible, WebGL & fallback functional | Live browser blocked | **BLOCKED** |
| `HOME-03` | Intro & Services | Scroll & inspect 3 divisions + pricing | `.reveal` elements visible, accurate labels & INR tiers | Live browser blocked | **BLOCKED** |
| `HOME-04` | Selected Work | Test All / Studio Experiments / Client Projects | Filters update cards; AURELLE & SYNORA cards render | Live browser blocked | **BLOCKED** |
| `HOME-05` | Studio & Process | Scroll through Philosophy & 5-step Process | `Discover → Define → Design → Develop → Deliver` visible | Live browser blocked | **BLOCKED** |
| `HOME-06` | Contact | Submit empty/invalid/valid form | Validation alerts; `mailto:` draft to `hell.orqivon.studio@gmail.com` | Live browser blocked | **BLOCKED** |

---

## 7. AURELLE Concept Test Matrix (`/work/aurelle` & `#/work/aurelle`)

| Test ID | Feature | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| `AUR-01` | Direct route & refresh | Open `#/work/aurelle` & reload | Renders AURELLE cleanly with warm charcoal/cream theme | Live browser blocked | **BLOCKED** |
| `AUR-02` | Accommodations modal | Open Sanctuary Details, press Escape / Inquire | Opens modal, locks scroll, restores focus, preselects room | Live browser blocked | **BLOCKED** |
| `AUR-03` | Experience tabs | Switch Dining / Wellness / Nature | Updates active tab, image, and copy | Live browser blocked | **BLOCKED** |
| `AUR-04` | Gallery lightbox | Open image, Prev/Next/Arrow/Escape | Cycles images, restores focus on close | Live browser blocked | **BLOCKED** |
| `AUR-05` | Inquiry form | Submit empty vs valid demo inquiry | Inline errors vs honest demo validation summary | Live browser blocked | **BLOCKED** |

---

## 8. SYNORA Concept Test Matrix (`/work/synora` & `#/work/synora`)

| Test ID | Feature | Action | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| `SYN-01` | Direct route & refresh | Open `#/work/synora` & reload | Renders SYNORA cleanly with obsidian-navy/violet theme | Live browser blocked | **BLOCKED** |
| `SYN-02` | Dashboard views & timeframe | Switch Overview/Themes/Priorities & `7d/30d/90d` | KPIs, sentiment bar, and 7-bar chart update | Live browser blocked | **BLOCKED** |
| `SYN-03` | Search & filters | Search keyword, filter sentiment/theme, reset | Filters records live, shows empty state & reset button | Live browser blocked | **BLOCKED** |
| `SYN-04` | Pricing, FAQ & Modals | Toggle Monthly/Annual, FAQ accordion, Demo modal | Updates prices, expands panels, Escape restores focus | Live browser blocked | **BLOCKED** |

---

## 9. Routing & Navigation Regression Results
- **Live Browser Execution:** **BLOCKED** (cannot confirm visual rendering on back/forward in Chrome).
- **Source-Code Inspection:**
  - `App.jsx` isolates `OrqivonHome` so `useScrollReveal()` re-initializes on every remount, immediately revealing elements in/above viewport and observing dynamic filter changes via `MutationObserver`.
  - `hashchange` and `popstate` listeners synchronize `#/work/aurelle`, `#/work/synora`, `/work/aurelle`, `/work/synora`, and `#work`.

---

## 10. Accessibility Findings (Source-Code Verified)
- **Verified in source:** Single `<h1>` per page, logical `<h2>`/`<h3>` hierarchy, descriptive `alt` attributes, explicit `<label htmlFor>` bindings, `role="alert"` validation errors, global `:focus-visible` outlines, `Escape` dismissal + `lastTriggerRef` focus restoration on modals/drawers, `aria-controls` / `aria-expanded` / `tabIndex` management on mobile drawer, and `@media (prefers-reduced-motion: reduce)` support in both CSS (`index.css`) and 3D (`HeroScene.jsx`).
- **Manual Chrome confirmation (2026-11-27):** User confirmed the mobile drawer `aria-hidden` warning is gone and the custom cursor `el.closest` error is gone. This confirms those two reported runtime issues only; broader contrast, screen-reader, and keyboard tab-order checks remain **BLOCKED**.

---

## 11. Console & Network Findings
- **Live Browser Console / Network Audit:** **BLOCKED** (Chrome DevTools could not connect).

---

## 12. Performance Findings
- **Verified from Vite build output:**
  - Initial ORQIVON bundle is `53.17 kB` JS (`14.76 kB` gzip) and `38.16 kB` CSS (`7.59 kB` gzip).
  - `HeroScene`, `AurellePage`, and `SynoraPage` are all code-split and lazy-loaded.
  - AURELLE images use `<picture>` with WebP + responsive `-sm.webp` variants, explicit `width`/`height`, `fetchPriority="high"` on hero, and `loading="lazy"` below the fold.
- **Runtime LCP / CLS / FPS / WebGL frame timing:** **BLOCKED** (not measured; no fabricated Lighthouse or Core Web Vitals scores).

---

## 13. Contact-Flow Findings (Source-Code Verified)
- `Contact.jsx` and `Footer.jsx` both reference `hell.orqivon.studio@gmail.com`.
- `buildMailtoHref()` encodes subject (`Project Inquiry from <Name> (<Business>)`) and body containing all 7 fields (`Name`, `Reply-To Email`, `Business / Project Name`, `Project Type`, `Approximate Budget`, `Desired Timeline`, `Project Description`).
- Validation runs before setting `window.location.href`, and the UI explicitly states that the visitor's email client opens with a draft and they must press **Send** there.
- Actual email client launch and receipt were **not** tested automatically.

---

## 14. Defect Register

| Defect ID | Severity | Area | Description | Evidence | Recommended Action |
|---|---|---|---|---|---|
| `DEF-01` | **P2 (Medium)** | Hosting / Routing | No SPA fallback config (`vercel.json` / `netlify.toml` / `_redirects`) exists for direct path requests to `/work/aurelle` or `/work/synora` (hash routes `#/work/...` work natively). | Checked project root & `public/` | Add hosting-specific SPA rewrite when deploying to a host. |
| `DEF-02` | **P2 (Medium)** | SEO / Social | `index.html` lacks `<link rel="canonical">`, `public/robots.txt`, `public/sitemap.xml`, and a `1200×630` PNG `og:image` (currently `/favicon.svg`). | `index.html`, `public/` | Supply canonical URL, `robots.txt`, `sitemap.xml`, and PNG OG image once domain is purchased. |
| `DEF-03` | **P3 (Low)** | Lint / Cleanup | `Services.jsx` has unused `hovered` state; `About.jsx`/`About.module.css` and `framer-motion`/`gsap` dependencies are unused in `App.jsx`. | `oxlint` output, `package.json` | Optional cleanup in a post-QA maintenance pass. |

*No P0 or P1 source defects were found; however, P0/P1 runtime or visual defects cannot be ruled out until live browser QA is completed.*

---

## 15. Fixes Performed
- `src/components/Navbar.jsx`: return focus from the mobile drawer before hiding it, synchronize `inert`, and use the shared close path for links, Escape, and the hamburger control. The user manually confirmed in Chrome that the `aria-hidden` warning is gone.
- `src/hooks/useCursor.js`: guard non-Element event targets before calling `.closest()`. The user manually confirmed in Chrome that the custom cursor `el.closest` error is gone.

---

## 16. Regression Results
- **Build & Lint:** `npm run build` (`3.14s`, `614` modules, `0` errors) and `npm run lint` (`0` errors, `10` existing warnings) both pass.
- **Browser Regression:** **BLOCKED** pending live Chrome inspection.

---

## 17. Tests Blocked by Environmental Limitations
- All 5 responsive viewport checks (`1440×900`, `1366×768`, `768×1024`, `390×844`, `360×800`).
- All live interactive tests across ORQIVON, AURELLE, and SYNORA.
- Live WebGL rendering, console error check, network 404/font check, and runtime performance profiling.

---

## 18. Outstanding Launch Blockers
1. **Unverified Live Browser & Responsive QA:** Must be manually verified in Chrome across desktop, tablet, and mobile viewports.
2. **Domain & Hosting Config Pending:** Domain purchase, SPA rewrite config, canonical URL, `robots.txt`, `sitemap.xml`, and PNG OG image.

---

## 19. Final Recommendation
- **Verdict: D. INSUFFICIENT EVIDENCE**
- Complete the remaining manual Chrome QA checklist on `http://localhost:5174/` before deploying to production.

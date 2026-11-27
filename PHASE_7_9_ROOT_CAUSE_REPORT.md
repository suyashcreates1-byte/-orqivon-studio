# ORQIVON — Phase 7.9 Deep Performance Root Cause Investigation Report

**Date:** 2026-11-27  
**Deployed URL Verified:** `https://orqivon-studio.vercel.app/` (`index-BVmt2W49.js`, `index-BJVow8_B.css`)  
**Git Commit:** `main` @ `4cae878ec54361bebbc93ab3fea2c9b36bf854ab` (clean working tree, synced with `origin/main`)

---

## 1. Environment & Tooling Verification
- **Deployed Source Confirmed:** `Invoke-WebRequest https://orqivon-studio.vercel.app/` returned the Phase 7.7 production build (`index-BVmt2W49.js`, `index-BJVow8_B.css`, non-blocking Google Fonts preload).
- **Profiling Tooling Availability:**
  - `lighthouse` CLI: Not installed on host.
  - Chrome DevTools remote debugging: Blocked (`DevToolsActivePort` missing / unavailable in sandbox).
  - Google PageSpeed Insights API: Returned `HTTP 429 Too Many Requests` (rate-limited).
- **Result:** No live Chrome DevTools Performance trace or multi-run Lighthouse median could be executed by the agent in this environment. Per Phase 7.9 rules, no trace data or isolation experiment numbers are fabricated.

---

## 2. Evidence-Based Hypothesis from Reported Lighthouse Metrics
From the owner's reported Lighthouse 13.6.0 Desktop results:
- **FCP:** `0.2 s` · **LCP:** `0.2 s` · **CLS:** `0`
- **JavaScript execution:** `1.4 s`
- **Main-thread work:** `34.1 s`
- **TBT:** `20,650 ms` across **`20` long tasks**

### Key Analytical Clue
`JavaScript execution` is only **`1.4 s`**, yet `Main-thread work` is **`34.1 s`** (`32.7 s` of non-JS-execution work) and `TBT` is `20,650 ms` across `20` long tasks (~1,000 ms average per long task). This proves the bottleneck is **not** initial JS parsing/hydration—it is **sustained main-thread rendering, shader/WebGL rasterization, or per-frame compositing** during Lighthouse's post-FCP quiet-window measurement.

---

## 3. Code-Level Suspects & Functions Responsible (Unconfirmed Without Trace)

1. **Primary Suspect — `src/three/HeroScene.jsx` (`HeroScene`, `Arch`, `GoldLeafShards`, `CameraRig`)**
   - **Why Phase 7.7 did not reduce TBT:** Phase 7.7 paused `frameloop` only when `!inView || !tabVisible || reducedMotion`. During Lighthouse's initial page load, the Hero section **is in view** (`inView = true`) and the tab is visible (`tabVisible = true`), so `HeroScene` runs `frameloop="always"` at 60fps throughout the entire Lighthouse measurement window.
   - **Why it can produce ~1s long tasks:** Seven `MeshPhysicalMaterial` tubes (`clearcoat: 0.6`, `metalness: 1.0`, `transparent: true`) + `50` `GoldLeafShards` (`InstancedMesh` updating `instanceMatrix.needsUpdate = true` every frame) + `22` `Sparkles` + `3` point lights + `3` directional lights + `ACESFilmicToneMapping`. In headless/throttled Chrome or software WebGL (SwiftShader), shader compilation and per-frame rasterization block the main/compositor pipeline repeatedly.
2. **Secondary Suspect — `src/index.css` (`.noise` full-viewport SVG `feTurbulence` overlay)**
   - **Location:** `src/index.css:174-182` (`position: fixed; inset: 0; z-index: 9998;`, `feTurbulence numOctaves="4"`).
   - **Why it matters:** Sitting fixed on top of a continuously animating 60fps `<Canvas>` forces Chromium to composite/blend the full-screen SVG noise texture over the WebGL layer on every frame.
3. **Tertiary Suspect — `src/hooks/useCursor.js` (`useCursor` → `animate`)**
   - **Location:** `src/hooks/useCursor.js:27-35, 54`.
   - **Why it matters:** Runs an unconditional infinite `requestAnimationFrame(animate)` loop on desktop even when the mouse is completely idle (though each tick is lightweight, it keeps `rAF` active every frame).

---

## 4. Long-Task Breakdown
- **Status:** **NOT CAPTURED** (Chrome DevTools Performance trace and Lighthouse JSON trace could not be recorded in this environment).

---

## 5. Isolation Experiment Results (A / B / C)
- **Status:** **NOT EXECUTED** (Per strict restrictions: *"Do not edit or delete files... This phase is diagnosis only"*, and live browser profiling is unavailable to the agent).

### Exact Manual Isolation Protocol for Owner (Chrome DevTools)
To confirm the exact culprit in ~2 minutes on `https://orqivon-studio.vercel.app/`:
1. Open `https://orqivon-studio.vercel.app/` in an **Incognito** Chrome window (disables extensions).
2. Open DevTools (`F12`) → **Performance** tab → click **Record and reload** (`Ctrl+Shift+E`) for ~8 seconds.
3. In **Bottom-Up** / **Call Tree**, sort by **Total Time** and inspect the `~1,000 ms` red-flagged Long Tasks:
   - If dominated by **GPU / WebGL / `gl.` / `useFrame` / `r3f`**: `HeroScene.jsx` (`MeshPhysicalMaterial` / `frameloop="always"` / SwiftShader) is confirmed.
   - If dominated by **Composite Layers / Paint / `feTurbulence`**: `.noise` overlay in `src/index.css` is confirmed.
4. Run 3 Lighthouse Desktop audits in Incognito and record the **median** TBT.

---

## 6. Recommended Fixes Ranked by Expected Impact *(Pending Trace Confirmation)*
1. **[High Impact — Pending Confirmation] Cap/optimize `HeroScene.jsx` GPU & frame cost:**
   - Replace `MeshPhysicalMaterial` (`clearcoat: 0.6`) on the 7 arches and 50 shards with `MeshStandardMaterial` (saves heavy clearcoat shader compilation & fragment cost while keeping `metalness: 1.0` + champagne-gold specular highlights).
   - Optionally cap `dpr={[1, 1.25]}` on desktop (or `1` on high-load frames) and avoid `InstancedMesh` matrix updates when `shouldAnimate` is false.
2. **[Medium Impact — Pending Confirmation] Promote or pre-rasterize `.noise` (`src/index.css`):**
   - Add `will-change: transform; transform: translateZ(0);` on `.noise` (or replace `feTurbulence` SVG data URI with a tiny static PNG noise tile) so Chromium does not re-rasterize `feTurbulence` over the WebGL canvas.
3. **[Low Impact] Event-driven `useCursor.js` `rAF`:**
   - Pause the `requestAnimationFrame` lerp loop in `useCursor.js` once `ring` settles within `0.1px` of `mouse`, and restart it on `mousemove`.

---

## 7. Remaining Uncertainties
- Exact Call Tree attribution of the `20` long tasks (`20,650 ms` TBT) cannot be stated with certainty until a real Chrome DevTools Performance trace is recorded in an environment with Chrome DevTools access.
- Whether the user's Lighthouse 13.6.0 run was executed in normal Chrome (with extensions) vs Incognito, and whether hardware WebGL vs SwiftShader was active during that run.


# ORQIVON — Phase 1.0: Hero Rendering Investigation (Read-Only)

**Date:** 2026-11-27  
**Mode:** Read-Only Source Investigation (no source files, dependencies, or build configs modified)  
**Baseline:** Performance `94` · FCP `0.7s` · LCP `0.8s` · TBT `170ms` · CLS `0` · Speed Index `1.2s` · Unused JS `151 KiB`

---

## 1. Executive Summary
The Recursive Gateway 3D hero is already lazy-loaded (`React.lazy`) and visibility-aware (`frameloop="demand"` when offscreen, hidden, or `prefers-reduced-motion`). However, when the hero is visible on initial load, **11 concurrent `useFrame` callbacks** run continuously at 60fps, **8 `MeshPhysicalMaterial` instances** (including `clearcoat: 0.6` on all 7 arches) compile heavy PBR shaders on mount, and `@react-three/drei` is imported **solely** for `<Sparkles count={22} />`. Replacing `MeshPhysicalMaterial` with `MeshStandardMaterial` where clearcoat is unnecessary, replacing `<Sparkles>` with a lightweight native `THREE.Points` shader/material (eliminating `@react-three/drei` from the bundle), and memoizing static props are the highest-impact, lowest-risk optimizations to reduce TBT (`170ms`) and unused JS (`151 KiB`) without altering the Recursive Gateway visual.

---

## 2. Hero Component Architecture & File Paths
- **Hero Section & Lazy Wrapper:** `src/components/Hero.jsx`
  - `HeroScene` lazy import: `line 4`
  - `SceneErrorBoundary` WebGL fallback: `lines 7–19`
  - `AnimatedHeadline` word reveal: `lines 22–38`
  - Passive `mousemove` listener (`useRef`): `lines 40–52`
  - `<Suspense fallback={<div className={styles.canvasFallback} />}>`: `lines 59–65`
- **Hero Styling & CSS Animations:** `src/components/Hero.module.css`
  - `.canvasWrap` / `.canvasFallback`: `lines 11–21`
  - `.overlayBottom` / `.overlayLeft` / `.overlayRight`: `lines 24–49`
  - `@keyframes wordReveal` (`opacity`, `transform`): `lines 115–124`
  - `@keyframes scrollPulse` (`transform: scaleY`): `lines 186–192`
- **3D Scene Implementation:** `src/three/HeroScene.jsx`
  - `SemiCircleCurve`: `lines 14–28`
  - `ARCHES` config (7 arches): `lines 33–41`
  - `Arch`: `lines 44–87`
  - `Connectors` (3 `CatmullRomCurve3` lines): `lines 90–143`
  - `GatewayStack`: `lines 146–169`
  - `GoldLeafShards` (`InstancedMesh`, 50 desktop / 18 mobile): `lines 174–245`
  - `CameraRig`: `lines 248–274`
  - `HeroScene` (`<Canvas>` + lights + `<Sparkles>`): `lines 277–367`
- **Third-Party Particle Component:** `node_modules/@react-three/drei/core/Sparkles.js` (`lines 1–161`)

---

## 3. Rendering Loop Configuration
- **Confirmed (`HeroScene.jsx:316, 321`):** `<Canvas frameloop={shouldAnimate ? 'always' : 'demand'}>`, where `shouldAnimate = inView && tabVisible && !reducedMotion`.
- **Behavior:**
  - When `#hero` is visible in the viewport and the tab is active (including during initial Lighthouse load), `frameloop` is `'always'` (continuous 60fps loop).
  - When scrolled past `#hero` (`inView === false`), tab is hidden (`tabVisible === false`), or `prefers-reduced-motion: reduce` is active (`reducedMotion === true`), `frameloop` switches to `'demand'`, pausing continuous rendering.

---

## 4. Animation Callback Inventory (`useFrame`)
A total of **11 `useFrame` callbacks** execute every rendered frame while `shouldAnimate` is `true`:

| Component | File & Lines | Count | What It Updates Per Frame | Notes |
|---|---|---:|---|---|
| `Arch` | `HeroScene.jsx:69–76` | 7 | `ref.current.rotation.y`, `ref.current.rotation.x` | Lightweight scalar math; skips when `reducedMotion` |
| `GatewayStack` | `HeroScene.jsx:149–155` | 1 | `ref.current.rotation.y`, `ref.current.rotation.z` | Lightweight scalar math; skips when `reducedMotion` |
| `GoldLeafShards` | `HeroScene.jsx:220–242` | 1 | Loops `count` (50/18), updates `dummy` position/rotation, `dummy.updateMatrix()`, `setMatrixAt()`, sets `instanceMatrix.needsUpdate = true` | Re-uploads the entire `InstancedBufferAttribute` to GPU every frame |
| `CameraRig` | `HeroScene.jsx:251–271` | 1 | Computes `driftX`/`driftY`, lerps `camera.position.x`/`y`, calls `camera.lookAt(...)` | Runs `lookAt()` even when `reducedMotion` is `true` (`line 253`) on demand frames |
| `Sparkles` | `drei/core/Sparkles.js:128–130` | 1 | `ref.current.material.time = state.clock.elapsedTime` | Updates shader uniform `time` every frame |

---

## 5. Sparkles & Particle Analysis
- **Confirmed (`HeroScene.jsx:3, 353–360`):**
  - `Sparkles` is the **only** symbol imported from `@react-three/drei` across the entire `src/` directory.
  - Configured with `count={mobile ? 10 : 22}`, `scale={[12, 8, 9]}`, `size={0.85}`, `speed={reducedMotion ? 0 : 0.07}`, `color="#D6B77A"`, `opacity={0.26}`.
- **Confirmed (`node_modules/@react-three/drei/core/Sparkles.js:118–136`):**
  - Buffers (`positions`, `sizes`, `opacities`, `speeds`, `noises`, `colors`) are memoized via `React.useMemo`, so they are **not** recreated every frame.
  - However, `HeroScene.jsx:355` passes `scale={[12, 8, 9]}` as an inline array literal; on any `HeroScene` state change (`mobile`, `inView`, `tabVisible`, `reducedMotion`), `Sparkles.js:133` runs `JSON.stringify(scale)` for its `key`, and `Sparkles.js:127` allocates `new THREE.Color(color)`.
  - `Sparkles.js:128–130` updates `material.time` on every frame (though it does not stop itself when `speed === 0` if another frame renders).
- **Hypothesis on 85.6ms Trace Function:**
  - The 85.6ms minified function from the earlier Performance trace **cannot be confirmed as `Sparkles` from source inspection alone**. Because `Sparkles` only initializes 22 particles and sets 1 float uniform per frame, the 85.6ms task is more plausibly initial Three.js WebGL program/shader compilation (`MeshPhysicalMaterial` + `SparklesImplMaterial`) or `three-vendor` module evaluation—though a live DevTools trace with source maps is required to confirm.

---

## 6. Mouse Interaction & React Render Analysis
- **Confirmed (`Hero.jsx:41–52`):** `mouse` is stored in `useRef({ x: 0, y: 0 })` and updated by a passive `window` `mousemove` listener. **Mouse movement triggers zero React re-renders.**
- **Confirmed (`HeroScene.jsx:279–288`):** State hooks (`mobile`, `reducedMotion`, `inView`, `tabVisible`) only update on window resize, media-query change, scroll across `#hero` boundary, or tab visibility change—never inside `useFrame`.

---

## 7. Visibility & Lifecycle Analysis
- **Confirmed (`HeroScene.jsx:290–314`):**
  - `resize` (`passive: true`), `matchMedia('change')`, `visibilitychange`, and `IntersectionObserver` (`threshold: 0.01`) are all properly cleaned up on unmount.
  - `GoldLeafShards` (`HeroScene.jsx:209–218`) initializes instance matrices in `useEffect` and reuses a single `dummy = new THREE.Object3D()` (`line 177`) without per-frame object allocations.
  - **Gap identified (Confirmed):** Three.js geometries (`TubeGeometry`, `PlaneGeometry`, `BufferGeometry` in `Connectors`) and materials (`MeshPhysicalMaterial`, `LineBasicMaterial`) created via `useMemo` do not have explicit `.dispose()` calls on unmount (R3F disposes scene children automatically on unmount, though explicit disposal of manually `useMemo`-created geometries/materials is cleaner if `HeroScene` remounts repeatedly).

---

## 8. Mobile & Reduced-Motion Analysis
- **Confirmed (`HeroScene.jsx:279–284, 322–325, 338–345`):**
  - Mobile (`innerWidth < 900`): scales `GatewayStack` to `0.72`, centers camera (`[0, 0.5, 10]`), reduces `GoldLeafShards` (`50 → 18`) and `Sparkles` (`22 → 10`), and caps `dpr` at `[1, 1.25]` (desktop `[1, 1.5]`).
  - Antialiasing: `antialias: true` (`line 325`).
  - Reduced motion: `shouldAnimate` becomes `false` → `frameloop="demand"`, `Arch`/`GatewayStack`/`GoldLeafShards` `useFrame` callbacks return early, and `Sparkles` receives `speed={0}`.

---

## 9. Findings Ranked by Optimization Potential

| Rank | Finding | File & Lines | Status | Why It Causes Unnecessary Work |
|---:|---|---|---|---|
| 1 | **8 `MeshPhysicalMaterial` instances with `clearcoat: 0.6`** | `HeroScene.jsx:57–67, 199–207` | **Confirmed in source** *(TBT impact hypothesized)* | Compiles heavy Three.js physical clearcoat shaders on initial mount (`7` arch materials + `1` shard material), likely contributing to the `170ms` TBT on mount. |
| 2 | **`@react-three/drei` imported solely for `<Sparkles count={22} />`** | `HeroScene.jsx:3, 353–360` | **Confirmed in source** *(bundle impact measurable)* | Pulls `@react-three/drei` (and helpers like `@babel/runtime/helpers/esm/extends`) into `three-vendor` (`151 KiB` unused JS baseline) for 22 simple additive points. |
| 3 | **Inline `scale={[12, 8, 9]}` & unshared material/geometry patterns** | `HeroScene.jsx:355` | **Confirmed in source** | Creates a new array reference on `HeroScene` re-renders, causing `Sparkles` `JSON.stringify(scale)` key evaluation and `new THREE.Color(color)` allocation. |
| 4 | **`GoldLeafShards` updates `instanceMatrix.needsUpdate = true` at full 60fps** | `HeroScene.jsx:220–242` | **Confirmed in source** | Uploads 50 `Matrix4` entries every frame; could be throttled (e.g. 30fps) or skipped for distant frames with negligible visual change. |
| 5 | **Unconfirmed `85.6ms` trace function** | Unknown (minified bundle) | **Hypothesis** | Likely initial WebGL shader compilation (`MeshPhysicalMaterial`) or `three-vendor` parse/eval; requires source-mapped Performance trace to confirm. |

---

## 10. Recommended Changes (Ordered by Priority)
1. **Replace `<Sparkles>` from `@react-three/drei` with a tiny native `THREE.Points` + `ShaderMaterial` helper (~30 lines in `HeroScene.jsx`):**
   - Preserves the exact 22/10 golden additive sparkles visually while removing `@react-three/drei` from the runtime bundle (reducing unused JS).
2. **Evaluate `MeshStandardMaterial` on `GoldLeafShards` (`HeroScene.jsx:199–207`) and optionally on `Arch` (`lines 57–67`):**
   - `GoldLeafShards` are `0.14 × 0.038` flat flakes that do not benefit visually from `MeshPhysicalMaterial`; switching them to `MeshStandardMaterial` (with `metalness: 1.0, roughness: 0.08`) avoids a distinct physical shader program compilation. (For `Arch`, A/B test `MeshStandardMaterial` vs `MeshPhysicalMaterial` visually before keeping.)
3. **Memoize static arrays/configs in `HeroScene.jsx`** (e.g., `SPARKLE_SCALE = [12, 8, 9]`) and add `useEffect` `.dispose()` cleanup for `useMemo`-created geometries/materials.
4. **Optional frame-rate pacing for `GoldLeafShards`:** Updating shard matrices every 2nd frame (~30fps) halves GPU buffer uploads while keeping smooth slow drift.

---

## 11. Risks to Visual Quality & Functionality
- Switching `Arch` from `MeshPhysicalMaterial` (`clearcoat: 0.6`) to `MeshStandardMaterial` could slightly soften specular highlights on the 7 champagne-gold arches; this must be visually compared before shipping.
- Replacing `@react-three/drei`'s `Sparkles` must replicate the radial falloff (`0.05 / distanceToCenter - 0.1`) and gentle sine/cosine drift so the subtle ambient glints look identical.
- Changing `CameraRig` or `frameloop` must preserve immediate first-frame rendering on load and smooth mouse parallax when `inView && tabVisible && !reducedMotion` is `true`.

---

## 12. Exact Files Likely to Require Changes During Implementation
- `src/three/HeroScene.jsx` (primary target: native sparkles, material/memoization cleanup, explicit disposal)
- *(No changes expected in `Hero.jsx`, `Hero.module.css`, `App.jsx`, `AurellePage`, `SynoraPage`, or `package.json` unless `@react-three/drei` is later removed after verification.)*


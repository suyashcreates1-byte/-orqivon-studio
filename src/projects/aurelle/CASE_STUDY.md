# Case Study: AURELLE — Boutique Sanctuary Website Concept

**Studio:** ORQIVON  
**Category:** Hospitality · Studio Experiment / Concept Project  
**Status:** Self-Initiated Concept (Fictional Property)

---

## 1. Project Overview
AURELLE is a self-initiated digital brand and web experience concept created by ORQIVON to demonstrate how luxury boutique hospitality can be presented online with editorial restraint, tactile atmosphere, and clear conversion paths—without relying on generic hotel booking templates.

## 2. Fictional Creative Brief
Design and engineer a flagship digital home for a fictional 12-pavilion architectural forest retreat. The site needed to:
- Convey quiet luxury, stillness, and material craft before asking the visitor to inquire.
- Present three distinct sanctuary typologies without overwhelming the visitor with booking-engine clutter.
- Integrate dining, thermal wellness, and landscape storytelling into a cohesive narrative.
- Remain transparent that the property and inquiry flow are conceptual.

## 3. Target Audience
- Design-conscious travelers seeking quiet, architecture-led retreats.
- Hospitality founders, boutique property owners, and creative directors evaluating ORQIVON's ability to craft bespoke digital flagships.

## 4. Design Direction
- **Palette:** Warm charcoal (`#141210`), stone cream (`#F4EFE6`), muted linen (`#E7DFD2`), and restrained brushed gold (`#B89B5E`)—intentionally distinct from ORQIVON's near-black and champagne-gold 3D aesthetic.
- **Typography:** Editorial serif headlines (`Playfair Display`) paired with clean sans-serif body and uppercase micro-labels (`Inter` / `Space Grotesk`).
- **Imagery:** Bespoke, warm natural-light architectural and interior photography with alternating dark charcoal and warm cream section surfaces to create editorial pacing.

## 5. Website Architecture
1. **Concept Bar & Navigation:** Sticky header with `"← Back to ORQIVON"` link, AURELLE wordmark, section anchors, and mobile drawer.
2. **Hero (`#au-hero`):** Full-bleed architectural pavilion photography with warm scrim and primary/secondary CTAs.
3. **Introduction (`#au-intro`):** Warm cream editorial overview of the 12-pavilion woodland concept.
4. **Sanctuaries (`#au-accommodations`):** Three accommodation cards (`Forest Pavilion`, `Travertine Suite`, `Ridge Residence`).
5. **Experiences (`#au-experiences`):** Interactive tabbed showcase for `Dining`, `Wellness`, and `Nature`.
6. **Gallery (`#au-gallery`):** Asymmetric editorial grid with full-screen inspection.
7. **Location (`#au-location`):** Atmospheric storytelling around the fictional 1,180 m valley setting.
8. **Stay Inquiry (`#au-inquiry`):** Validated concept inquiry interface with explicit non-booking disclaimer.
9. **Footer:** Navigation, concept attribution, and return link to ORQIVON.

## 6. Interaction Design
- **Sanctuary Detail Modal:** Opens full material details and includes a one-click `"Inquire About This Sanctuary"` action that pre-selects the chosen suite and scrolls directly to the inquiry form.
- **Experience Tab Switcher:** Accessible `tablist`/`tabpanel` transitions between Dining, Wellness, and Nature.
- **Gallery Lightbox:** Supports click-to-expand, `Prev`/`Next` controls, `ArrowLeft`/`ArrowRight`, `Escape` dismissal, and focus restoration to the triggering element.
- **Honest Inquiry Validation:** Client-side validation with inline error alerts and a clear demo summary state.

## 7. Technical Implementation
- **Lazy-Loaded Route:** Loaded on demand via `React.lazy` at `#/work/aurelle` (and `/work/aurelle`) so it adds zero bytes to ORQIVON's initial homepage bundle.
- **Asset Optimization:** All four bespoke photographs were converted from `.jpg` to full-resolution `.webp` and responsive `-sm.webp` variants (`720w` / `640w`), served via `<picture>` + `srcSet` with explicit `width`/`height` attributes, `fetchPriority="high"` on the hero, and `loading="lazy"` below the fold.
- **Dynamic Metadata:** Updates `document.title`, meta description, and Open Graph/Twitter tags while mounted, restoring ORQIVON's metadata on return.

## 8. Key Challenges
- **Visual Separation from ORQIVON:** Avoiding a dark-tech aesthetic while maintaining studio-grade polish, solved by alternating warm cream and deep charcoal surfaces with serif-led editorial typography.
- **Payload Control for Full-Bleed Photography:** High-resolution editorial `.jpg` assets totaled ~3.47 MB; WebP conversion and responsive `-sm.webp` variants reduced the full-size set to ~670 kB (~81% reduction) and mobile variants to 38–74 kB.
- **Honest Concept Framing:** Ensuring visitors and portfolio reviewers immediately see that AURELLE is a fictional studio experiment with no fabricated hotel address, reviews, or live booking backend.

## 9. Final Concept Outcome
AURELLE serves as a self-contained, production-built hospitality showcase inside ORQIVON's **Selected Work** section, demonstrating end-to-end brand direction, responsive layout craft, accessible interactive flows, and disciplined asset optimization.


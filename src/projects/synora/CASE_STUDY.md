# Case Study: SYNORA — Customer Intelligence SaaS Concept

**Studio:** ORQIVON  
**Category:** SaaS · Studio Experiment / Concept Project  
**Status:** Self-Initiated Concept (Fictional Product)

---

## 1. Project Overview
SYNORA is a self-initiated SaaS product and marketing website concept created by ORQIVON to demonstrate how modern software teams can present complex customer intelligence tooling with clarity, restraint, and interactive product proof.

## 2. Fictional Product Brief
Design and engineer a credible launch experience for a fictional AI-powered customer intelligence platform that helps startups and product teams turn scattered user feedback into prioritized roadmap decisions—without relying on generic AI templates or fabricated social proof.

## 3. Problem Statement
Growing digital businesses collect feedback across support inboxes, in-app widgets, community forums, and app reviews. Because those signals live in separate tools, teams struggle to quantify recurring themes, track sentiment shifts, and decide what to build next.

## 4. Target Audience
- Startup founders validating early roadmap priorities
- SaaS product managers preparing sprint and quarterly planning
- Customer experience and support leads surfacing recurring friction
- Growing digital product teams aligning engineering and CX

## 5. Product Positioning
- **Positioning line:** *"Turn customer feedback into your next best decision."*
- **Core promise:** Unify scattered customer signals, visualize sentiment and recurring themes, and rank product opportunities by evidence.

## 6. Brand & Visual Direction
- **Palette:** Deep obsidian navy (`#090C14`), elevated slate (`#0F1420`, `#141B2B`), electric violet (`#7C5CFF`), and cool sky blue (`#38BDF8`) with semantic emerald/slate/rose sentiment indicators.
- **Separation from sibling concepts:** Intentionally distinct from ORQIVON's champagne-gold 3D Recursive Gateway and AURELLE's warm stone-cream hospitality aesthetic.

## 7. UX Strategy
- Lead with an immediate product signal preview in the hero instead of abstract marketing claims.
- Use a visual "Fragmented Channels → Unified Workspace" transition to explain the problem in seconds.
- Anchor the page around an interactive, multi-view dashboard demonstration (`Overview`, `Themes`, `Priorities`) using clearly badged demonstration data.

## 8. Website Architecture
1. Concept bar & sticky navigation (`Product`, `Solutions`, `How it works`, `Pricing`, `Resources`, demo actions)
2. Hero with Signal Priority Queue preview
3. Product introduction (Fragmented → Unified flow)
4. Interactive Product Dashboard Preview (`#sy-dashboard`)
5. Six-pillar Capabilities grid
6. Interactive 3-step Workflow (`Collect`, `Discover`, `Prioritize`)
7. Conceptual Integrations grid
8. Hypothetical Pricing (`Starter`, `Growth`, `Scale` with Monthly/Annual toggle)
9. Designed for Product Teams (use-case scenarios, zero fake testimonials)
10. Accessible FAQ accordion & Final CTA / Disclaimer Footer

## 9. Dashboard Design
- **Overview tab:** 4 KPI cards, animated 7-bar feedback velocity chart, sentiment distribution bar, recurring themes, top priorities, and recent activity.
- **Themes tab:** Interactive theme distribution chips, keyword search input, sentiment filter (`All`, `Positive`, `Neutral`, `Negative`), clear/reset controls, and an accessible empty state.
- **Priorities tab:** Ranked recommendations with Impact, Urgency, Effort, numeric priority scores, and rationale explanations.

## 10. Interaction Design
- Instant client-side filtering via `useMemo` across search, sentiment, and theme dimensions.
- Smooth timeframe transitions (`7d`, `30d`, `90d`) updating KPIs, sentiment bars, and chart heights.
- Accessible FAQ accordion (`aria-expanded`, `aria-controls`), mobile drawer, and demo-notice modal with `Escape` dismissal and focus restoration.

## 11. Technical Implementation
- Isolated under `src/projects/synora/` (`SynoraPage.jsx`, `SynoraPage.module.css`, `synoraData.js`, `components/DashboardPreview.jsx`).
- Lazy-loaded via `React.lazy` in `App.jsx` at `#/work/synora` and `/work/synora`, adding zero bytes to ORQIVON's initial bundle.

## 12. Responsive Design Decisions
- Breakpoints at `1024px`, `880px`, and `640px` collapse the hero, KPI strip (4 → 2 → 1 columns), dashboard split, workflow, pricing, and integrations cleanly down to `360px` viewports.

## 13. Performance Considerations
- Pure CSS/SVG data visualizations avoid heavy third-party charting libraries.
- Lazy route splitting keeps `SynoraPage` and its CSS out of the initial ORQIVON homepage chunk.

## 14. Key Challenges & Solutions
- **Avoiding generic AI SaaS clichés:** Replaced floating blobs and fake metrics with an interactive, structured workspace preview and honest `Demonstration Data` labelling.
- **Honest conversion controls:** Replaced fake login/waitlist flows with a transparent portfolio-concept notice modal.

## 15. Final Concept Outcome
SYNORA stands alongside AURELLE in ORQIVON's **Selected Work** section as a dedicated SaaS product concept showcasing interactive data visualization, filtering UX, and disciplined frontend architecture.

## 16. Honest Limitations
- All metrics, feedback items, integrations, and pricing tiers are illustrative demonstration data.
- No live AI processing, authentication, database, or payment backend is connected.
- Live multi-viewport browser QA was blocked in this sandboxed environment and remains to be spot-checked in a standard desktop browser.


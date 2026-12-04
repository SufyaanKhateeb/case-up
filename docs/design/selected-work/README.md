# Selected-work prototype

Branch: `codex/selected-work-prototype`. Previous approved UI checkpoint:
`ea3d32d` on `codex/placement-project-update`.

A local prototype for all three project-detail pages. Each project has an editorial
headline and its own surface/accent pair in `content/portfolio.ts`. The composition
uses oversized typography, layered desktop/phone previews, contrasting story
chapters, a contribution list and a large next-project link. Placement App adds
its existing product-origin story, engineering decisions, desktop appearance
buttons and a keyboard-accessible comparison range. Chat artwork remains labeled
as illustrative; no new screenshots or product outcomes were invented.

`case-experience.tsx` owns isolated GSAP reveals/parallax and preview controls.
MatchMedia cleans up owned animation on navigation and respects reduced motion.
Text and media render without JavaScript; no additional scroll owner is created.
The homepage, character implementation and production deployment are unchanged.
The prior PlacementStory component remains available for comparison/rollback.

Validation: lint, TypeScript, all 45 existing focused tests and production build
passed in `/private/tmp/case-up-prototype-check`, containing tracked source plus
the new component. Unrelated local character experiments were excluded. Browser
review used the existing npm dev server on port 3003: Placement App at 393×852,
628px and 1440×900; no horizontal overflow at measured phone/desktop sizes;
light/dark desktop switching worked. Next-project navigation rendered Chat and
Portfolio headings, with no console errors captured. Not a complete device,
assistive-technology or reduced-motion browser audit.

`desktop.jpg` records the opening composition at the default browser viewport.
Implementation is isolated on this branch for review; merging and deployment are separate.

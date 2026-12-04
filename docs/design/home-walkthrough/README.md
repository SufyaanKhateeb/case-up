# Guided homepage walkthrough prototype

On `codex/selected-work-prototype`, following the project-page editorial direction.
The three featured sections now use mint, midnight purple and cobalt stages,
large background words, continuous progress-driven decorative turns, softer device
shadows, editorial supporting text and three-part progress rails. Placement App
layers real desktop/mobile media; Chat reveals a clearly labeled illustrative
conversation concept; Portfolio retains its responsive viewport controls.

Copy lives in `walkthroughs` in content/portfolio.ts. Existing scene IDs, tour
anchors, semantic narration rows, bubble skew/tails, title reveals and interactions
are retained. There is no second scrolling owner or new rendering dependency.
The first hero and biography are intentionally outside this pass.

Validation: lint, TypeScript, 45 focused tests and production build passed using
tracked sources in /private/tmp/case-up-walkthrough-check. Browser review on npm
dev port 3003 covered desktop Placement/Chat narration, the Chat reveal button,
and phone layout. Corrected the old narrow header width cap and moved the mobile
sound control out of the new header. Desktop had no horizontal overflow; the
previously observed 6px whole-document phone overflow remains outside this pass.
No console errors were captured. Final responsive adjustments are CSS only.
Screenshots record the prototype during the review, not exact reference parity.

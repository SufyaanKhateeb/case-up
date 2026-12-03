# Biography reference and implementation

Inspected December 4, 2026 at https://www.sebg.ch/. Scope: biography layout and
word-reveal choreography, retaining Sufyaan's own copy and character appearance.
The design-reference skill's Firecrawl capture supplied rendered section classes;
interactive browser inspection verified the actual 628×828 layout and pixels.

## Source evidence

- Homepage `.about`: `relative md:h-[150svh]`.
- Inner stage: `py-[14svh] md:sticky md:top-0 md:h-svh md:content-center md:py-0`.
- Paragraph: `clamp(1.75rem,3.3vw,3.5rem)`, line-height 1.05, tracking -0.03em;
  full-width below 768px, seven columns starting at column six above it.
- Public animation module:
  https://www.sebg.ch/_astro/index.astro_astro_type_script_index_0_lang.-m3mc4oL.js
- Public word helper:
  https://www.sebg.ch/_astro/textAnimations.CAIQTz_e.js
- Biography breakpoint is width >=768px, independent of orientation. Reveal starts
  at section top/viewport top and ends at section bottom/viewport bottom on wide
  screens; on narrow screens both thresholds use viewport 50%.
- Words fade from .12 to 1 with duration .5 and stagger .5, ease none, scrub true.

`source-628.jpg` is the inspected source at the beginning of its biography.
`matched-628.jpg` shows the local adaptation at the corresponding section.
No source writing, recordings or JavaScript bundles were added to runtime assets.

## Local changes

`app/page.tsx` now wraps the biography in `.intro-stage`. The obsolete introduction
note is removed. CSS uses the source's narrow padding/type scale, replaces the
extra 240px mobile spacer, and centers the wide paragraph in a full-height sticky
stage inside the 150svh section. Its dedicated twelve-column measurement also
works at portrait-tablet widths without altering the character's compact grid.
`runtime.tsx` matches the width breakpoint, word opacity, fade duration and stagger.
The current local font weight, palette and supplied biography are retained.

Reduced motion renders fully readable text in normal flow. Native document scroll,
Lenis ownership, character anchors and route cleanup remain unchanged.

## Verification

At 628×828, both source and local stages measured 378.82px high, with 28px text.
The local last word was fully opaque on arrival; scrolling upward restored it to
.12 while the first word stayed revealed. At 1440×900, the section measured 1350px,
the sticky stage 900px, and the paragraph's vertical centering error was zero.
The 393px paragraph remained within the viewport. A separate 6px document overflow
was observed on the phone; no biography element extended beyond its bounds.

## Chapter motion

The same public homepage module supplies the chapter bubble's scroll-velocity
skew: velocity / -350, clamped to ±7 degrees, returning to zero over one second
with `elastic.out(1, 0.35)`. The local implementation uses one owned GSAP tween
and cancels it on route cleanup. Tail aiming compensates for the bubble's skew.

Featured titles use semantic, server-rendered character masks. Their scrubbed
entry timeline runs from chapter top/viewport bottom to chapter top/viewport top.
Letters rise from 150% at timeline .65 with duration .25, stagger amount .1 and
`power3.out`; the project link fades in at .85 for .15. These are the source
settings. Reduced motion and no-JavaScript defaults leave the text readable.

Local browser checks at 1440×900 confirmed hidden, staggered and completed letter
positions, reverse-scroll concealment, velocity-driven bubble skew and a settled
identity transform. No browser console errors were recorded. Lint, TypeScript,
45 focused tests and production build passed in the clean tracked-source copy;
unrelated experimental character artifacts remain outside that validation scope.

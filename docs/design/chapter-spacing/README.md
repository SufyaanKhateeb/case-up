# Chapter spacing correction

The chapter showcase now has three explicit grid tracks: deck, media and progress.
Previews fit the remaining media height with container-query units, reserving room
for their own buttons/sliders. The star is a deck item, not an atmosphere layer
behind the preview. Comparison mode hides the overlapping phone. Mobile chapter
headers use a wrapping row layout instead of the inherited column-wrap behavior
that pushed their links beyond the viewport. Short landscape uses side-by-side
scratch artwork and controls to preserve space.

Browser checks on the npm dev server: desktop 1418×756 and 1280×682, phone393×852,
and short landscape844×390. Measured deck/preview/progress bounds were separate;
comparison mode reported hidden phone and retained slider clearance. The chapter
star was fully visible. Phone View project remained inside393px after the flex
correction. Short-landscape scratch controls were subsequently arranged beside
the preview to improve its usable size. Screenshots show desktop corrections.

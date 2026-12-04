# Hero and character clearance fixes

Applied the approved headline and supporting description, with a primary Explore
my work link to the first guided project. Removed the redundant hero labels and
separate scroll cue. Header contact uses a smaller consistent SVG arrow and an
off-white pill. Shortened the character greeting. Copy remains in the typed
portfolio content module.

The decorative chapter star now has a corner reserved beside the deck, above the
device. The greeting wave uses the outside arm instead of reaching into the hero
or footer text. Footer controls stay in the left content area. Badge transitions
keep a portrait crop until the character is large enough to reveal the body,
preventing a narrow exposed sweatshirt during expansion. A focused regression
test covers that crop and the final uncropped pose.

Validation: lint, TypeScript, all 46 tests and production build passed in a clean
tracked-source snapshot (/private/tmp/case-up-hero-fixes-check). Final headline
block wrapping is a small markup/CSS adjustment after those checks. Browser review
at 1130×828 verified opening, project link, visible chapter star and trick dialog
access; 393×852 confirmed the primary action and description end before the speech
bubble (about 67px clearance after the wrapping fix). Browser viewport overrides
were reset. This does not claim a repeated full-device or every-trick audit.

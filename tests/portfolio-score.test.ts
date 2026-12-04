import { test } from "node:test";
import assert from "node:assert/strict";
import { createPortfolioScore } from "../lib/portfolio-score";
import { readPreference } from "../lib/character-state";

test("sound starts enabled for new visits and preserves an explicit mute", () => {
  assert.equal(readPreference(null, "portfolio-sound", true), true);
  assert.equal(readPreference({ getItem: () => null }, "portfolio-sound", true), true);
  assert.equal(readPreference({ getItem: () => { throw Error("Private mode"); } }, "portfolio-sound", true), true);
  assert.equal(readPreference({ getItem: () => "false" }, "portfolio-sound", true), false);
});

test("score owns one timer and stops scheduling when hidden, muted or disposed", () => {
  let tick = () => {}, starts = 0, stops = 0;
  const notes: string[] = [];
  const score = createPortfolioScore(effect => notes.push(effect), callback => { tick = callback; starts++; return 1 as unknown as ReturnType<typeof setInterval>; }, () => { stops++; });
  assert.equal(notes.length, 0);
  score.setActive(true); score.setActive(true); tick();
  assert.equal(starts, 1); assert.deepEqual(notes, ["ambient", "ambient"]);
  score.setActive(false); score.setActive(false);
  assert.equal(stops, 1);
  score.setActive(true); assert.equal(starts, 2);
  score.dispose(); assert.equal(stops, 2);
});

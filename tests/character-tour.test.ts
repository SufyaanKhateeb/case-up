import { test } from "node:test";
import assert from "node:assert/strict";
import { blendTour, chapterGesture, chapterNarration, chapterTimeline, mobileViewportOffset, sampleTour, storyOpacity, storyProgress, tourPlacement } from "../lib/character-tour";
import { chapterStep } from "../lib/character-state";

const viewport = { width: 1440, height: 900, margin: 40.32, gap: 20.16 };
const hero = tourPlacement("hero", viewport);
const left = tourPlacement("left", viewport);
const right = tourPlacement("right", viewport);
const badge = tourPlacement("badge", viewport);
const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < .01, `${actual} ≠ ${expected}`);

test("toolbar collapse exposes the same amount of torso without changing character scale", () => {
  const safe = 684, canvas = 800;
  const frame = tourPlacement("left", { width:402, height:safe, margin:18, gap:9 });
  for (const visible of [684, 720, 760, 800, 740, 684]) {
    const y = frame.y + mobileViewportOffset(safe, canvas, visible);
    near(visible - y, safe - frame.y);
  }
  assert.equal(mobileViewportOffset(safe, canvas, 400), 0);
  assert.equal(mobileViewportOffset(safe, canvas, 800, 2), 0);
});

test("each rail beat selects the matching narration, including reverse scrolling", () => {
  for (const progress of [.1, .45, .8, .45, .1]) {
    const step = chapterStep(progress);
    for (let index = 0; index < 3; index++) {
      const beat = chapterNarration(progress, index);
      assert.equal(beat.opacity > 0, index === step);
      if (index === step) assert.ok(beat.reveal > 0);
    }
  }
  assert.equal(chapterNarration(1, 2).opacity, 1);
  assert.equal(chapterNarration(1, 2).reveal, 1);
});

test("narration finishes revealing in the first quarter and holds for reading", () => {
  for (let index = 0; index < 3; index++) {
    assert.equal(chapterNarration((index + .27) / 3, index).reveal, 1);
    assert.equal(chapterNarration((index + .8) / 3, index).reveal, 1);
    assert.equal(chapterNarration((index + .8) / 3, index).opacity, 1);
  }
});

test("chapter progress finishes before the pinned stage releases at every layout size", () => {
  for (const stage of [568, 684, 852, 1024]) {
    const top = 1800, height = stage * 2.16;
    const release = top + height - stage;
    assert.equal(chapterTimeline(top, top, height, stage), 0);
    assert.equal(chapterTimeline(release - stage * .1, top, height, stage), 1);
    assert.equal(chapterTimeline(release + 100, top, height, stage), 1);
    assert.ok(chapterTimeline(release - stage * .5, top, height, stage) < 1);
  }
});

test("portrait tablets use the compact grid and keep the hero head inside the page", () => {
  const portrait = { width: 768, height: 1024, margin: 20, gap: 10 };
  const hero = tourPlacement("hero", portrait);
  near(hero.x, portrait.width / 2);
  assert.ok(hero.x - hero.radius > 0 && hero.x + hero.radius < portrait.width);
  const left = tourPlacement("left", portrait), right = tourPlacement("right", portrait);
  near(left.x + right.x, portrait.width);
});

test("landscape anchors match the source grid, head radius, and height", () => {
  near(hero.x, 1179.84); near(hero.y, 540); near(hero.radius, 153);
  near(left.x, 202.68); near(right.x, 1237.32); near(left.radius, 129.6); near(left.y, 588.96);
  const short = tourPlacement("left", { width: 844, height: 390, margin: 23.632, gap: 11.816 });
  near(short.radius, 58.5); near(short.y, 249.6);
});

test("compact guides leave the demo area free and their handles inside the viewport", () => {
  for (const [width, height] of [[320, 568], [375, 667], [393, 852], [768, 1024]]) {
    const view = { width, height, margin:18, gap:9 };
    const left = tourPlacement("left", view), right = tourPlacement("right", view);
    near(left.x + right.x, width);
    assert.ok(left.x - left.radius * 1.3 >= view.margin - .01);
    assert.ok(right.x + right.radius * 1.3 <= width - view.margin + .01);
    assert.ok(left.y - left.radius * 1.2 >= height - Math.max(125, height * .225));
  }
});

test("travel spans the entering viewport, reverses its turn, and never jumps at section edges", () => {
  const anchors = [{ top: 0, frame: hero }, { top: 900, frame: left }, { top: 2250, frame: right }];
  const a = sampleTour(1350, anchors, viewport);
  const middle = sampleTour(1800, anchors, viewport);
  const reverse = sampleTour(1800, anchors, viewport, -1);
  near(a.x, left.x); near(middle.x, (left.x + right.x) / 2);
  near(middle.x, reverse.x); near(middle.radius, reverse.radius);
  assert.ok(middle.turn > .7 && reverse.turn < -.7);
  const end = sampleTour(2250, anchors, viewport);
  near(end.x, right.x); near(end.turn, right.turn);
  assert.ok(Math.abs(sampleTour(2249.99, anchors, viewport).x - end.x) < .01);
  near(sampleTour(0, anchors, viewport).x, hero.x);
});

test("badge collapse interpolates scale logarithmically and a direct seek reaches the latest anchor", () => {
  const middle = blendTour(left, badge, .5, 1, viewport.width);
  near(middle.radius, Math.sqrt(left.radius * badge.radius));
  assert.ok(middle.clip > badge.clip && middle.clip < left.clip);
  const anchors = [{ top: 0, frame: hero }, { top: 2250, frame: left }, { top: 6000, frame: badge }];
  const end = sampleTour(20000, anchors, viewport);
  near(end.x, badge.x); near(end.radius, badge.radius); near(end.clip, 42);
});

test("narration cues and fades use row positions in both scroll directions", () => {
  const first = 2790, height = 378;
  assert.equal(chapterStep(storyProgress(2250, first, height, 900)), 0);
  assert.equal(chapterStep(storyProgress(2718.01, first, height, 900)), 1);
  assert.equal(chapterStep(storyProgress(3096.01, first, height, 900)), 2);
  assert.equal(chapterStep(storyProgress(2500, first, height, 900)), 0);
  assert.equal(storyOpacity(.7, true), 0);
  near(storyOpacity(.53, true), .5);
  assert.equal(storyOpacity(.3, true), 1);
  near(storyOpacity(.12, true), .5);
  assert.equal(storyOpacity(0, true), 0);
  near(storyOpacity(.95, false), .5);
  assert.equal(chapterGesture("intro", 0), null);
  assert.equal(chapterGesture("project-one", 2), "watch");
  assert.equal(chapterGesture("project-two", 2), "thumbs");
});


test("mobile outro fits below footer controls instead of covering their click targets", () => {
  const viewport = { width: 390, height: 844, margin: 18, gap: 9 };
  const footerBottom = 580;
  const frame = tourPlacement("outro", viewport, footerBottom);
  const handleTop = frame.y - frame.radius * 1.2;
  assert.ok(handleTop > footerBottom);
  assert.ok(frame.radius < viewport.height * .12);
  assert.ok(frame.y + frame.radius < viewport.height);
  const tallerText = tourPlacement("outro", viewport, footerBottom + 60);
  assert.ok(tallerText.radius < frame.radius);
  assert.ok(tallerText.y - tallerText.radius * 1.2 > footerBottom + 60);
});

test("badge expansion keeps the travelling sweatshirt inside a portrait crop", () => {
  const outro = tourPlacement("outro", viewport);
  const early = blendTour(badge, outro, .5, 1, viewport.width);
  assert.ok(early.clip < early.radius * 3, "mid-transition body should remain cropped");
  const end = blendTour(badge, outro, 1, 1, viewport.width);
  near(end.clip, outro.clip);
});

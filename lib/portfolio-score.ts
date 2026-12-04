import type { SoundEffect } from "./portfolio-audio";

// The runtime enables this only after browser activation and pauses hidden tabs.
export function createPortfolioScore(
  play: (effect: SoundEffect) => void,
  schedule = (tick: () => void) => setInterval(tick, 1600),
  cancel = (timer: ReturnType<typeof setInterval>) => clearInterval(timer),
) {
  let timer: ReturnType<typeof setInterval> | undefined;
  function setActive(active: boolean) {
    if (!active) { if (timer !== undefined) cancel(timer); timer = undefined; return; }
    if (timer !== undefined) return;
    play("ambient"); timer = schedule(() => play("ambient"));
  }
  return { setActive, dispose: () => setActive(false) };
}

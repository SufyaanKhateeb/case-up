"use client";

import { useEffect, useRef, type MutableRefObject, type RefObject } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { mobileViewportOffset, sampleTour, tourPlacement, type TourAnchor, type TourFrame, type TourKind, type TourViewport } from "@/lib/character-tour";
import { bubbleTail, tailPolygon } from "@/lib/character-interaction";
import type { CharacterState } from "@/lib/character-state";

const initialViewport = { width: 1440, height: 900, margin: 40, gap: 20 };
export function useCharacterTour(stage: RefObject<HTMLElement | null>, state: CharacterState, offset: { x: number; y: number }, reduced: boolean, look: MutableRefObject<{ x: number; y: number }>) {
  const pathname = usePathname();
  const frame = useRef<TourFrame>(tourPlacement("hero", initialViewport));
  const current = useRef({ state, offset }); current.current = { state, offset };
  useEffect(() => {
    const element = stage.current!; if (!element) return;
    const bubble = element.querySelector<HTMLElement>(".speech-bubble")!;
    const handle = element.querySelector<HTMLElement>(".character-grab")!;
    const poster = element.querySelector<HTMLElement>(".character-fallback");
    let viewport: TourViewport = initialViewport, anchors: TourAnchor[] = [];
    let scroll = window.scrollY, lastScroll = scroll, direction = 1, targetDirection = 1;
    let alive = true;
    let hero: HTMLElement | null = null;
    let heroCopy: HTMLElement | null = null;
    let footerClosing: HTMLElement | null = null;
    let speechRadius = 27;
    let chapterBubbles: { element: HTMLElement; stop: number | null; cornerRadius: number }[] = [];
    function measure() {
      const grid = element!.querySelector<HTMLElement>(".character-grid-measure")!;
      const margin = grid.getBoundingClientRect().width;
      // Render on the stable large canvas, but fit the guide into the stable
      // small viewport (browser controls visible). Both share a top-left origin.
      // Toolbar collapse must neither lift the head nor hide it on first load.
      viewport = { width: element!.clientWidth, height: Math.min(element!.clientHeight, grid.clientHeight || element!.clientHeight), margin, gap: margin / 2 };
      hero = document.querySelector<HTMLElement>('.hero[data-character="hero"]');
      heroCopy = hero?.querySelector<HTMLElement>(".hero-copy") ?? null;
      footerClosing = document.querySelector<HTMLElement>(".footer-closing");
      speechRadius = parseFloat(getComputedStyle(bubble).borderTopLeftRadius) || 0;
      chapterBubbles = Array.from(document.querySelectorAll<HTMLElement>(".chapter-bubble"), element => {
        const chapter = element.closest(".project-chapter");
        const rail = chapter?.querySelector<HTMLElement>(".walkthrough-rail");
        const sticky = chapter?.querySelector<HTMLElement>(".chapter-sticky");
        const stop = rail && sticky ? Math.ceil(rail.getBoundingClientRect().bottom - sticky.getBoundingClientRect().top + 14) : null;
        if (stop !== null) element.style.setProperty("--narration-stop-y", `${stop}px`);
        return { element, stop, cornerRadius: parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0 };
      });
      anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-character]")).map((section) => {
        const kind = (section.dataset.tour as TourKind | undefined) ?? (section.dataset.character === "detail" ? "badge" : "error");
        const last = section.lastElementChild as HTMLElement | null;
        // Fit the mobile outro below the text at the document's maximum scroll.
        // Otherwise the guide's HTML handle covers footer links and buttons.
        const textBottom = kind === "outro" && last ? viewport.height - section.offsetHeight + last.offsetTop + last.offsetHeight : undefined;
        return { top: section.getBoundingClientRect().top + window.scrollY, frame: tourPlacement(kind, viewport, textBottom) };
      });
      scroll = window.scrollY; update(0, 1000); element!.dataset.positioned = "true";
    }
    function update(_time: number, delta: number) {
      if (document.hidden) return;
      const actual = window.scrollY;
      if (actual !== lastScroll) targetDirection = Math.sign(actual - lastScroll);
      const dt = Math.min(delta, 64);
      direction += (targetDirection - direction) * (1 - Math.exp(-dt / 180));
      lastScroll = actual;
      scroll = reduced ? actual : scroll + (actual - scroll) * (1 - Math.exp(-dt / 50));
      const base = sampleTour(scroll, anchors, viewport, reduced ? 0 : direction);
      const { state: latest, offset: drag } = current.current;
      const origin = element.getBoundingClientRect();
      const compact = viewport.width < 768 || viewport.height >= viewport.width;
      const footerBubble = compact && latest.chapter === "contact";
      if (compact && latest.chapter === "hero" && heroCopy) base.y = Math.max(base.y, heroCopy.getBoundingClientRect().bottom - origin.top + base.radius * 1.75 + bubble.offsetHeight + 32);
      // The footer can be taller than a phone viewport. Follow its last controls
      // until they scroll above the reserved character area, then anchor below.
      if (footerBubble && footerClosing) base.y = Math.max(base.y, footerClosing.getBoundingClientRect().bottom - origin.top + base.radius * 1.3 + 16);
      if (compact) base.y += mobileViewportOffset(viewport.height, element.clientHeight, window.visualViewport?.height ?? window.innerHeight, window.visualViewport?.scale ?? 1);
      frame.current = { ...base, x: base.x + drag.x, y: base.y + drag.y };
      const { x, y, radius, clip, badge } = frame.current;
      element.style.setProperty("--head-x", `${x}px`); element.style.setProperty("--head-y", `${y}px`); element.style.setProperty("--head-radius", `${radius}px`);
      element.style.setProperty("--character-clip", `${clip}px`);
      element.style.setProperty("--badge-opacity", `${Math.max(0, (badge - .6) / .4)}`);
      handle.style.transform = `translate(${x - radius * 1.3}px,${y - radius * 1.2}px)`;
      handle.style.width = `${radius * 2.6}px`; handle.style.height = `${radius * 4.7}px`;
      const show = latest.mode !== "tour" || ["hero", "contact", "error"].includes(latest.chapter);
      const openingBubble = latest.chapter === "hero";
      // Keep the welcome attached above the head while it gently fades on scroll.
      const fadeProgress = hero && openingBubble && latest.mode === "tour"
        ? Math.max(0, Math.min(1, ((actual - (anchors[0]?.top ?? 0)) / viewport.height - .12) / .3)) : 0;
      const opacity = reduced ? (fadeProgress >= 1 ? 0 : 1) : 1 - fadeProgress * fadeProgress * (3 - 2 * fadeProgress);
      bubble.style.opacity = String(opacity);
      bubble.style.visibility = show && opacity > 0 ? "visible" : "hidden";
      bubble.style.maxWidth = `${Math.min(base.bubble, viewport.width - viewport.margin * 2)}px`;
      let bx = Math.max(viewport.margin, Math.min(viewport.width - viewport.margin - bubble.offsetWidth, x - bubble.offsetWidth / 2));
      let by = y - radius * 1.75 - bubble.offsetHeight - 18;
      if (!openingBubble && (base.beside > .5 || footerBubble)) {
        const left = x < viewport.width / 2;
        const separation = footerBubble ? 1.1 : 1.45;
        bubble.style.maxWidth = `${Math.max(100, Math.min(base.bubble, (left ? viewport.width - x : x) - radius * separation - viewport.margin))}px`;
        bx = left ? x + radius * separation : x - radius * separation - bubble.offsetWidth;
        by = Math.min(y - radius * .4 - bubble.offsetHeight / 2, viewport.height - 80 - bubble.offsetHeight);
        if (footerBubble) {
          const footerText = footerClosing?.getBoundingClientRect();
          if (footerText) by = Math.max(by, footerText.bottom - origin.top + 16);
        }
        bubble.dataset.tail = left ? "left" : "right";
      } else delete bubble.dataset.tail;
      bx = Math.max(viewport.margin, Math.min(viewport.width - viewport.margin - bubble.offsetWidth, bx));
      const bubbleY = Math.max(viewport.margin - origin.top, by);
      bubble.style.transform = `translate(${Math.round(bx)}px,${Math.round(bubbleY)}px)`;
      bubble.style.setProperty("--bubble-tail", tailPolygon(bubbleTail(bubble.offsetWidth, bubble.offsetHeight, { x: x - bx, y: y - bubbleY }, speechRadius)));
      const screenX = x + origin.left, screenY = y + origin.top;
      for (const entry of chapterBubbles) {
        const { element: narration, stop, cornerRadius } = entry;
        // Pin directly to a measured layout stop, independently of document
        // movement and the inner skew. No per-frame offset correction is needed.
        const naturalTop = narration.parentElement!.getBoundingClientRect().top;
        narration.toggleAttribute("data-clamped", compact && !reduced && stop !== null && naturalTop <= stop);
        const rect = narration.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > origin.bottom) continue;
        const width = narration.offsetWidth, height = narration.offsetHeight;
        let target = { x: screenX - rect.left, y: screenY - rect.top };
        // Aim in the bubble's own coordinates while its scroll skew is active.
        // A transformed bounding rectangle is larger than the actual bubble.
        const transform = getComputedStyle(narration).transform;
        if (transform !== "none") {
          const { a, b, c, d } = new DOMMatrixReadOnly(transform);
          const determinant = a * d - b * c;
          if (Math.abs(determinant) > .0001) {
            const px = target.x + Math.min(0, a * width, c * height, a * width + c * height);
            const py = target.y + Math.min(0, b * width, d * height, b * width + d * height);
            target = { x: (d * px - c * py) / determinant, y: (a * py - b * px) / determinant };
          }
        }
        narration.style.setProperty("--bubble-tail", tailPolygon(bubbleTail(width, height, target, cornerRadius)));
      }
      if (poster) { poster.style.width = `${radius * 3.5}px`; poster.style.height = `${radius * 3.5}px`; poster.style.transform = `translate(${x - radius * 1.75}px,${y - radius * 1.4}px)`; }
    }
    function pointer(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const origin = element.getBoundingClientRect();
      look.current = { x: Math.max(-1, Math.min(1, (event.clientX - origin.left - frame.current.x) / viewport.width * 1.4)), y: Math.max(-1, Math.min(1, (event.clientY - origin.top - frame.current.y) / viewport.height * .8)) };
    }
    const observer = new ResizeObserver(measure); observer.observe(document.documentElement); observer.observe(element);
    measure(); gsap.ticker.add(update);
    window.addEventListener("resize", measure); window.addEventListener("pointermove", pointer);
    void document.fonts.ready.then(() => { if (alive) measure(); });
    return () => { alive = false; delete element.dataset.positioned; observer.disconnect(); gsap.ticker.remove(update); window.removeEventListener("resize", measure); window.removeEventListener("pointermove", pointer); };
  }, [pathname, reduced, stage, look]);
  return frame;
}

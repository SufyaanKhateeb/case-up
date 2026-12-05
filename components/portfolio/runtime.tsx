"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { characterReducer, chapterStep, initialCharacter, readPreference, tricks, type CharacterAction, type CharacterState, type Trick } from "@/lib/character-state";
import { chapterNarration, chapterTimeline } from "@/lib/character-tour";
import { createPortfolioAudio, trickSound, type AudioStatus, type SoundEffect } from "@/lib/portfolio-audio";
import { createWordCue } from "@/lib/portfolio-presence";
import { createPortfolioScore } from "@/lib/portfolio-score";
import { useAwayTitle, useIdleCharacter } from "./use-presence";
import { useSmoothScroll } from "./use-smooth-scroll";
import { CharacterShell } from "@/components/character/shell";

type Runtime = {
  character: CharacterState;
  chapterProgress: Record<string, number>;
  dispatch: React.Dispatch<CharacterAction>;
  reducedMotion: boolean;
  returning: boolean;
  sleeping: boolean;
  scrollTo: (target: number) => void;
  accessories: string[];
  equip: (name: string) => void;
  perform: (trick: Trick) => void;
  openTricks: () => void;
  playSound: (effect?: SoundEffect) => void;
};
const RuntimeContext = createContext<Runtime | null>(null);
export function usePortfolio() {
  const value = useContext(RuntimeContext);
  if (!value) throw new Error("Portfolio components require PortfolioRuntime");
  return value;
}

export function PortfolioRuntime({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [character, dispatch] = useReducer(characterReducer, initialCharacter);
  const [chapterProgress, setChapterProgress] = useState<Record<string, number>>({});
  const [reducedMotion, setReducedMotion] = useState(false);
  const [returning, setReturning] = useState(false);
  const [sound, setSound] = useState(true);
  const [audioStatus, setAudioStatus] = useState<AudioStatus>("pending");
  const [accessories, setAccessories] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = useSmoothScroll(pathname, reducedMotion, menuOpen);
  useAwayTitle(pathname);
  const dialog = useRef<HTMLDialogElement>(null);
  const audio = useMemo(() => createPortfolioAudio(undefined, setAudioStatus), []);
  const previousMode = useRef(character.mode);
  const previousCue = useRef("");
  const initialVisit = useRef<boolean | null>(null);
  const trickTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    try { setSound(readPreference(localStorage, "portfolio-sound", true)); } catch { setSound(true); }
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update(); media.addEventListener("change", update);
    try {
      if (initialVisit.current === null) initialVisit.current = readPreference(localStorage, "portfolio-visited");
      setReturning(initialVisit.current);
      localStorage.setItem("portfolio-visited", "true");
    } catch { /* Private browsing must not break the experience. */ }
    return () => {
      media.removeEventListener("change", update);
      clearTimeout(trickTimer.current);
      audio.dispose();
    };
  }, [audio]);
  useEffect(() => {
    audio.setEnabled(sound);
  }, [audio, sound]);

  const playSound = useCallback((effect: SoundEffect = "blip") => { void audio.play(effect); }, [audio]);
  useEffect(() => {
    if (!sound || audioStatus !== "running") return;
    const score = createPortfolioScore(playSound);
    const visibility = () => score.setActive(!document.hidden);
    visibility(); document.addEventListener("visibilitychange", visibility);
    return () => { score.dispose(); document.removeEventListener("visibilitychange", visibility); };
  }, [sound, audioStatus, playSound]);
  useEffect(() => {
    const target = (event: Event) => event.target instanceof Element ? event.target.closest("a,button,summary") : null;
    const hover = (event: Event) => {
      const control = target(event);
      if (!control || control.matches(".sound-toggle") || (event instanceof PointerEvent && (event.pointerType !== "mouse" || (event.relatedTarget instanceof Node && control.contains(event.relatedTarget))))) return;
      playSound("hover");
    };
    const click = (event: Event) => { const control = target(event); if (control?.matches("a")) playSound("navigate"); else if (control?.matches("summary")) playSound("glimmer"); };
    document.addEventListener("pointerover", hover); document.addEventListener("focusin", hover); document.addEventListener("click", click);
    return () => { document.removeEventListener("pointerover", hover); document.removeEventListener("focusin", hover); document.removeEventListener("click", click); };
  }, [playSound]);
  const sleeping = useIdleCharacter(menuOpen || reducedMotion || character.mode !== "tour" || character.chapter === "hidden", playSound);
  useEffect(() => {
    const activationEvents = ["pointerdown", "pointerup", "mousedown", "touchstart", "touchend", "click", "keydown"] as const;
    const unlock = (event: Event) => {
      // The button owns its whole gesture. Global pointerdown activation could
      // otherwise turn its pending Activate action into Mute before click.
      if (event.target instanceof Element && event.target.closest(".sound-toggle")) return;
      const gesture = event.isTrusted && (navigator.userActivation?.hasBeenActive ?? ["mousedown", "touchend", "click", "keydown"].includes(event.type));
      void audio.unlock(gesture);
    };
    const visibility = () => { if (document.hidden) audio.stop(); };
    activationEvents.forEach(event => window.addEventListener(event, unlock, { capture: true, passive: true }));
    document.addEventListener("visibilitychange", visibility);
    return () => {
      activationEvents.forEach(event => window.removeEventListener(event, unlock, true));
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [audio]);
  useEffect(() => {
    const before = previousMode.current; previousMode.current = character.mode;
    if (character.mode === "drag" && before !== "drag") { audio.stop(); playSound("grab"); }
    else if (before === "drag" && character.mode === "tour") { audio.stop(); playSound("drop"); }
    const cue = `${character.chapter}:${chapterStep(character.progress)}`;
    if (character.mode === "tour" && cue !== previousCue.current) {
      const newChapter = previousCue.current.split(":")[0] !== character.chapter;
      previousCue.current = cue;
      if (["hero", "contact", "error"].includes(character.chapter) || character.chapter.startsWith("project")) playSound(newChapter ? "chapter" : "blip");
    }
  }, [audio, character.mode, character.chapter, character.progress, playSound]);

  const perform = useCallback((trick: Trick) => {
    clearTimeout(trickTimer.current);
    dispatch({ type: "trick", trick });
    audio.stop(); playSound(trickSound[trick]);
    setMenuOpen(false);
    trickTimer.current = setTimeout(() => dispatch({ type: "finish" }), reducedMotion ? 1200 : 4200);
  }, [audio, playSound, reducedMotion]);

  const equip = useCallback((name: string) => {
    setAccessories((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
    playSound("pat");
  }, [playSound]);

  useEffect(() => {
    clearTimeout(trickTimer.current);
    audio.stop();
    dispatch({ type: "release" });
    setMenuOpen(false);
    gsap.registerPlugin(ScrollTrigger);
    let stopBubbleSkew = () => {};
    const context = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-character]");
      sections.forEach((section) => {
        const chapter = section.dataset.character!;
        const stage = section.querySelector<HTMLElement>(".chapter-sticky");
        const narration = Array.from(section.querySelectorAll<HTMLElement>(".chapter-line")).map(line => {
          const words = Array.from(line.querySelectorAll<HTMLElement>(".story-word"));
          return { opacity: gsap.quickSetter(line.querySelector(".chapter-bubble"), "opacity"), words, cue: createWordCue(words.length, () => playSound("blip")) };
        });
        const update = (self: ScrollTrigger) => {
          const top = section.getBoundingClientRect().top + window.scrollY;
          const progress = stage ? chapterTimeline(window.scrollY, top, section.offsetHeight, stage.offsetHeight) : self.progress;
          const rounded = Math.round(progress * 1000) / 1000;
          if (stage) {
            setChapterProgress(previous => previous[chapter] === rounded ? previous : { ...previous, [chapter]: rounded });
            const exit = Math.max(0, Math.min(1, (top + section.offsetHeight - stage.offsetHeight - window.scrollY) / Math.max(1, stage.offsetHeight * .08)));
            narration.forEach((line, index) => {
              const beat = chapterNarration(rounded, index, narration.length);
              line.opacity(reducedMotion ? 1 : beat.opacity * exit);
              line.words.forEach((word, i) => { word.style.opacity = String(reducedMotion ? 1 : .12 + .88 * Math.max(0, Math.min(1, beat.reveal * line.words.length - i))); });
              if (!reducedMotion) line.cue(beat.reveal);
            });
          }
          if (self.isActive) {
            dispatch({ type: "chapter", chapter, progress: rounded });
          }
        };
        ScrollTrigger.create({
          trigger: section, start: "top center", end: "bottom center",
          onUpdate: update, onToggle: update, onRefresh: update,
        });
      });
      const landscape = () => window.matchMedia("(min-width: 768px) and (orientation: landscape)").matches;
      if (!reducedMotion) {
        const chapters = gsap.utils.toArray<HTMLElement>(".project-chapter");
        chapters.forEach(chapter => {
          const chars = chapter.querySelectorAll(".title-char");
          const link = chapter.querySelector(".chapter-header > a");
          gsap.set(chars, { yPercent: 150 });
          gsap.timeline({ scrollTrigger: { trigger: chapter, start: "top bottom", end: "top top", scrub: true } })
            .fromTo(chars, { yPercent: 150 }, { yPercent: 0, stagger: { amount: .1 }, duration: .25, ease: "power3.out", immediateRender: false }, .65)
            .fromTo(link, { autoAlpha: 0 }, { autoAlpha: 1, duration: .15, immediateRender: false }, .85);
        });
        if (chapters.length) {
          const setSkew = gsap.quickSetter(".chapter-bubble", "skewY", "deg");
          const motion = { skew: 0 };
          let settle: gsap.core.Tween | undefined;
          ScrollTrigger.create({
            trigger: chapters[0], endTrigger: chapters[chapters.length - 1], start: "top bottom", end: "bottom top",
            onUpdate: self => {
              const compact = !landscape();
              const skew = gsap.utils.clamp(compact ? -3 : -7, compact ? 3 : 7, self.getVelocity() / -350);
              if (Math.abs(skew) <= Math.abs(motion.skew)) return;
              motion.skew = skew;
              settle = gsap.to(motion, { skew: 0, duration: compact ? .45 : 1, ease: compact ? "power2.out" : "elastic.out(1, 0.35)", overwrite: true, onUpdate: () => setSkew(motion.skew) });
            },
          });
          stopBubbleSkew = () => { settle?.kill(); setSkew(0); };
        }
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { y: 36, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 94%", toggleActions: "play none none reverse" },
          });
        });
        const words = gsap.utils.toArray<HTMLElement>(".bio-word");
        if (words.length) {
          const cue = createWordCue(words.length, () => playSound("blip"));
          gsap.set(words, { opacity: .12 });
          gsap.to(words, {
            opacity: 1, duration: .5, stagger: .5, ease: "none", onUpdate: function () { cue(this.progress()); },
            scrollTrigger: { trigger: ".introduction", start: () => innerWidth >= 768 ? "top top" : "top 50%", end: () => innerWidth >= 768 ? "bottom bottom" : "bottom 50%", scrub: true, invalidateOnRefresh: true },
          });
        }
      }
    });
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-character]"));
    const initial = sections.slice().reverse().find((section) => section.getBoundingClientRect().top <= innerHeight * .5) ?? sections[0];
    const initialStage = initial?.querySelector<HTMLElement>(".chapter-sticky");
    const initialProgress = initial && initialStage ? chapterTimeline(window.scrollY, initial.getBoundingClientRect().top + window.scrollY, initial.offsetHeight, initialStage.offsetHeight) : 0;
    dispatch({ type: "chapter", chapter: initial?.dataset.character ?? "hidden", progress: initialProgress });
    let alive = true;
    const initialHash = window.location.hash;
    const refresh = () => ScrollTrigger.refresh();
    void document.fonts.ready.then(() => {
      if (!alive) return;
      refresh();
      // Honor direct chapter links after Next's initial scroll restoration.
      try {
        const id = decodeURIComponent(initialHash.slice(1));
        if (id && window.location.hash === initialHash) {
          if (id === "contact") window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
          else document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
        }
      } catch { /* A malformed URL fragment should not interrupt the page. */ }
    });
    window.addEventListener("load", refresh);
    return () => { alive = false; window.removeEventListener("load", refresh); stopBubbleSkew(); context.revert(); };
  }, [pathname, reducedMotion, audio, playSound]);

  useEffect(() => {
    if (menuOpen) dialog.current?.showModal(); else dialog.current?.close();
  }, [menuOpen]);

  const value = useMemo(() => ({ character, chapterProgress, dispatch, reducedMotion, returning, sleeping, scrollTo, accessories, equip, perform, openTricks: () => { setMenuOpen(true); playSound("bell"); }, playSound }), [character, chapterProgress, reducedMotion, returning, sleeping, scrollTo, accessories, equip, perform, playSound]);

  return <RuntimeContext.Provider value={value}>
    {children}
    <CharacterShell />
    <button className="sound-toggle" data-audio-state={audioStatus} aria-label={sound ? "Mute sound" : "Enable sound"} aria-pressed={sound} title={sound && audioStatus !== "running" ? "Sound starts after your first interaction. Click to mute." : undefined}
      onClick={() => {
      const next = !sound;
      audio.setEnabled(next); setSound(next);
      try { localStorage.setItem("portfolio-sound", String(next)); } catch { /* Storage is optional. */ }
      if (next) void audio.unlock(true).then(ready => { if (ready) playSound("pat"); });
    }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M11 5 5 9H2v6h3l6 4V5Z" />{sound ? <><path d="M15 8c3 2 3 6 0 8M18 5c5 4 5 10 0 14" /></> : <path d="m16 9 6 6m0-6-6 6" />}</svg>
    </button>
    <dialog ref={dialog} className="trick-dialog" onClose={() => setMenuOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setMenuOpen(false); }}>
      <div className="trick-panel">
        <div className="trick-panel-header"><h2>What should I do?</h2><button className="icon-button" aria-label="Close tricks" onClick={() => setMenuOpen(false)}>×</button></div>
        <div className="trick-options">{tricks.map((trick) => <button className="pill" key={trick} onClick={() => perform(trick)}>{trick}<span aria-hidden="true">↗</span></button>)}</div>
        <p>Or grab me and move me around.</p>
      </div>
    </dialog>
  </RuntimeContext.Provider>;
}

export function TrickButton() {
  const { openTricks } = usePortfolio();
  return <button className="text-button" onClick={openTricks}>Do a trick <span aria-hidden="true">↗</span></button>;
}

export function ContactLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const { scrollTo } = usePortfolio();
  return <a className={className} href="#contact" onClick={event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.location.hash !== "#contact") window.history.pushState(null, "", "#contact");
    document.getElementById("contact")?.focus({ preventScroll: true });
    scrollTo(document.documentElement.scrollHeight);
  }}>{children}</a>;
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return <div className="email-row"><a className="contact-email" href={`mailto:${email}`}>{email}</a><button className="copy-email" aria-label="Copy email address" onClick={async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
  }}>{copied ? "Copied!" : "Copy ↗"}</button><span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span></div>;
}

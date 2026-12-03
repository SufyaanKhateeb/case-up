"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/content/portfolio";
import { DeviceFrame } from "@/components/portfolio/project-art";

export function CaseMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".folio-hero-title > span", { yPercent: 110, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.1, stagger: .12, ease: "power3.out" });
      gsap.fromTo(".folio-showcase-desktop", { y: 70, rotate: -3 }, { y: -25, rotate: 1, ease: "none", scrollTrigger: { trigger: ".folio-showcase", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".folio-showcase-phone", { y: 40, rotate: 9 }, { y: -45, rotate: -5, ease: "none", scrollTrigger: { trigger: ".folio-showcase", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".folio-story-block").forEach(block => {
        gsap.from(block, { y: 45, opacity: 0, duration: .85, ease: "power2.out", scrollTrigger: { trigger: block, start: "top 90%", once: true } });
      });
    });
    return () => media.revert();
  }, []);
  return null;
}

export function CaseShowcase({ project }: { project: Project }) {
  const [dark, setDark] = useState(false);
  return <div className="folio-showcase">
    <div className="folio-showcase-top"><span>{project.desktop ? "THE INTERFACE" : "VISUAL EXPLORATION"}</span>{project.comparison && <div className="folio-theme-picker" role="group" aria-label="Preview appearance"><button aria-pressed={!dark} onClick={() => setDark(false)}>Light</button><button aria-pressed={dark} onClick={() => setDark(true)}>Dark</button></div>}<span>DESIGNED TO CONNECT</span></div>
    <span className="folio-orbit" aria-hidden="true">✦</span>
    <div className="folio-device-composition"><div className="folio-showcase-desktop"><DeviceFrame project={dark && project.comparison ? { ...project, desktop: project.comparison } : project} /></div>
    {project.mobile && <div className="folio-showcase-phone"><DeviceFrame project={project} mobile /></div>}
    </div><p className="folio-media-caption">{project.mediaNote ?? (!project.desktop ? "Illustrative exploration; application screenshots are not available yet." : "A closer look at the responsive experience.")}</p>
  </div>;
}

export function CaseComparison({ project }: { project: Project }) {
  const [position, setPosition] = useState(50);
  if (!project.desktop || !project.comparison) return null;
  return <figure className="folio-compare"><div className="folio-compare-images">
    <Image src={project.desktop.src} alt={project.desktop.alt} width={1440} height={900} sizes="90vw" />
    <div style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><Image src={project.comparison.src} alt={project.comparison.alt} width={1440} height={900} sizes="90vw" /></div>
    <span className="folio-compare-divider" style={{ left: `${position}%` }} aria-hidden="true"><span>↔</span></span>
    </div><figcaption><span>One workspace. Two perspectives.</span><label>Compare appearances<input aria-label="Amount of dark appearance shown" type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} /></label></figcaption></figure>;
}

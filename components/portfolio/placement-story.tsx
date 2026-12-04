import Image from "next/image";
import type { Project } from "@/content/portfolio";
import { placementEngineering, placementProductStory } from "@/content/portfolio";
import { DeviceFrame } from "@/components/portfolio/project-art";

const journey = [
  ["01", "Configure", "Typed forms, validation and versioned publishing."],
  ["02", "Review", "Field-level feedback, revisions and verification."],
  ["03", "Connect", "Publish opportunities to the right audience."],
  ["04", "Follow through", "Applications, updates and a recorded history."],
];

export function PlacementStory({ project }: { project: Project }) {
  return <article className="placement-story">
    <header className="placement-opening">
      <p className="eyebrow">PLACEMENT APP / FULL-STACK PRODUCT ENGINEERING</p>
      <h1>Campus, connected.<br /><em>Possibility, ahead.</em></h1>
      <div className="placement-opening-bottom"><p>Started for my college. Growing into a product I want to bring to others—built across the stack, from the student experience to the systems behind it.</p><a href="#product-story" className="pill">The story behind the build <span aria-hidden="true">↓</span></a></div>
    </header>
    <div className="placement-product-stage">
      <div className="placement-stage-label"><span>THE PRODUCT</span><span>DESKTOP + MOBILE ↘</span></div>
      <div className="placement-desktop"><DeviceFrame project={project} /></div>
      <div className="placement-mobile"><DeviceFrame project={project} mobile /></div>
      <p>Latest development preview. The live site may show an earlier release.</p>
    </div>
    <dl className="placement-specs"><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Interface</dt><dd>React · TypeScript · UI SDK · Effect</dd></div><div><dt>Platform</dt><dd>Go · PostgreSQL · Vercel</dd></div></dl>
    <section id="product-story" className="placement-origin" aria-labelledby="product-story-heading"><p className="eyebrow">FROM A COLLEGE PROJECT TO A PRODUCT AMBITION</p><h2 id="product-story-heading">{placementProductStory.heading}</h2><p className="placement-origin-intro">{placementProductStory.introduction}</p><ol className="placement-origin-stages">{placementProductStory.stages.map(stage=><li key={stage.title}><p className="eyebrow">{stage.label}</p><h3>{stage.title}</h3><p>{stage.body}</p></li>)}</ol></section>
    <section className="placement-overview"><p className="eyebrow">MY CONTRIBUTION</p><h2>One product.<br />Work across the stack.</h2><p>{project.summary}</p></section>
    <section className="placement-journey" aria-label="The placement workflow">{journey.map(([number, title, text]) => <div key={number}><span>{number} <span aria-hidden="true">↗</span></span><h3>{title}</h3><p>{text}</p></div>)}</section>
    <section id="engineering-decisions" className="placement-engineering" aria-labelledby="engineering-heading"><p className="eyebrow">ENGINEERING DECISIONS</p><h2 id="engineering-heading">The work behind<br />the interface.</h2><p className="placement-engineering-intro">The interesting problems were between the screens: keeping edits consistent, checking changing permissions and making repeated requests safe.</p><div>{placementEngineering.map((item,index)=><article className="placement-decision" key={item.challenge}><div><span className="eyebrow">0{index+1} / THE CHALLENGE</span><h3>{item.challenge}</h3><p className="placement-decision-skill">{item.skill}</p></div><div><h4>{item.decision}</h4><p>{item.explanation}</p></div></article>)}</div></section>
    <div className="placement-chapters">{project.sections.map((section,index) => <section className="placement-chapter" key={section.title}><div className="placement-chapter-number">0{index + 1} /</div><div><h2>{section.title}</h2><p>{section.body}</p></div></section>)}</div>
    <section className="placement-theme"><div><p className="eyebrow">A DIFFERENT LIGHT</p><h2>Same workspace.<br />Your preference.</h2><p>Light and dark appearances, with a responsive interface that makes room for the work.</p></div><div className="placement-theme-pair">{[project.desktop,project.comparison].map((media,index) => media && <figure key={media.src}><Image src={media.src} alt={media.alt} width={1280} height={720} sizes="(max-width: 767px) 90vw, 46vw" /><figcaption>{index === 0 ? "01 / LIGHT" : "02 / DARK"}</figcaption></figure>)}</div></section>
    <section className="placement-closing"><p className="eyebrow">EXPLORE THE BUILD</p><h2>The details<br />are in the work.</h2><div><a className="pill" href={project.url} target="_blank" rel="noopener noreferrer">Open Placement App <span aria-hidden="true">↗</span></a>{project.repositories?.map(repo=><a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer">{repo.label} source ↗</a>)}</div></section>
  </article>;
}

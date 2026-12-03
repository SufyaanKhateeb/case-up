import Image from "next/image";
import type { Project } from "@/content/portfolio";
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
      <div className="placement-opening-bottom"><p>A college placement and communication platform connecting students with opportunities, applications and the coordinators helping them take their next step.</p><a href={project.url} target="_blank" rel="noopener noreferrer" className="pill">Explore the live app <span aria-hidden="true">↗</span></a></div>
    </header>
    <div className="placement-product-stage">
      <div className="placement-stage-label"><span>THE PRODUCT</span><span>DESKTOP + MOBILE ↘</span></div>
      <div className="placement-desktop"><DeviceFrame project={project} /></div>
      <div className="placement-mobile"><DeviceFrame project={project} mobile /></div>
      <p>Actual public-site captures. Workspaces require sign-in.</p>
    </div>
    <dl className="placement-specs"><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>Interface</dt><dd>React · TypeScript · UI SDK · Effect</dd></div><div><dt>Platform</dt><dd>Go · PostgreSQL · Vercel</dd></div></dl>
    <section className="placement-overview"><p className="eyebrow">THE IDEA</p><h2>A process that<br />stays connected.</h2><p>{project.summary}</p></section>
    <section className="placement-journey" aria-label="The placement workflow">{journey.map(([number, title, text]) => <div key={number}><span>{number} <span aria-hidden="true">↗</span></span><h3>{title}</h3><p>{text}</p></div>)}</section>
    <div className="placement-chapters">{project.sections.map((section,index) => <section className="placement-chapter" key={section.title}><div className="placement-chapter-number">0{index + 1} /</div><div><h2>{section.title}</h2><p>{section.body}</p></div></section>)}</div>
    <section className="placement-theme"><div><p className="eyebrow">A DIFFERENT LIGHT</p><h2>Same workspace.<br />Your preference.</h2><p>Light and dark appearances, with a responsive interface that makes room for the work.</p></div><div className="placement-theme-pair">{[project.desktop,project.comparison].map((media,index) => media && <figure key={media.src}><Image src={media.src} alt={media.alt} width={1280} height={720} sizes="(max-width: 767px) 90vw, 46vw" /><figcaption>{index === 0 ? "01 / LIGHT" : "02 / DARK"}</figcaption></figure>)}</div></section>
    <section className="placement-closing"><p className="eyebrow">EXPLORE THE BUILD</p><h2>The details<br />are in the work.</h2><div><a className="pill" href={project.url} target="_blank" rel="noopener noreferrer">Open Placement App <span aria-hidden="true">↗</span></a>{project.repositories?.map(repo=><a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer">{repo.label} source ↗</a>)}</div></section>
  </article>;
}

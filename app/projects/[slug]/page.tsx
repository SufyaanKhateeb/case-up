import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { sharingImage } from "@/lib/social-metadata";
import { ShootingStar } from "@/components/portfolio/shooting-star";
import { caseDirections, getNextProject, getProject, placementEngineering, placementProductStory, projects } from "@/content/portfolio";
import { CaseComparison, CaseMotion, CaseShowcase } from "@/components/portfolio/case-experience";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return { title: project.title, description: project.summary, openGraph: { title: project.title, description: project.summary, url: `/projects/${project.slug}`, images: [sharingImage] }, twitter: { card: "summary_large_image", title: project.title, description: project.summary, images: [sharingImage.url] }, robots: project.status !== "ready" ? { index: false, follow: false } : undefined };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug); if (!project) notFound();
  const next = getNextProject(project.slug)!;
  const direction = caseDirections[project.slug];
  const links = [...(project.repositories ?? []), ...(project.repositoryUrl ? [{ label: "Source", url: project.repositoryUrl }] : []), ...(project.url ? [{ label: "Visit site", url: project.url }] : [])];
  return <main id="main" className={`folio-case folio-${project.slug}`} data-character="detail" style={{ "--folio-accent": direction.accent, "--folio-surface": direction.surface } as CSSProperties}>
    <CaseMotion key={project.slug} />
    <header className="folio-nav"><Link href="/#work" className="folio-brand"><span className="folio-signature" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" focusable="false"><path d="M24 3C27.5 16 32 20.5 45 24C32 27.5 27.5 32 24 45C20.5 32 16 27.5 3 24C16 20.5 20.5 16 24 3Z" fill="currentColor" /></svg></span><span>Sufyaan Khateeb<br /><small>Selected work</small></span></Link><nav aria-label="Project links">{links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true"> ↗</span></a>)}<Link href="/#work" className="folio-close" aria-label="Back to all work" title="Back to all work"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18" /></svg></Link></nav></header>
    <article>
      <header className="folio-opening"><div className="folio-kicker"><span>{project.title}</span><span>{project.role}</span></div><h1 className="folio-hero-title"><span>{direction.first}</span><span>{direction.second}</span></h1><div className="folio-opening-bottom"><p>{direction.kicker}</p><a href="#product-story">Discover the project <span aria-hidden="true">↓</span></a></div></header>
      <CaseShowcase project={project} />
      <div className="folio-specs"><span>THE BRIEF</span><p>{project.role}</p><div>{project.stack.map(item => <span key={item}>{item}</span>)}</div></div>
      <section id="product-story" className="folio-intro folio-story-block"><p className="folio-label">THE IDEA</p><div><h2>{direction.idea}</h2><p>{project.summary}</p></div></section>
      {project.slug === "placement-app" && <section className="folio-origin folio-story-block"><div className="folio-section-heading"><p className="folio-label">FROM PERSONAL TO PRODUCT</p><h2>It started<br />on my campus.</h2></div><div className="folio-origin-track">{placementProductStory.stages.map(stage => <article key={stage.title}><span className="folio-label">{stage.label}</span><h3>{stage.title}</h3><p>{stage.body}</p></article>)}</div></section>}
      <section className="folio-build folio-story-block"><div className="folio-section-heading"><p className="folio-label">MY CONTRIBUTION</p><h2>From the surface<br />to the system.</h2></div><ul>{project.contributions.map(item => <li key={item}><span aria-hidden="true">✦</span>{item}</li>)}</ul></section>
      <div className="folio-story-chapters">{project.sections.map((section,index) => <section className="folio-chapter folio-story-block" key={section.title}><div className="folio-chapter-side"><span className="folio-label">{project.title}</span><span className="folio-chapter-star" aria-hidden="true">✦</span></div><div><h2>{section.title}</h2><p>{section.body}</p>{section.media && <figure className="folio-detail-media"><Image src={section.media.src} alt={section.media.alt} width={1600} height={1000} sizes="(max-width: 767px) 90vw, 65vw" /></figure>}</div>{index === 0 && project.slug === "real-time-chat" && <div className="folio-signal" aria-label="Illustration of a message travelling between client and server"><span>React interface</span><i aria-hidden="true" /><span>WebSocket</span><i aria-hidden="true" /><span>Node.js / Express</span></div>}</section>)}</div>
      {project.slug === "placement-app" && <section className="folio-engineering folio-story-block"><p className="folio-label">BEHIND THE INTERFACE</p><h2>The interesting part?<br /><em>Between the screens.</em></h2><div>{placementEngineering.map(item => <article key={item.challenge}><p className="folio-label">{item.skill}</p><h3>{item.challenge}</h3><h4>{item.decision}</h4><p>{item.explanation}</p></article>)}</div></section>}
      {project.comparison && <section className="folio-theme-section folio-story-block"><p className="folio-label">A CHANGE OF PERSPECTIVE</p><h2>Different light.<br />Same attention to detail.</h2><CaseComparison project={project} /></section>}
    </article>
    <Link href={`/projects/${next.slug}`} className="folio-next"><span className="folio-label">KEEP EXPLORING / NEXT PROJECT</span><strong>{next.title}</strong><span className="folio-next-arrow" aria-hidden="true">↗</span><span className="folio-next-note">Another idea, brought to life.</span></Link>
    <footer className="folio-footer"><Link href="/">Sufyaan Khateeb <ShootingStar className="folio-footer-signature" /></Link><Link href="/#contact">Have something in mind? Let’s talk.</Link></footer>
  </main>;
}

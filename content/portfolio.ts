export type ProjectMedia = { src: string; alt: string };
export type Project = {
  slug: string;
  title: string;
  year?: string;
  role: string;
  stack: string[];
  summary: string;
  contributions: string[];
  color: string;
  ink: string;
  illustration: "orb" | "terrain" | "type";
  status: "placeholder" | "draft" | "ready";
  previewCopy: { firstLine: string; emphasis: string };
  url?: string;
  repositoryUrl?: string;
  repositories?: { label: string; url: string }[];
  thumbnail?: ProjectMedia;
  desktop?: ProjectMedia;
  mobile?: ProjectMedia;
  tablet?: ProjectMedia;
  comparison?: ProjectMedia;
  comparisonLabel?: string;
  mediaNote?: string;
  sections: { title: string; body: string; media?: ProjectMedia }[];
};

// Projects/links come from content-test@9471953. Profile and employment are
// updated from the two latest résumés supplied by Sufyaan in this chat.
export const portfolio = {
  name: "Sufyaan Khateeb",
  shortName: "Sufyaan",
  title: "Software engineer",
  headline: { firstLine: "I build software", secondLine: "for a", emphasis: "better future." },
  biography: "I’m a software engineer building reliable backend systems and data pipelines with Python, Java and Go. From event-driven orchestration to thoughtful interfaces, I connect the pieces that make software work.",
  availability: "Let’s talk about what we can build together.",
  email: "sufyaankhateeb@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/SufyaanKhateeb" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sufyaan-khateeb-0aba27208" },
  ],
  resume: {
    url: "/resume/Sufyaan_resume_fullstack.pdf", label: "Résumé", date: "September 2026",
    variants: {
      fullstack: {
        label: "Software engineering", route: "/resume", url: "/resume/Sufyaan_resume_fullstack.pdf",
        filename: "Sufyaan_resume_fullstack.pdf",
        pages: [
          { src: "/resume/fullstack-1.jpg", alt: "Software engineering résumé page 1: backend summary and Wells Fargo and CAST Software experience" },
          { src: "/resume/fullstack-2.jpg", alt: "Software engineering résumé page 2: technical skills and education" },
        ],
      },
      data: {
        label: "Data engineering", route: "/resume/data", url: "/resume/Sufyaan_resume_data.pdf",
        filename: "Sufyaan_resume_data.pdf",
        pages: [{ src: "/resume/data-1.jpg", alt: "Data engineering résumé: summary, Wells Fargo and CAST Software experience, technical skills and education" }],
      },
    },
  },
  experience: [
    {
      role: "Software Engineer", company: "Wells Fargo", period: "June 2025 – Present",
      summary: "Building reliable backend orchestration and event-driven data pipelines, with AI-assisted tooling to automate complex migrations.",
      contributions: [
        "Designed an orchestration platform with AI-driven assistants, reducing manual developer effort for new data ingestions by 95%.",
        "Built Kafka-backed pipelines and optimized BigQuery partitioning and clustering, cutting query spend by 99%.",
        "Added source/destination configuration, SQL templating and validation to onboard data sources 4× faster.",
        "Implemented monitoring, alerting and automated remediation, bringing critical incident resolution from days to hours.",
      ],
    },
    {
      role: "Junior Full Stack Software Engineer", company: "CAST Software", period: "September 2023 – June 2025",
      summary: "Worked across enterprise authentication, API gateways, distributed scheduling and product interfaces.",
      contributions: [
        "Led SSO/OAuth2 integration across microservices and engineered gateway work that reduced end-to-end API latency by 40%.",
        "Contributed retry and circuit-breaker patterns to a distributed job scheduler, raising successful completion rates by 30–40%.",
        "Unified product frontends and documented secure Docker/Kubernetes deployment patterns.",
      ],
    },
    {
      role: "Software Engineering Intern", company: "CAST Software", period: "January 2023 – August 2023",
      summary: "Built tools to support backend performance and everyday developer workflows.",
      contributions: [
        "Built a multithreaded log parser.",
        "Developed a VS Code extension to automate CI workflows.",
      ],
    },
  ],
  skills: [
    { label: "Backend", items: ["Python", "Java", "Go", "Spring Boot", "Node.js", "REST APIs"] },
    { label: "Data & systems", items: ["SQL", "Kafka", "Airflow", "BigQuery", "PostgreSQL", "Distributed systems"] },
    { label: "Cloud & delivery", items: ["AWS", "GCP", "Docker", "Kubernetes", "Jenkins", "GitHub Actions"] },
    { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  ],
  education: { degree: "B.E. in Information Science", institution: "M.S. Ramaiah Institute of Technology", period: "2019–2023" },
  dialogue: {
    welcome: "Hi, I’m Sufyaan. Scroll down and I’ll show you around.",
    returning: "Hey, you’re back! Ready for another look?",
    intro: "Interfaces, services, and the connections between them.",
    work: "A few things I’ve been building.",
    contact: "Have something in mind? Let’s talk.",
    error: "Something’s missing. My accessories, too!",
  },
};

export const projects: Project[] = [
  {
    slug: "placement-app", title: "Placement App", role: "Full-stack development",
    stack: ["React", "TypeScript", "UI SDK", "Effect", "Go", "PostgreSQL", "Vercel"],
    color: "#173344", ink: "#f8f9f2", illustration: "orb", status: "ready",
    previewCopy: { firstLine: "Your next", emphasis: "opportunity." },
    url: "https://placement-app-beta.vercel.app/",
    thumbnail: { src: "/projects/placement-app/desktop-light.jpg", alt: "Placement App’s deployed homepage in light mode, with user and administrator sign-in entry points" },
    desktop: { src: "/projects/placement-app/desktop-light.jpg", alt: "The live Placement App homepage: Training & Placements, with links to forms, registration and admin sign-in" },
    mobile: { src: "/projects/placement-app/mobile.jpg", alt: "Placement App’s responsive homepage on a mobile screen" },
    comparison: { src: "/projects/placement-app/desktop-dark.jpg", alt: "The same deployed Placement App homepage in dark mode" },
    comparisonLabel: "Compare light and dark themes",
    mediaNote: "Live homepage shown. User and admin workspaces require sign-in.",
    summary: "A college placement and communication platform for students and placement coordinators. It brings opportunities, applications, verification and relevant updates into one connected experience, built with React, Go and PostgreSQL.",
    contributions: [
      "Built a typed form builder with validation rules, shared drafts and immutable published versions.",
      "Implemented submission review, field-specific change requests, verification and traceable access grants.",
      "Added targeted job publishing, a searchable opportunity feed and permission-scoped applicant lists.",
      "Built in-app application forms, answer updates, application history and user/admin notifications.",
      "Implemented Google sign-in, email-code verification, custom roles, admin invitations and access auditing.",
      "Added an organization data connector and a release workflow for the React UI, Go API and Neon migrations.",
    ],
    repositories: [
      { label: "Frontend", url: "https://github.com/sufyaankhateeb/placement-app-ui" },
      { label: "Backend", url: "https://github.com/sufyaankhateeb/placement-app-api" },
    ],
    sections: [
      { title: "Forms that keep their context", body: "Admins can build forms with typed fields and validation rules, preview them, and publish a version for users to complete. Shared drafts use revision checks so an older save cannot overwrite newer work. Submissions retain their original form version, prevent duplicates, and stay on the same record through requested revisions. Reviewers can approve a response or leave field-specific feedback; approval records verification and can unlock a follow-up form or grant an eligible role." },
      { title: "From opportunity to follow-through", body: "The job composer lets coordinators save drafts, choose verified audiences and roles, preview a post, and publish it to eligible users. The latest repository work adds a searchable feed with company identity, deadlines and Apply states, optional in-app application forms, and permission-scoped applicant lists. When questions change, existing applicants can update their answers without losing their original receipt. My Applications preserves recorded answer history, while an in-app inbox connects users and admins to relevant submissions, reviews and opportunities. These newer workflows are implemented on main; their production promotion is tracked separately." },
      { title: "Identity and access, throughout", body: "Password and Google sign-in establish identity, with email-code verification and account-linking safeguards. Protected API requests resolve current database-backed permissions and check record ownership. Admins can manage custom roles, invite or promote administrators, and inspect access changes. Approval-based grants remain linked to the submission that created them, keeping verification separate from administrator privileges.", media: { src: "/projects/placement-app/sign-in.jpg", alt: "The deployed Placement App user sign-in screen, offering Google and email sign-in with a separate admin entry point" } },
      { title: "Two repositories. One application.", body: "The frontend uses React, TypeScript, UI SDK components and Effect; the Go REST API stores application data in Neon PostgreSQL. A paired GitHub Actions release builds both repositories, applies migrations and promotes them to one HTTPS origin on Vercel. The newest data connector accepts versioned organization records, matches verified accounts and reports updated, unchanged and rejected rows. Manual and scheduled runs share a PostgreSQL lock to prevent overlap. Its production source and recurring scheduler still need configuration." },
    ],
  },
  {
    slug: "real-time-chat", title: "Real-Time Chat App", role: "Full-stack development",
    stack: ["React", "Node.js", "Express", "WebSocket"],
    color: "#bca8eb", ink: "#121212", illustration: "terrain", status: "draft",
    previewCopy: { firstLine: "A little", emphasis: "connection." },
    url: "https://chat-app.sufyaankhateeb.site/",
    repositoryUrl: "https://github.com/SufyaanKhateeb/chat-app",
    summary: "A real-time chat application combining a React interface with custom authentication and socket-based communication.",
    contributions: [
      "Developed the frontend and backend for a real-time chat application.",
      "Implemented custom authentication and socket-based communication.",
    ],
    sections: [
      { title: "Built around conversation", body: "This project brings together a React interface and real-time communication, with a Node.js and Express backend." },
      { title: "Under the surface", body: "Custom authentication and WebSocket communication underpin the application. The public repository contains the implementation, and the live link points to the original deployment." },
    ],
  },
  {
    slug: "portfolio", title: "Personal Portfolio", role: "Design & development",
    stack: ["Next.js", "React", "TypeScript", "GSAP", "Three.js"],
    color: "#fae767", ink: "#121212", illustration: "type", status: "ready",
    previewCopy: { firstLine: "Ideas,", emphasis: "in motion." },
    repositoryUrl: "https://github.com/SufyaanKhateeb/case-up",
    thumbnail: { src: "/projects/portfolio/desktop-1920.jpg", alt: "The portfolio homepage with blue grid, oversized headline and shooting-star character" },
    desktop: { src: "/projects/portfolio/desktop-1920.jpg", alt: "Desktop view of Sufyaan’s portfolio homepage" },
    mobile: { src: "/projects/portfolio/mobile.jpg", alt: "Mobile view of Sufyaan’s portfolio homepage" },
    summary: "My personal space on the web: an evolving portfolio built around expressive typography, scroll-driven storytelling and a playful interactive character.",
    contributions: [
      "Built a responsive portfolio with Next.js, React and TypeScript.",
      "Added scroll-driven animation, project case studies and local interactive previews.",
      "Personalized a procedural 3D character with a shooting-star sweatshirt and sunglasses.",
    ],
    sections: [
      { title: "A place for my work", body: "This portfolio brings my projects, experience and contact details into one place. The latest version takes its visual and interaction direction from sebg.ch, adapted with my writing and shooting-star identity." },
      { title: "Personality through interaction", body: "Native document scrolling and GSAP coordinate the project chapters. A procedural Three.js character moves through the page, with HTML narration, optional sound, playful tricks and a detailed fallback portrait." },
      { title: "Built to adapt", body: "Project records and narration live in typed local content modules. Responsive layouts, keyboard alternatives and reduced-motion support keep the work accessible across different screens and preferences." },
    ],
  },
];

// Stable scene IDs preserve choreography while project URLs reflect the real work.
export const scenes = projects.slice(0, 3).map((project, index) => ({
  id: `project-${["one", "two", "three"][index]}`,
  projectSlug: project.slug,
  side: index === 1 ? "right" : "left",
  demo: (["compare", "scratch", "variants"] as const)[index],
  dialogue: [
    ["First up: connecting students with their next opportunity.", "React on the frontend. Go and PostgreSQL behind the scenes.", "Compare light and dark, then explore the live app."],
    ["Next, a real-time chat application.", "Custom authentication meets socket-based communication.", "Scratch to reveal the preview, then explore the project."],
    ["And this is my own little corner of the web.", "Typography, motion, and a character with a few tricks.", "Switch the views to explore the responsive layout."],
  ][index],
}));

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return index < 0 ? undefined : projects[(index + 1) % projects.length];
}

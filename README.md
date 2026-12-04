# Case-up — Sufyaan Khateeb’s portfolio

A portfolio inspired by [sebg.ch](https://www.sebg.ch/): bold typography, colored
project chapters, scroll-driven storytelling, a dithered 3D guide, interactive
previews, project case studies, and a dress-up 404.

Built with Next.js 16 App Router, React 19, TypeScript 6, Tailwind CSS 4, GSAP, Three.js,
and React Three Fiber 9. Funnel Display is hosted locally with its OFL license.

## Run locally

Use Node.js 22 (validated with 22.19.0) and npm:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables, API keys,
backend, or remote fonts are needed.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

With a server running, `npm run test:routes` checks HTML rendering and HTTP status
codes for the homepage, case studies, and missing routes. Set `PORTFOLIO_TEST_URL`
to test another local port.

## Personalization and current milestone

The interaction system and responsive page structure are implemented. Content from
`content-test` supplies social links and three real project records. The latest
supplied résumés now provide the biography, Wells Fargo/CAST experience and skills.
Placement App uses real desktop/mobile captures, a live link and an updated case
study sourced from completed Linear work and both repositories. Its latest source
features and pending production rollouts are distinguished in the case study.
Chat still uses a labeled illustrative preview while screenshots are pending. `/resume` previews and
downloads the latest software-engineering PDF; `/resume/data` provides the
data-engineering version. The character retains its procedural rig,
shooting-star sweatshirt and sunglasses; a custom likeness concept is available
in `docs/design/character-msk-concept.png` for review.

- [Content checklist](docs/CONTENT.md): what to supply and how to integrate it.
- [Character configuration](docs/CHARACTER-ASSETS.md): appearance, poses, fallback,
  and optional future personalization.
- [Character reference](docs/CHARACTER-REFERENCE.md): source inspection and reconstruction.
- [Reference and QA notes](docs/REFERENCE.md): design baseline and validation scope.
- [AI guidance](AGENTS.md): architecture and working conventions.

## Source map

| Path | Purpose |
| --- | --- |
| `content/portfolio.ts` | Identity, draft copy, project records, scene configuration |
| `content/character.ts` | Character asset manifest |
| `app/page.tsx` | Server-rendered homepage and three featured chapters |
| `app/projects/[slug]/page.tsx` | Statically generated case studies |
| `app/404/`, `app/not-found.tsx` | Dress-up scene and real HTTP 404 handling |
| `components/portfolio/` | Runtime, scroll director, demo controls, local art |
| `components/character/` | Shared shell, procedural model, articulated motion, dither renderer |
| `lib/character-state.ts` | Interaction priority, chapter selection, preferences |
| `lib/character-tour.ts` | Grid anchors, continuous scroll travel, narration timing |
| `app/globals.css` | Design system, layouts, responsive and reduced-motion styles |
| `tests/`, `scripts/check-routes.mjs` | Behavior tests and HTTP smoke checks |

The previous loader/header and Locomotive Scroll initialization have been retired.
Unreferenced legacy SVGs, utility components, and asset files remain available.
Production is hosted on Vercel at [sufyaankhateeb.site](https://sufyaankhateeb.site).

## Version history

- `1.0.0`: the original `main` portfolio, commit `432a5e8`.
- `2.0.0`: the latest `content-test` portfolio, commit `9471953`.
- `3.0.0`: the color-character portfolio.
- `v3.1.0`: the preferred procedural character with mobile anchoring, continuously
  aimed speech tails, smooth scrolling, synthesized sound (muted on load), idle
  behavior, consistent work-card effects and responsive chapter spacing.

The v3.1.0 release restored the preferred backup implementation with Node
22 and Next.js 14.2.35. Experimental color-model
routes and assets remain available in Git history and on `codex/color-character`.

## Dependency maintenance

The security-upgrade branch updates the active framework/rendering stack together
and removes unused legacy animation dependencies. See [dependency notes](docs/DEPENDENCIES.md)
for supported versions, migration details and validation.

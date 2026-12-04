# Placement App content and media

Reviewed December 3, 2026. The portfolio update describes completed implementation
work, rather than treating the project's backlog or acceptance criteria as shipped
features. No adoption, hiring outcomes or performance metrics are inferred.

## Sources

- [Linear project](https://linear.app/placement-app/project/placement-app-d1baa6ef1c7c)
- [Frontend repository](https://github.com/SufyaanKhateeb/placement-app-ui)
- [Backend repository](https://github.com/SufyaanKhateeb/placement-app-api)
- [Production application](https://placement-app-beta.vercel.app/)
- [Frontend dependencies](https://github.com/SufyaanKhateeb/placement-app-ui/blob/main/package.json)
- [Application history implementation](https://github.com/SufyaanKhateeb/placement-app-ui/blob/main/src/routes/jobs/my-applications.tsx)
- [Backend setup and release workflow](https://github.com/SufyaanKhateeb/placement-app-api/blob/main/README.md)
- [Organization connector contract](https://github.com/SufyaanKhateeb/placement-app-api/blob/main/docs/student-sync.md)

The completed-issue query included archived issues and returned no further pages.
Full issue details were reviewed for the main feature groups below. The project
description still contains open decisions; it is not the implementation baseline.

| Implemented area | Completed Linear evidence |
| --- | --- |
| Google sign-in, verification and account linking | PLA-5, PLA-17 |
| Typed form builder, validation and versioned publishing | PLA-6 |
| Duplicate-safe submissions, review and field-specific revisions | PLA-9, PLA-12, PLA-20 |
| Verification, follow-up access and role grants | PLA-14 |
| Custom roles, permission checks, audit, invitations and Super Admin | PLA-21, PLA-19, PLA-28 |
| React/UI SDK/Effect migration and interface refinement | PLA-24, PLA-15, PLA-34 |
| REST contract and paired Vercel deployment | PLA-23, PLA-22 |
| Targeted publication, composer and audience preview | PLA-27, PLA-29 |
| Searchable opportunity feed and company identity | PLA-32 |
| Applications, applicant lists, attached forms and revision prompts | PLA-31, PLA-41, PLA-42 |
| My Applications and retained answer history | PLA-44 |
| User/admin inbox, unread state and access-checked destinations | PLA-43 |
| Versioned organization data connector and run reporting | PLA-26 |

Issue links use `https://linear.app/placement-app/issue/PLA-<number>`.
The student-facing application history records receipts and answer updates; it
does not provide hiring-decision statuses. Notification delivery is in-app, not
email or push. Student sync stores academic records for future eligibility use;
do not describe automated CGPA-based eligibility filtering as implemented.

## Production boundaries

PLA-22 confirms a successful same-origin React/Go release on Vercel with Neon
migrations. PLA-6, PLA-12 and PLA-14 were included; PLA-21 confirms a subsequent
production access-control rollout. PLA-29 confirms the core composer release.
The live public homepage and Google/email sign-in screen loaded during this review.

PLA-31, PLA-32, PLA-43 and PLA-44 explicitly separate their merged implementations
from production promotion. PLA-26 also requires production source and external
recurring scheduler configuration. The portfolio describes these as repository
work and preserves those rollout qualifications. Do not remove them based solely
on an issue's Done status. No authenticated production workflow was tested.

Vercel account inspection was unavailable to the connected tool (team access was
not authorized). The public site, repository sources and recorded Linear release
checkpoints were sufficient for this content update; no Vercel settings changed.

## Screenshots

These are unaltered browser JPEG captures of the public production site, without
account creation, credentials, fixture data or private student information.

| File under `public/projects/placement-app/` | View | Size |
| --- | --- | --- |
| `desktop-light.jpg` | Public homepage, light theme | 1280×720 |
| `desktop-dark.jpg` | Same homepage, dark theme | 1280×720 |
| `mobile.jpg` | Public homepage, light theme | 393×852 |
| `sign-in.jpg` | Public user sign-in, light theme | 628×828 |

Desktop captures use the browser's original viewport. Mobile was captured at the
portfolio phone viewport; temporary sizing was reset afterwards. Both light and
dark screenshots use the same homepage and framing, making the chapter comparison
an actual theme comparison. Theme selection was restored to dark after capture.
Authenticated workspace screenshots remain a future content improvement.

## Portfolio verification

The updated portfolio was reviewed with `npm run dev` on port 3003. Desktop
1440×1000 and phone 393×852 case-study layouts have no horizontal overflow; all
four header links fit on the phone. The first chapter renders actual desktop and
mobile media, and the theme comparison responds to keyboard input (50% to 51%).
The work collection uses the same desktop media through its shared device frame.

Lint, TypeScript, all 45 existing behavior tests and the Next.js 14.2.35 production
build pass in a clean source snapshot. Unrelated local character experiments are
excluded from that snapshot. HTTP/SSR checks pass for all portfolio routes,
unknown-route 404s, existing assets and the four new JPEGs. No authenticated
Placement App testing, physical-device testing or portfolio deployment was done.

Review captures under `docs/design/placement-app/`:

- `case-study-desktop.jpg`
- `case-study-mobile.jpg`
- `theme-comparison-desktop.jpg`

## Design refinement

The portfolio now uses a dedicated `PlacementStory` server component: editorial
opening, one desktop/phone showcase, a workflow explanation, readable case-study
chapters, a theme gallery and source links. The repeated homepage device galleries
are removed from this project's detail page. Other projects retain their layout.

The actual frontend landing-page redesign is implemented separately in
`/private/tmp/placement-app-ui-design` on `codex/placement-landing-design`.
It replaces the sparse animated background with a responsive editorial layout and
an explanatory workflow graphic. Existing SDK buttons, permission-derived signed-in
entry points, theme support and sign-in destinations remain. No backend or
production data changed. Local API availability is separate from the design preview.
The `app-redesign-*.jpg` images are development previews, not production captures;
the portfolio's public project media remains the real deployed screenshots.

Design validation: the portfolio's updated component passes lint, TypeScript and
production build. Desktop and mobile previews fit without horizontal overflow.
The frontend build and ESLint pass (two warnings in unchanged shared components).
Its browser suite passes 38 of 43 tests, including public header alignment and
mobile navigation. Five existing job-composer scenarios fail when keyboard-selecting
an application form. The role-only scenario reproduces the same failure on a clean
archive of frontend main `2227cc7`; the unrelated test helper was left unchanged.
The frontend branch contains only the landing component, its scoped styles
and the updated homepage locator in the existing header-alignment test.

The user's subsequent clarification positions Placement App as a college placement
and communication application for students and placement coordinators. Public copy
now leads with campus opportunities, applications and relevant updates, with forms
and verification supporting those journeys. The frontend headline is “Your campus.
Your next chapter.” This does not add claims about unimplemented social features.
Frontend branch `codex/placement-landing-design` and portfolio branch
`codex/placement-project-update` are pushed for review. Neither is deployed.
The GitHub connector rejected draft PR creation with HTTP 403, so no PR or merge
is claimed. The previous design captures remain historical; `campus-app-preview.jpg`
shows the clarified current copy.

The portfolio case study also now leads with Sufyaan's contribution across the
frontend, API, persistence and delivery layers. An engineering-decisions section
connects concrete challenges to verified implementation choices: concurrent form
edits, permissions changing during an active session and duplicate requests with
retained application history. These are supported by the reviewed source and
completed issues, without inferred business outcomes or performance figures.

The user's product-origin story is now part of the case study: it began as an
application for their own college, with a later ambition to develop a paid product
for other colleges. The story separates the starting point, the working foundation
and the next goal. It does not imply customer adoption, validated market demand,
revenue or an implemented multi-college commercial platform. The homepage narration
and project summary reflect the same progression.

## Latest screenshot refresh

The work card, chapter desktop/phone views, comparison and case-study gallery now
use `preview-desktop-light.jpg`, `preview-desktop-dark.jpg` (1440×900) and
`preview-mobile.jpg` (393×852), captured from the redesigned local frontend.
Distinct URLs avoid reusing optimized-image caches for the old production shots.
The original `desktop-*.jpg` and `mobile.jpg` files are preserved as production
captures. Current captions and alt text identify the latest assets as development
previews; the public live link can still lead to the earlier deployed release.
Browser inspection confirmed the all-work card loads the new light image.

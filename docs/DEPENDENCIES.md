# Dependency security upgrade

Updated December 4, 2026 on `codex/dependency-security-upgrade` from `main`.
The committed npm lockfile pins the resolved dependency tree. Use Node 22 and
`npm ci` to reproduce it.

## Versions and compatibility

| Package | Version |
| --- | --- |
| Next.js / eslint-config-next | 16.5.0 |
| React / React DOM | 19.3.1 |
| React Three Fiber | 9.8.2 |
| Three.js / its types | 0.187.0 |
| Tailwind CSS / PostCSS adapter | 4.3.5 |
| GSAP | 3.15.1 |
| Lenis | 1.3.30 |
| TypeScript | 6.0.3 |
| ESLint | 10.16.0 |

Direct dependencies were checked against the npm registry's stable releases.
TypeScript stays at the newest supported 6.0 release: Next's ESLint configuration
declares a TypeScript peer range below 6.1, so installing TypeScript 7 would create
an unsupported combination. Node types stay on 22 to match the runtime.

React and R3F were upgraded together according to the
[R3F 9 migration guide](https://r3f.docs.pmnd.rs/tutorials/v9-migration-guide).
Next supports ESLint 10, although the transitive import, JSX accessibility, and
React lint plugins still emit older peer-range warnings during installation.
The actual lint command passes without errors or warnings; installation does not
use `--force` or `--legacy-peer-deps`. See
[Next's ESLint documentation](https://nextjs.org/docs/app/api-reference/config/eslint).

## Migration changes

- Await dynamic route parameters in project pages and metadata, as required by
  [Next 16](https://nextjs.org/docs/app/guides/upgrading/version-16).
- Replace the removed `next lint` command with ESLint's flat configuration.
  Narrow exceptions cover existing imperative Three.js/GSAP mutation and browser
  state hydration; the rules of hooks and exhaustive dependency checks remain.
- Use Tailwind's dedicated PostCSS adapter and explicit legacy-config loading,
  following the [Tailwind 4 upgrade guide](https://tailwindcss.com/docs/upgrade-guide).
- Use ESM configuration and React 19-compatible ref types. Retain the isolated
  client boundary for the character renderer.
- Allow the existing image quality of 90 explicitly in Next's image configuration.
- Keep Webpack for development and builds. Turbopack's CSS worker attempted to
  bind a port that this execution environment disallowed; Webpack completes the
  same production build without that restriction.
- Remove unused Framer Motion, Locomotive Scroll, Lottie, GSAP React bindings,
  SVG webpack loader, Autoprefixer, and obsolete Locomotive type dependencies.
- Exclude standalone character experiments and generated artifacts from app lint
  and type checks. Their files and assets are preserved.

## Verification

`npm audit` reported **26 vulnerabilities before the upgrade** (2 critical,
17 high, 6 moderate, 1 low) and **zero known vulnerabilities after it**. This is
a registry advisory snapshot, not a guarantee against future vulnerabilities.

Passed:

- ESLint, strict TypeScript, all 46 behavior tests, and the production build.
- HTTP/SSR checks for the homepage, all three case studies, both résumés, static
  media, and expected 404 responses for missing routes.
- Sharing metadata checks and the generated 1200 × 630 PNG.
- Browser smoke checks using `npm run dev`: rendered WebGL character, mobile
  chapter layout at 393 × 852, viewport switching, keyboard opening of tricks,
  Dance activation, and the Placement App page at 1130 × 828. No browser console
  errors were recorded during these checks.

This pass did not repeat every animation, physical-device scrolling, unsupported
WebGL fallback, or full cross-viewport visual comparison.

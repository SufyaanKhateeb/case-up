import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  // These are imperative Three.js/GSAP bridges, not React Compiler components.
  // Their owned cameras, uniforms and animation refs must remain mutable.
  { files: ["components/character/scene.tsx", "components/character/tour.ts"], rules: { "react-hooks/immutability": "off" } },
  { files: ["components/character/shell.tsx", "components/character/tour.ts"], rules: { "react-hooks/refs": "off" } },
  // Hydrate browser-only capability/preferences and reset transient route state
  // after SSR. Keep the rules-of-hooks and exhaustive-deps checks enabled.
  { files: ["components/character/shell.tsx", "components/portfolio/runtime.tsx", "components/portfolio/use-presence.ts"], rules: { "react-hooks/set-state-in-effect": "off" } },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "public/**", "artifacts/**", "scripts/character/**"]),
]);

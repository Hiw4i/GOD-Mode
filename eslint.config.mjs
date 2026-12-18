import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    ".next/**", ".pnpm-store/**", "out/**", "build/**", "next-env.d.ts", "legacy/**",
    "public/landing/js/lenis.min.js", "public/landing/js/sweep.js",
  ]),
]);

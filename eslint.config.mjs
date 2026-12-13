import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Research scripts are Playwright, not React: its `use` fixture is not a hook.
  {
    files: ["scripts/**/*.{js,mjs,cjs}"],
    rules: { "react-hooks/rules-of-hooks": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Reference material and copied third-party source, not app code:
    "docs/**",
    ".cache/**",
  ]),
]);

export default eslintConfig;

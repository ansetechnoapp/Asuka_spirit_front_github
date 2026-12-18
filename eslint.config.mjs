import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    "backend_rest_api/**",
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".tmp-figma/**",
    ".bridge-backups/**",
    "_versions/**",
    "tools/**",
  ]),
]);

export default eslintConfig;

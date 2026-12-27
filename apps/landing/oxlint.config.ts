import baseConfig from "codestyle/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [baseConfig],
  rules: {
    "import/no-unassigned-import": "off",
    "no-console": "warn",
  },
  ignorePatterns: ["node_modules", "dist"],
});

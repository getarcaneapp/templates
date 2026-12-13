import { defineConfig } from "vite-plus";

// Allow tsrs to load the Svelte content mapper during linting.
process.env.TSRS_LINT_RUN_EXTERNAL_CODE = "1";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
    "templates/**": "vp run lint:templates --no-docker",
  },
  test: {
    include: ["scripts/**/*.test.ts"],
  },
  fmt: { svelte: true },
  lint: { options: { typeAware: true, typeCheck: true } },
});

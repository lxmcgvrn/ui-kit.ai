import type { KnipConfig } from "knip";

const config: KnipConfig = {
  workspaces: {
    ".": {
      commitlint: true,
      entry: [".github/scripts/*.mjs"],
      // Each Vitest project resolves it from its own root.
      ignoreUnresolved: ["src/test/setup.ts"],
    },
    "apps/docs": {
      entry: [
        "rehype-article.mjs",
        "src/app/**/page.mdx",
        "src/**/fixtures/**",
      ],
    },
    "packages/components": {
      // A test loads it by name, through Vite.
      ignoreDependencies: ["react-server-dom-parcel"],
    },
  },
};

export default config;

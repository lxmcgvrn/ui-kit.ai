import type { KnipConfig } from "knip";

const config: KnipConfig = {
  workspaces: {
    ".": {
      commitlint: true,
    },
    "apps/docs": {
      entry: [
        "rehype-article.mjs",
        "src/app/**/page.mdx",
        "src/**/fixtures/*.tsx",
      ],
      ignoreDependencies: [
        "rehype-slug",
        "remark-frontmatter",
        "remark-mdx-frontmatter",
      ],
      project: "**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,mdx}",
    },
    "{apps,packages,tooling}/*": {
      entry: [
        "src/index.{js,cjs,mjs,jsx,ts,cts,mts,tsx}",
        "vite.config.{js,cjs,mjs,ts}",
      ],
      project: "**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}",
    },
  },
};

export default config;

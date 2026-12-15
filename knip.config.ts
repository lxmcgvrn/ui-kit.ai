import type { KnipConfig } from 'knip'

const config: KnipConfig = {
    workspaces: {
        '.': {
            commitlint: true,
        },
        'apps/docs': {
            // Named as strings in `next.config.mjs`.
            entry: ['rehype-article.mjs', 'src/app/**/page.mdx'],
            ignoreDependencies: ['rehype-slug', 'remark-frontmatter', 'remark-mdx-frontmatter'],
            project: '**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,mdx}',
        },
        'packages/examples': {
            // Imported by the test stylesheet, which knip doesn't read.
            ignoreDependencies: ['tailwindcss', 'tailwindcss-react-aria-components'],
        },
        '{apps,packages,tooling}/*': {
            entry: ['src/index.{js,cjs,mjs,jsx,ts,cts,mts,tsx}', 'vite.config.{js,cjs,mjs,ts}'],
            project: '**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}',
        },
    },
}

export default config

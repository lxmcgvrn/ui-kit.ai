import type { KnipConfig } from 'knip'

const config: KnipConfig = {
    workspaces: {
        '.': {
            commitlint: true,
        },
        'packages/examples': {
            entry: ['src/*/*.tsx'],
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

import type { KnipConfig } from 'knip'

const config: KnipConfig = {
    workspaces: {
        '.': {
            commitlint: true,
        },
        '{apps,packages,tooling}/*': {
            entry: [
                'src/index.{js,cjs,mjs,jsx,ts,cts,mts,tsx}',
                'vite.config.{js,cjs,mjs,ts}',
                'vitest.config.{js,cjs,mjs,ts}',
            ],
            project: '**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}',
        },
    },
}

export default config

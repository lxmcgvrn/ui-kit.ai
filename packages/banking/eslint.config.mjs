import uiKitEslintConfig from '@ui-kit.ai/eslint'

const config = [
    ...uiKitEslintConfig(import.meta.dirname),
    {
        ignores: [
            '.turbo',
            'dist',
            'node_modules',
            'public/mockServiceWorker.js',
            'vite.config.mjs.timestamp-*.mjs',
        ],
    },
]

export default config

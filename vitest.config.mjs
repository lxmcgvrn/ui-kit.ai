import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitest/config'

const packages = ['apps', 'packages', 'tooling']
    .flatMap((group) => fs.readdirSync(group).map((name) => path.join(group, name)))
    .filter((dir) => fs.existsSync(path.join(dir, 'package.json')))

/**
 * Chromium, sized and scaled like the docs' cards.
 * @returns {import('vitest/node').BrowserConfigOptions}
 */
const browser = () => ({
    enabled: true,
    expect: {
        toMatchScreenshot: {
            // The default, 0.1, misses a selected row that loses its background.
            comparatorOptions: { threshold: 0.005 },
            // `<name>-diff` goes in `diff/`, and `-actual` or `-reference` in `after/`.
            resolveDiffPath: ({ arg, ext, root }) => {
                const name = arg.replace(/-\w+$/, '')
                const folder = arg.endsWith('-diff') ? 'diff' : 'after'
                return path.join(root, '.vitest-attachments', folder, `${name}${ext}`)
            },
            resolveScreenshotPath: ({ arg, ext, root }) =>
                path.join(root, '__screenshots__', `${arg}${ext}`),
        },
    },
    headless: true,
    instances: [{ browser: 'chromium', viewport: { height: 540, width: 960 } }],
    provider: playwright({ contextOptions: { deviceScaleFactor: 2 } }),
    screenshotFailures: false,
})

/**
 * Vitest resolves dependencies from a project's root, so each package is its
 * own root, with a project per environment.
 * @param {string} root
 * @param {string} name
 * @param {import('vitest/node').InlineConfig} config
 */
const project = (root, name, config) => ({
    extends: true,
    test: { ...config, name: `${path.basename(root)}:${name}`, root },
})

export default defineConfig({
    plugins: [react(), tailwindcss()],
    test: {
        globals: true,
        projects: packages.flatMap((root) => [
            project(root, 'node', {
                exclude: ['src/**/*.server.test.ts'],
                include: ['src/**/*.test.ts'],
            }),
            {
                ...project(root, 'server', {
                    include: ['src/**/*.server.test.ts'],
                    server: { deps: { inline: ['react-markdown'] } },
                    testTimeout: 60_000,
                }),
                ssr: { resolve: { conditions: ['react-server'] } },
            },
            project(root, 'browser', {
                browser: browser(),
                exclude: ['src/**/*.visual.test.tsx'],
                include: ['src/**/*.test.tsx'],
                sequence: { shuffle: { tests: true } },
                setupFiles: ['src/test/setup.ts'],
            }),
            // Screenshots only match the baselines CI makes, so only `check:visual` runs them.
            ...(process.env.VISUAL_REGRESSION === '1'
                ? [
                      {
                          ...project(root, 'visual', {
                              browser: browser(),
                              include: ['src/**/*.visual.test.tsx'],
                              setupFiles: ['src/test/setup.ts'],
                          }),
                          // Examples load their pictures from the docs.
                          publicDir: path.resolve('apps/docs/public'),
                      },
                  ]
                : []),
        ]),
        restoreMocks: true,
    },
})

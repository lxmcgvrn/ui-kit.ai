import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import fs from 'node:fs'
import path from 'node:path'
import { configDefaults, defineConfig } from 'vitest/config'

// Vitest resolves dependencies from a project's root, so each package is its
// own root: a `dom` project for `.test.tsx` and a `node` one for `.test.ts`.
// `.browser.test.tsx` runs in Chromium, sized and scaled like the docs' cards.
// Screenshots are compared only with `VRT=1`, which `pnpm vrt` sets in Docker.
const packages = ['apps', 'packages', 'tooling']
    .flatMap((group) => fs.readdirSync(group).map((name) => path.join(group, name)))
    .filter((dir) => fs.existsSync(path.join(dir, 'package.json')))

const hasBrowserTests = (root) =>
    fs.existsSync(path.join(root, 'src')) &&
    fs
        .readdirSync(path.join(root, 'src'), { recursive: true })
        .some((file) => String(file).endsWith('.browser.test.tsx'))

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        projects: packages.flatMap((root) => [
            {
                extends: true,
                test: {
                    environment: 'jsdom',
                    exclude: [...configDefaults.exclude, '**/*.browser.test.tsx'],
                    include: ['src/**/*.test.tsx'],
                    name: `${path.basename(root)}:dom`,
                    root,
                    setupFiles: ['@testing-library/jest-dom/vitest'],
                },
            },
            {
                extends: true,
                test: {
                    environment: 'node',
                    include: ['src/**/*.test.ts'],
                    name: `${path.basename(root)}:node`,
                    root,
                },
            },
            ...(hasBrowserTests(root)
                ? [
                      {
                          extends: true,
                          plugins: [tailwindcss()],
                          test: {
                              browser: {
                                  enabled: true,
                                  expect: {
                                      toMatchScreenshot: {
                                          resolveDiffPath: ({ arg, ext, root }) =>
                                              path.join(
                                                  root,
                                                  '.vitest-attachments',
                                                  `${arg}${ext}`
                                              ),
                                          resolveScreenshotPath: ({ arg, ext, root }) =>
                                              path.join(root, '__screenshots__', `${arg}${ext}`),
                                      },
                                  },
                                  headless: true,
                                  instances: [
                                      {
                                          browser: 'chromium',
                                          viewport: { height: 540, width: 960 },
                                      },
                                  ],
                                  provider: playwright({
                                      contextOptions: { deviceScaleFactor: 2 },
                                  }),
                                  screenshotFailures: false,
                              },
                              env: { VRT: process.env.VRT ?? '' },
                              include: ['src/**/*.browser.test.tsx'],
                              name: `${path.basename(root)}:browser`,
                              root,
                          },
                      },
                  ]
                : []),
        ]),
    },
})

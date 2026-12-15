import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import fs from 'node:fs'
import path from 'node:path'
import { configDefaults, defineConfig } from 'vitest/config'

const packages = ['apps', 'packages', 'tooling']
    .flatMap((group) => fs.readdirSync(group).map((name) => path.join(group, name)))
    .filter((dir) => fs.existsSync(path.join(dir, 'package.json')))

// Chromium, sized and scaled like the docs' cards.
const browser = () => ({
    enabled: true,
    expect: {
        toMatchScreenshot: {
            resolveDiffPath: ({ arg, ext, root }) =>
                path.join(root, '.vitest-attachments', `${arg}${ext}`),
            resolveScreenshotPath: ({ arg, ext, root }) =>
                path.join(root, '__screenshots__', `${arg}${ext}`),
        },
    },
    headless: true,
    instances: [{ browser: 'chromium', viewport: { height: 540, width: 960 } }],
    provider: playwright({ contextOptions: { deviceScaleFactor: 2 } }),
    screenshotFailures: false,
})

// Vitest resolves dependencies from a project's root, so each package is its
// own root, with a project per environment.
const project = (root, name, test) => ({
    extends: true,
    test: { ...test, name: `${path.basename(root)}:${name}`, root },
})

export default defineConfig({
    plugins: [react(), tailwindcss()],
    test: {
        globals: true,
        projects: packages.flatMap((root) => [
            project(root, 'dom', {
                environment: 'jsdom',
                exclude: [...configDefaults.exclude, '**/*.browser.test.tsx'],
                include: ['src/**/*.test.tsx'],
                setupFiles: ['@testing-library/jest-dom/vitest'],
            }),
            project(root, 'node', { include: ['src/**/*.test.ts'] }),
            project(root, 'browser', {
                browser: browser(),
                // Screenshots are compared only with `VRT=1`, since fonts differ by system.
                env: { VRT: process.env.VRT ?? '' },
                include: ['src/**/*.browser.test.tsx'],
            }),
        ]),
    },
})

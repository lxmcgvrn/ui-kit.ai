import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitest/config'

// Vitest resolves dependencies from a project's root, so each package is its
// own root: a `dom` project for `.test.tsx` and a `node` one for `.test.ts`.
const packages = ['apps', 'packages', 'tooling']
    .flatMap((group) => fs.readdirSync(group).map((name) => path.join(group, name)))
    .filter((dir) => fs.existsSync(path.join(dir, 'package.json')))

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        projects: packages.flatMap((root) => [
            {
                extends: true,
                test: {
                    environment: 'jsdom',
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
        ]),
    },
})

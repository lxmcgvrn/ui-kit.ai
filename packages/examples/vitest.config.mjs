import tailwindcss from '@tailwindcss/postcss'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import path from 'node:path'
import { defineConfig } from 'vitest/config'

const root = import.meta.dirname

/** Screenshot tests: every example, rendered in Chromium at one fixed viewport. */
export default defineConfig({
  css: { postcss: { plugins: [tailwindcss()] } },
  // Found mid-run, these reload the page and fail the test that imported them.
  optimizeDeps: { include: ['react-dom/client'] },
  plugins: [react()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          browser: {
            enabled: true,
            headless: true,
            instances: [{ browser: 'chromium', viewport: { height: 600, width: 800 } }],
            provider: playwright(),
          },
          include: ['src/**/*.vrt.test.tsx'],
          name: 'vrt',
          root,
          setupFiles: [path.resolve(root, 'vitest.setup.ts')],
          testTimeout: 30_000,
        },
      },
    ],
  },
})

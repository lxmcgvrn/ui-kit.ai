import tailwindcss from '@tailwindcss/postcss'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import path from 'node:path'
import { configDefaults, defineConfig } from 'vitest/config'

const root = import.meta.dirname

/**
 * Tests co-located with a component run in Chromium, on the shipped cascade.
 * @returns {import('vitest/config').TestProjectInlineConfiguration} One `projects` entry.
 */
function browserProject() {
  return {
    css: { postcss: { plugins: [tailwindcss()] } },
    // Found mid-run, these reload the page and fail the test that imported them.
    optimizeDeps: { include: ['react-dom/client', 'react-dom/server'] },
    plugins: [react()],
    test: {
      browser: {
        enabled: true,
        // Files share the page's real pointer and keyboard, so run them one at a time.
        fileParallelism: false,
        headless: true,
        instances: [{ browser: 'chromium' }],
        provider: playwright(),
        screenshotFailures: false,
      },
      exclude: [...configDefaults.exclude, '**/__tests__/**'],
      globals: true,
      globalSetup: [path.resolve(root, 'vitest.browser.global-setup.mjs')],
      include: ['src/**/*.test.{js,cjs,mjs,ts,tsx}'],
      name: 'browser',
      root,
      setupFiles: [path.resolve(root, 'vitest.browser.setup.ts')],
    },
  }
}

/**
 * Legacy suites in `__tests__` directories run in jsdom.
 * @returns {import('vitest/config').TestProjectInlineConfiguration} One `projects` entry.
 */
function jsdomProject() {
  return {
    plugins: [react()],
    test: {
      environment: 'jsdom',
      globals: true,
      include: ['src/**/__tests__/*.test.{js,cjs,mjs,ts,tsx}'],
      name: 'components',
      root,
      setupFiles: [path.resolve(root, 'vitest.setup.ts')],
    },
  }
}

export default defineConfig({
  test: {
    exclude: ['**/node_modules/**', '**/dist/**'],
    projects: [jsdomProject(), browserProject()],
  },
})

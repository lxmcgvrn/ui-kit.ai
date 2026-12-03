import { existsSync } from 'node:fs'
import { chromium } from 'playwright'

/**
 * Stops the run, naming the fix, when Playwright's Chromium is missing.
 * @throws {Error} When the Chromium executable for the pinned Playwright version is missing.
 */
export default function assertChromiumInstalled() {
  if (existsSync(chromium.executablePath())) return

  throw new Error(
    [
      "Playwright's Chromium is not installed, and the browser tests need it.",
      'Run this once from the repo root:',
      '',
      '    pnpm --filter @ui-kit.ai/components exec playwright install chromium',
      '',
      'See "Getting started" in CONTRIBUTING.md.',
    ].join('\n')
  )
}

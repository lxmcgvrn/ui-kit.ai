import { defineConfig } from 'vitest/config'

/** The rules' tests: plain Node, with globals for ESLint's RuleTester. */
export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['*.test.ts'],
  },
})

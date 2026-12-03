import { defineConfig } from 'vitest/config'

/** The backlog linter's tests: plain Node. */
export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['*.test.ts'],
  },
})

import { defineConfig } from 'vitest/config'

/** The repo tooling's own tests; every package runs the rest. */
export default defineConfig({
  test: {
    environment: 'node',
    exclude: ['**/node_modules/**'],
    globals: true,
    include: ['scripts/**/*.test.ts'],
  },
})

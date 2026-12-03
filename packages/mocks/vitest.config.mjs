import { defineConfig } from 'vitest/config'

/** Pure data and handler logic: plain Node, no DOM. */
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})

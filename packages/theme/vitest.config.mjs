import { defineConfig } from 'vitest/config'

/** Palette and contrast maths: plain Node, no DOM. */
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})

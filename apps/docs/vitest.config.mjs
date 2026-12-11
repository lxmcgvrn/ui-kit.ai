import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

/** Checks on the site's content: plain Node, no DOM. */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'node',
    include: ['app/**/*.test.ts'],
  },
})

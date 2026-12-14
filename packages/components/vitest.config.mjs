import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
    plugins: [react()],
    test: {
        environmentMatchGlobs: [
            ['**/*.tsx', 'jsdom'],
            ['**/*.ts', 'node'],
        ],
        globals: true,
        include: ['**/*.test.{js,cjs,mjs,ts,tsx}'],
        includeSource: ['**/*.{js,cjs,mjs,ts,tsx}'],
        setupFiles: ['@testing-library/jest-dom'],
    },
})

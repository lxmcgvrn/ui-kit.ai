import tailwindcss from '@tailwindcss/postcss'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname

/** Vite config for the component preview harness — never built or published. */
export default defineConfig({
  css: { postcss: { plugins: [tailwindcss()] } },
  plugins: [react()],
  root,
  // The workspace packages resolve to their real paths, outside this app.
  server: { fs: { allow: [path.resolve(root, '../../..')] } },
})

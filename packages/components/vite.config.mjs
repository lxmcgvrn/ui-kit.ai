import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

import packageJson from './package.json' with { type: 'json' }

const root = import.meta.dirname

/** @type {{ dependencies?: Record<string, string>; peerDependencies?: Record<string, string> }} */
const pkg = packageJson

/** Externalize deps/peerDeps; devDeps are toolchain, guarded by smoke:pack. */
const external = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})].map((name) => new RegExp(`^${name}`))

/** Vite config for building the published library bundle. */
export default defineConfig({
  build: {
    emptyOutDir: true,
    lib: {
      cssFileName: 'style',
      entry: [path.resolve(root, 'src/index.ts'), path.resolve(root, 'src/react-hook-form/index.ts')],
      fileName: (_, name) => `${name}.js`,
      formats: ['es'],
    },
    rollupOptions: {
      external,
      output: {
        banner: '"use client";',
        preserveModules: true,
      },
    },
  },
  define: {
    'import.meta.vitest': 'undefined',
  },
  plugins: [
    react(),
    dts({
      // `rollupTypes` rolls up one entry, leaving the subpath without types.
      exclude: ['src/**/*.test.*', 'src/__tests__/**', 'src/test-helpers.ts'],
      insertTypesEntry: true,
      tsconfigPath: path.resolve(root, 'tsconfig.build.json'),
    }),
  ],
})

import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

import packageJson from './package.json' with { type: 'json' }

const root = import.meta.dirname

/** @type {{ dependencies?: Record<string, string>; peerDependencies?: Record<string, string> }} */
const pkg = packageJson

/** Externalize deps/peerDeps; devDeps are toolchain, guarded by smoke:pack. */
const external = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.peerDependencies ?? {})].map((name) => new RegExp(`^${name}`))

/** Modules a server component can import and call. */
const SERVER_MODULES = ['src/shiki/index.ts', 'src/shiki/lib/highlight.tsx', 'src/lib/split-lines.ts']

/** Vite config for building the published library bundle. */
export default defineConfig({
  build: {
    // `style.css` is Tailwind input: the consumer's build compiles and minifies it.
    cssMinify: false,
    emptyOutDir: true,
    lib: {
      cssFileName: 'style',
      entry: [
        path.resolve(root, 'src/components/index.ts'),
        path.resolve(root, 'src/react-hook-form/index.ts'),
        path.resolve(root, 'src/shiki/index.ts'),
      ],
      fileName: (_, name) => `${name}.js`,
      formats: ['es'],
    },
    rolldownOptions: {
      external,
      output: {
        // `highlight()` runs in server components, so its modules stay unmarked.
        banner: (chunk) => (SERVER_MODULES.some((file) => chunk.facadeModuleId?.endsWith(file) === true) ? '' : '"use client";'),
        // Tailwind scans `dist`, and would read the words of a comment as class names.
        comments: { annotation: true, jsdoc: false, legal: false },
        preserveModules: true,
      },
    },
  },
  define: {
    'import.meta.vitest': 'undefined',
  },
  plugins: [
    react(),
    {
      // The opt-in default theme ships beside `style.css`, as its own file.
      generateBundle() {
        this.emitFile({ fileName: 'theme.css', source: readFileSync(path.resolve(root, 'src/theme/theme.gen.css'), 'utf8'), type: 'asset' })
      },
      name: 'emit-default-theme',
    },
    dts({
      // `rollupTypes` rolls up one entry, leaving the subpath without types.
      exclude: ['src/**/*.test.*', 'src/__tests__/**', 'src/lib/test-helpers.ts', 'src/theme/**'],
      tsconfigPath: path.resolve(root, 'tsconfig.build.json'),
    }),
  ],
})

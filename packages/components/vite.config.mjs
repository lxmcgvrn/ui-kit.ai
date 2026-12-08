import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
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

/**
 * Drops source comments, so Tailwind reads no prose as classes in `dist`.
 * @returns {import('vite').Plugin} The plugin.
 */
function stripComments() {
  return {
    apply: 'build',
    enforce: 'pre',
    name: 'strip-comments',
    transform(code, id) {
      if (!/\/src\/.+\.tsx?$/.test(id)) return
      const source = ts.createSourceFile(id, code, ts.ScriptTarget.Latest, false, id.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
      /** @type {Map<number, number>} */
      const comments = new Map()
      /** @param {ts.Node} node A node, or a token: a comment can sit before a closing bracket. */
      const visit = (node) => {
        for (const range of [
          ...(ts.getLeadingCommentRanges(code, node.pos) ?? []),
          ...(ts.getTrailingCommentRanges(code, node.end) ?? []),
        ]) {
          comments.set(range.pos, range.end)
        }
        for (const child of node.getChildren(source)) visit(child)
      }
      visit(source)
      // Types keep their JSDoc: the declaration build reads the source files itself.
      const ranges = [...comments].sort(([a], [b]) => b - a)
      return { code: ranges.reduce((text, [pos, end]) => `${text.slice(0, pos)} ${text.slice(end)}`, code), map: null }
    },
  }
}

/** Vite config for building the published library bundle. */
export default defineConfig({
  build: {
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
    rollupOptions: {
      external,
      output: {
        // `highlight()` runs in server components, so its modules stay unmarked.
        banner: (chunk) => (SERVER_MODULES.some((file) => chunk.facadeModuleId?.endsWith(file) === true) ? '' : '"use client";'),
        preserveModules: true,
      },
    },
  },
  define: {
    'import.meta.vitest': 'undefined',
  },
  plugins: [
    stripComments(),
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

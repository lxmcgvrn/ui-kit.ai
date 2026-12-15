import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

import packageJson from './package.json' with { type: 'json' }

const dependencies = Object.keys({ ...packageJson.dependencies, ...packageJson.devDependencies })

const entry = path.resolve(import.meta.dirname, 'src/index.ts')

export default defineConfig({
    build: {
        // `style.css` is Tailwind input, which Lightning CSS can't parse.
        cssMinify: false,
        emptyOutDir: true,
        lib: {
            cssFileName: 'style',
            entry: [entry],
            fileName: (_, name) => `${name}.js`,
            formats: ['es'],
            name: packageJson.name,
        },
        rolldownOptions: {
            external: [
                ...dependencies.map((name) => new RegExp(`^${name}`)),
                'react',
                'react-dom',
                'react/jsx-runtime',
            ],
            output: {
                banner: '"use client";',
                globals: {
                    react: 'React',
                    'react-dom': 'ReactDOM',
                    'react/jsx-runtime': 'react/jsx-runtime',
                },
                preserveModules: true,
            },
        },
    },
    plugins: [
        react(),
        {
            // The source doesn't import its CSS, so the docs can load it as is.
            name: 'ui-kit:style',
            transform: (code, id) => (id === entry ? `import './index.css'\n${code}` : undefined),
        },
        dts({
            bundleTypes: true,
            tsconfigPath: path.resolve(import.meta.dirname, 'tsconfig.build.json'),
        }),
    ],
})

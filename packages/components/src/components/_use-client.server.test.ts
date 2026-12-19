import type * as ReactDOM from 'react-dom/server'

import { PassThrough } from 'node:stream'
import { text } from 'node:stream/consumers'
import { createElement } from 'react'
import { parseSync } from 'vite'
import { beforeEach, describe, expect, test, vi } from 'vitest'

// React publishes no types for this, but it renders much as `react-dom` does.
interface ReactServer {
    createClientReference: (file: string, name: string, bundles: string[]) => object
    renderToPipeableStream: typeof ReactDOM.renderToPipeableStream
}
const server = await vi.importActual<ReactServer>('react-server-dom-parcel/server.node')

const sources = import.meta.glob<string>(['../**/*.{ts,tsx}', '!**/*.test.*'], {
    eager: true,
    import: 'default',
    query: '?raw',
})
const files = Object.entries(sources).map(([path, source]) => {
    const { module, program } = parseSync(path, source)
    const exports = module.staticExports.flatMap(({ entries }) => entries)
    const imports = module.staticImports.flatMap(({ entries, moduleRequest }) =>
        entries.map((entry) => ({ ...entry, moduleRequest }))
    )
    return {
        exports: exports.map(({ exportName }) => exportName.name ?? 'default'),
        imports: [...imports, ...exports].filter(({ isType }) => !isType),
        isExample: path.includes('/examples/'),
        isMarked: program.body.some(
            (node) => 'directive' in node && node.directive === 'use client'
        ),
        path,
    }
})
type SourceFile = (typeof files)[number]

const marked = files.filter((file) => file.isMarked)
const unmarkedExamples = files.filter((file) => file.isExample && !file.isMarked)

const icons = files
    .flatMap(({ imports }) => imports)
    .filter(({ moduleRequest }) => moduleRequest?.value === 'lucide-react')
    .map(({ importName }) => importName.name ?? 'default')

beforeEach(() => {
    vi.resetModules()
    for (const file of files) vi.doMock(file.path, file.isMarked ? asClient(file) : asServer(file))
    // Its icons are marked too.
    vi.doMock('lucide-react', asClient({ exports: icons, path: 'lucide-react' }))
})

describe('works on the server without `use client`', () => {
    test.each(unmarkedExamples)('$path', (example) => render([example]))
})

describe('needs its `use client`', () => {
    test.each(marked)('$path', async (file) => {
        vi.doMock(file.path, asServer(file))
        const examples = file.isExample ? [file] : unmarkedExamples
        const error = await render(examples).catch((error) => error)
        expect(error, 'Remove it, or add an example that needs it').toBeDefined()
    })
})

/** All that a server sees of a marked file is references to its exports. */
function asClient({ exports, path }: Pick<SourceFile, 'exports' | 'path'>) {
    const references = exports.map((name) => [name, server.createClientReference(path, name, [])])
    return () => Object.fromEntries(references)
}

/** Frameworks reject imports that a package's server build doesn't have. */
function asServer({ imports, path }: SourceFile) {
    return async (importOriginal: () => Promise<object>) => {
        for (const { importName, moduleRequest } of imports) {
            const [name, from] = [importName.name, moduleRequest?.value]
            if (name == null || from == null || from.startsWith('.')) continue
            const exports = await import(from).catch((cause) => {
                throw new Error(`${path} can't import ${from}`, { cause })
            })
            if (!(name in exports)) throw new Error(`${path} can't import ${name} from ${from}`)
        }
        return importOriginal()
    }
}

/** Renders examples as a server does, and throws the first error. */
async function render(examples: SourceFile[]) {
    for (const { path } of examples) {
        const { default: Example } = await import(path)
        const output = new PassThrough()
        const onError = (error: unknown) => {
            output.destroy(error as Error)
        }
        server.renderToPipeableStream(createElement(Example), { onError }).pipe(output)
        await text(output)
    }
}

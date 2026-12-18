import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { expect, test } from 'vitest'

import { createComponentReader } from '../../../lib/components'
import { formatInterface } from './format-interface'

const OPTIONS: ts.CompilerOptions = {
    jsx: ts.JsxEmit.Preserve,
    module: ts.ModuleKind.Preserve,
    strict: true,
    target: ts.ScriptTarget.ESNext,
    types: [],
}

// The docs' pages, as tests don't run from the docs' folder.
const PAGES = path.join(import.meta.dirname, '../../../app/docs/components')
const getComponent = createComponentReader('@ui-kit.ai/components', PAGES)

// The components whose props the docs show.
const COMPONENTS = globSync('../../../app/docs/**/page.mdx', { cwd: import.meta.dirname }).flatMap(
    (page) => {
        const mdx = readFileSync(path.join(import.meta.dirname, page), 'utf8')

        return Array.from(mdx.matchAll(/<Props component='(\w+)'/g), ([, name]) => name ?? '')
    }
)

test('prints a generic component with its type parameters', async () => {
    await expect(formatInterface('Form', getComponent('Form'))).resolves.toContain(
        'interface FormProps<TFieldValues extends FieldValues = FieldValues> {'
    )
})

test("prints React's types in its namespace, apart from the DOM's", async () => {
    const button = await formatInterface('Button', getComponent('Button'))

    expect(button).toContain('import type * as React from "react"')
    expect(button).toContain('(e: React.MouseEvent<FocusableElement, MouseEvent>) => void')
})

test("copies the types a package doesn't export, such as React Aria's `HoverEvent`", async () => {
    await expect(formatInterface('Button', getComponent('Button'))).resolves.toMatch(
        /^interface HoverEvent \{$/m
    )
})

test("prints every component's props as valid TypeScript", async () => {
    // A file each, as interfaces that import the same type would clash in one.
    const files = new Map(
        await Promise.all(
            COMPONENTS.map(
                async (name) =>
                    [
                        path.join(import.meta.dirname, `${name}.ts`),
                        await formatInterface(name, getComponent(name)),
                    ] as const
            )
        )
    )
    const program = createProgram(files)
    const errors = [...files.keys()].flatMap((file) => {
        const source = program.getSourceFile(file)
        return [
            ...program.getSyntacticDiagnostics(source),
            ...program.getSemanticDiagnostics(source),
        ]
    })

    expect(COMPONENTS.length).toBeGreaterThan(40)
    expect(
        errors.map(({ messageText }) => ts.flattenDiagnosticMessageText(messageText, '\n'))
    ).toEqual([])
})

/** The interfaces, beside the library, a file each, by its path. */
function createProgram(files: Map<string, string>) {
    const host = ts.createCompilerHost(OPTIONS)
    const { fileExists, getSourceFile, readFile } = host
    host.fileExists = (name) => files.has(name) || fileExists(name)
    host.readFile = (name) => files.get(name) ?? readFile(name)
    host.getSourceFile = (name, ...rest) => {
        const text = files.get(name)
        return text == null
            ? getSourceFile(name, ...rest)
            : ts.createSourceFile(name, text, OPTIONS.target ?? 99)
    }

    const { resolvedModule } = ts.resolveModuleName(
        '@ui-kit.ai/components',
        import.meta.filename,
        OPTIONS,
        ts.sys
    )

    return ts.createProgram(
        [resolvedModule?.resolvedFileName ?? '', ...files.keys()],
        OPTIONS,
        host
    )
}

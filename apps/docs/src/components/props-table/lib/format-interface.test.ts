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

test("prints every component's props as valid TypeScript", async () => {
    const interfaces = await Promise.all(
        COMPONENTS.map((name) => formatInterface(name, getComponent(name)))
    )
    const file = path.join(import.meta.dirname, 'interfaces.ts')
    const program = createProgram(file, interfaces.join('\n'))
    const source = program.getSourceFile(file)
    const declared = readDeclaredNames(program, file)

    // A name the interfaces use, but don't import, must still be a declared type.
    // So a type parameter they use without declaring it is an error.
    const errors = [
        ...program.getSyntacticDiagnostics(source),
        ...program.getSemanticDiagnostics(source),
    ].filter(({ code, length = 0, start = 0 }) => {
        const isUnimported = code === 2304 || code === 2503
        return !isUnimported || !declared.has(source?.text.slice(start, start + length) ?? '')
    })

    expect(COMPONENTS.length).toBeGreaterThan(40)
    expect(
        errors.map(({ messageText }) => ts.flattenDiagnosticMessageText(messageText, '\n'))
    ).toEqual([])
})

/** The interfaces, beside the library, in a file that imports nothing. */
function createProgram(file: string, text: string) {
    const host = ts.createCompilerHost(OPTIONS)
    const { fileExists, getSourceFile, readFile } = host
    host.fileExists = (name) => name === file || fileExists(name)
    host.readFile = (name) => (name === file ? text : readFile(name))
    host.getSourceFile = (name, ...rest) =>
        name === file
            ? ts.createSourceFile(name, text, OPTIONS.target ?? 99)
            : getSourceFile(name, ...rest)

    const { resolvedModule } = ts.resolveModuleName(
        '@ui-kit.ai/components',
        import.meta.filename,
        OPTIONS,
        ts.sys
    )

    return ts.createProgram([resolvedModule?.resolvedFileName ?? '', file], OPTIONS, host)
}

/** Every type and namespace declared by the library and its dependencies. */
function readDeclaredNames(program: ts.Program, except: string) {
    const names = new Set<string>()
    const visit = (node: ts.Node) => {
        const isType =
            ts.isInterfaceDeclaration(node) ||
            ts.isTypeAliasDeclaration(node) ||
            ts.isClassDeclaration(node) ||
            ts.isEnumDeclaration(node) ||
            ts.isModuleDeclaration(node)
        if (isType && node.name && ts.isIdentifier(node.name)) names.add(node.name.text)
        ts.forEachChild(node, visit)
    }

    for (const source of program.getSourceFiles()) if (source.fileName !== except) visit(source)

    return names
}

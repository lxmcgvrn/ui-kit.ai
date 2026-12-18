import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

import { toComponentLink, toPlainText, toRelativeLinks } from './links'

const COMPONENTS = path.join(process.cwd(), 'node_modules/@ui-kit.ai/components/src/components')

/**
 * A component's JSDoc, from the files in its folder, on one line. Its links to
 * the docs are relative, and the components it names link to their pages.
 */
export function getComponentDescription(slug: string, name: string) {
    const folder = path.join(COMPONENTS, slug)
    for (const source of readSources(folder)) {
        const statement = source.statements.find((node) => readNames(node).includes(name))
        const [jsDoc] = statement ? ts.getJSDocCommentsAndTags(statement) : []
        const text = jsDoc != null && ts.isJSDoc(jsDoc) ? readMarkdown(jsDoc.comment, slug) : null
        if (text != null) return toRelativeLinks(text.replace(/\s+/g, ' '))
    }

    throw new Error(`${name} has no JSDoc in ${folder}`)
}

/** A component's JSDoc as plain text, for its page's meta description. */
export function getMetaDescription(slug: string, name: string) {
    return toPlainText(getComponentDescription(slug, name))
}

/** The file that declares each component, by name, read once. */
function findFile(name: string) {
    files ??= new Map(
        readdirSync(COMPONENTS, { withFileTypes: true })
            .filter((entry) => entry.isDirectory())
            .flatMap((folder) =>
                readSources(path.join(COMPONENTS, folder.name)).flatMap((source) =>
                    source.statements.flatMap((statement) =>
                        readNames(statement).map((declared) => [declared, source.fileName] as const)
                    )
                )
            )
    )

    return files.get(name)
}
let files: Map<string, string> | undefined

/**
 * A comment as Markdown. Each component it names, such as `{@linkcode Menu}`,
 * links to its page, unless that's the page it's on.
 */
function readMarkdown(comment: ts.JSDoc['comment'], page: string) {
    if (typeof comment === 'string' || comment == null) return comment
    return comment
        .map((part) => {
            if (part.kind === ts.SyntaxKind.JSDocText) return part.text
            const name = part.name?.getText() ?? part.text
            return toComponentLink(name, findFile(name), page)
        })
        .join('')
}

/** The names a statement declares, such as a function's. */
function readNames(statement: ts.Statement) {
    if (ts.isFunctionDeclaration(statement)) return statement.name ? [statement.name.text] : []
    if (!ts.isVariableStatement(statement)) return []
    return statement.declarationList.declarations.flatMap(({ name }) =>
        ts.isIdentifier(name) ? [name.text] : []
    )
}

/** The components' source files in a folder, without their tests. */
function readSources(folder: string) {
    const isSource = (file: string) => file.endsWith('.tsx') && !file.includes('.test.')
    return readdirSync(folder)
        .filter(isSource)
        .map((file) => {
            const fileName = path.join(folder, file)
            return ts.createSourceFile(
                fileName,
                readFileSync(fileName, 'utf8'),
                ts.ScriptTarget.Latest,
                true
            )
        })
}

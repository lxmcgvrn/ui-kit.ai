import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

import { toRelativeLinks } from './links'

const COMPONENTS = path.join(process.cwd(), 'node_modules/@ui-kit.ai/components/src/components')

/** A component's JSDoc, from the files in its folder, on one line, with links to the docs relative. */
export function getComponentDescription(slug: string, name: string) {
    const folder = path.join(COMPONENTS, slug)
    for (const file of readdirSync(folder)) {
        if (!file.endsWith('.tsx') || file.includes('.test.')) continue

        const source = ts.createSourceFile(
            file,
            readFileSync(path.join(folder, file), 'utf8'),
            ts.ScriptTarget.Latest,
            true
        )
        const statement = source.statements.find((node) => declares(node, name))
        const [jsDoc] = statement ? ts.getJSDocCommentsAndTags(statement) : []
        const text = jsDoc != null && ts.isJSDoc(jsDoc) ? readMarkdown(jsDoc.comment) : null
        if (text != null) return toRelativeLinks(text.replace(/\s+/g, ' '))
    }

    throw new Error(`${name} has no JSDoc in ${folder}`)
}

/** A component's JSDoc as plain text, for its page's meta description. */
export function getMetaDescription(slug: string, name: string) {
    return getComponentDescription(slug, name).replaceAll('`', '')
}

/**
 * Gives a component page's `metadata` the component's JSDoc as its
 * `description`. The page reads it when it renders, so a cached build of the
 * page never keeps an old one.
 */
export default function remarkComponentDescription() {
    return (tree: { children: { data?: { estree?: Program } }[] }, file: { path: string }) => {
        const slug = /docs\/components\/([^/]+)\/page\.mdx$/.exec(file.path)?.[1]
        if (slug == null) return

        for (const { data } of tree.children) {
            const body = data?.estree?.body ?? []
            const metadata = body
                .flatMap((statement) => statement.declaration?.declarations ?? [])
                .find((declarator) => declarator.id.name === 'metadata')?.init?.properties
            const title = metadata?.find(({ key }) => (key.name ?? key.value) === 'title')
            if (metadata == null || title == null) continue

            const source = path.relative(
                path.dirname(file.path),
                path.join(import.meta.dirname, 'descriptions')
            )
            body.unshift({
                source: { type: 'Literal', value: source.startsWith('.') ? source : `./${source}` },
                specifiers: [{ imported: META, local: META, type: 'ImportSpecifier' }],
                type: 'ImportDeclaration',
            })
            metadata.push({
                computed: false,
                key: { name: 'description', type: 'Identifier' },
                kind: 'init',
                method: false,
                shorthand: false,
                type: 'Property',
                value: {
                    arguments: [{ type: 'Literal', value: slug }, title.value],
                    callee: META,
                    optional: false,
                    type: 'CallExpression',
                },
            })
        }
    }
}

const META = { name: 'getMetaDescription', type: 'Identifier' }

// The parts of an MDX page's ESTree that the plugin reads.
interface Program {
    body: Statement[]
}
interface Property {
    [field: string]: unknown
    key: { [field: string]: unknown; name?: string; value?: unknown }
    value: unknown
}
interface Statement {
    [field: string]: unknown
    declaration?: null | {
        declarations?: { id: { name?: string }; init?: { properties?: Property[] } }[]
    }
}

function declares(node: ts.Statement, name: string) {
    if (ts.isFunctionDeclaration(node)) return node.name?.text === name
    if (ts.isVariableStatement(node)) {
        return node.declarationList.declarations.some(
            (declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === name
        )
    }
    return false
}

/** A comment as Markdown, with each name it links to, such as `{@linkcode Menu}`, as code. */
function readMarkdown(comment: ts.JSDoc['comment']) {
    if (typeof comment === 'string' || comment == null) return comment
    return comment
        .map((part) =>
            part.kind === ts.SyntaxKind.JSDocText
                ? part.text
                : `\`${part.name?.getText() ?? part.text}\``
        )
        .join('')
}

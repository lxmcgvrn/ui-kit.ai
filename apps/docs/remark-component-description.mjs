import path from 'node:path'

const PAGES = path.join(import.meta.dirname, 'src/lib/pages')
const META = { name: 'getMetaDescription', type: 'Identifier' }

/**
 * Gives a component page's `metadata` its component's JSDoc as `description`.
 * It adds a call rather than the text, so a cached build of the page never
 * keeps an old one. In `next dev`, the call runs when the page's module first
 * loads, so the tag shows an edit to the comment only after a restart.
 */
export default function remarkComponentDescription() {
    return (tree, file) => {
        const slug = file.path.match(/docs\/components\/([^/]+)\/page\.mdx$/)?.[1]
        if (slug == null) return

        for (const { data } of tree.children) {
            const body = data?.estree?.body ?? []
            const metadata = body
                .flatMap((statement) => statement.declaration?.declarations ?? [])
                .find((declarator) => declarator.id.name === 'metadata')?.init
            if (metadata == null) continue

            const source = path.relative(path.dirname(file.path), PAGES)
            body.unshift({
                source: { type: 'Literal', value: source },
                specifiers: [{ imported: META, local: META, type: 'ImportSpecifier' }],
                type: 'ImportDeclaration',
            })
            metadata.properties.push({
                computed: false,
                key: { name: 'description', type: 'Identifier' },
                kind: 'init',
                method: false,
                shorthand: false,
                type: 'Property',
                value: {
                    arguments: [{ type: 'Literal', value: slug }],
                    callee: META,
                    optional: false,
                    type: 'CallExpression',
                },
            })
        }
    }
}

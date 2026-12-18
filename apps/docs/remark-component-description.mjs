import path from 'node:path'

const READER = path.join(import.meta.dirname, 'src/lib/descriptions')
const META = { name: 'getMetaDescription', type: 'Identifier' }

/**
 * Gives a component page's `metadata` the component's JSDoc as its
 * `description`. The page reads it when it renders, so a cached build of the
 * page never keeps an old one.
 */
export default function remarkComponentDescription() {
    return (tree, file) => {
        const slug = file.path.match(/docs\/components\/([^/]+)\/page\.mdx$/)?.[1]
        if (slug == null) return

        for (const { data } of tree.children) {
            const body = data?.estree?.body ?? []
            const metadata = body
                .flatMap((statement) => statement.declaration?.declarations ?? [])
                .find((declarator) => declarator.id.name === 'metadata')?.init?.properties
            const title = metadata?.find(({ key }) => (key.name ?? key.value) === 'title')
            if (metadata == null || title == null) continue

            const source = path.relative(path.dirname(file.path), READER)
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

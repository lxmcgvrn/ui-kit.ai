import { headingRank } from 'hast-util-heading-rank'
import { toString } from 'hast-util-to-string'

/** Wraps a page in `Article`, and gives it the page's headings and component. */
export default function rehypeArticle() {
    return (tree, file) => {
        const component = file.path.match(/docs\/components\/([^/]+)\/page\.mdx$/)?.[1]
        const headings = tree.children
            .filter((node) => headingRank(node) > 1)
            .map((node) => ({
                id: node.properties.id,
                level: headingRank(node),
                text: toString(node),
            }))
        // Imports and exports have to stay at the top level.
        const isModule = (node) => node.type === 'mdxjsEsm'

        tree.children = [
            ...tree.children.filter(isModule),
            {
                attributes: [
                    { name: 'headings', type: 'mdxJsxAttribute', value: JSON.stringify(headings) },
                    ...(component == null
                        ? []
                        : [{ name: 'component', type: 'mdxJsxAttribute', value: component }]),
                ],
                children: tree.children.filter((node) => !isModule(node)),
                name: 'Article',
                type: 'mdxJsxFlowElement',
            },
        ]
    }
}

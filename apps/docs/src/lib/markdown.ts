import Turndown from 'turndown'

/**
 * Converts the `main` of a page's HTML, leaving out its demos and buttons. Each
 * props table becomes the interface it documents, from `interfaces`.
 */
export function toMarkdown(html: string, interfaces: ReadonlyMap<string, string>): string {
    const [main] = /<main[\s\S]*<\/main>/.exec(html) ?? []
    if (main == null) throw new Error('The page has no <main>')

    return `${createTurndown(interfaces).turndown(main)}\n`
}

function createTurndown(interfaces: ReadonlyMap<string, string>) {
    return (
        new Turndown({ bulletListMarker: '-', codeBlockStyle: 'fenced', headingStyle: 'atx' })
            .remove('button')
            .remove((node) => node.hasAttribute('data-no-markdown'))
            // A props table as the interface it documents, the form agents read best.
            .addRule('props', {
                filter: (node) => node.nodeName === 'DL' && node.hasAttribute('data-props'),
                replacement: (_, node) => {
                    const name = node.getAttribute('data-props') ?? ''
                    const printed = interfaces.get(name)
                    if (printed == null) throw new Error(`There is no interface for ${name}`)

                    return `\n\n\`\`\`ts\n${printed}\`\`\`\n\n`
                },
            })
    )
}

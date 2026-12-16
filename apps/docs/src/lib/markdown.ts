import Turndown from 'turndown'

const turndown = new Turndown({
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    headingStyle: 'atx',
})
    .remove('button')
    .addRule('demo', {
        filter: (node) => node.hasAttribute('data-demo'),
        replacement: () => '',
    })
    .addRule('prop name', {
        filter: (node) => node.nodeName === 'CODE' && node.parentNode?.nodeName === 'DT',
        replacement: (name) => `\n\n### \`${name}\`\n\n`,
    })

/** Converts the `main` of a page's HTML, leaving out its demos and buttons. */
export function toMarkdown(html: string): string {
    const [main] = /<main[\s\S]*<\/main>/.exec(html) ?? []
    if (main == null) throw new Error('The page has no <main>')

    return `${turndown.turndown(main)}\n`
}

import Turndown from 'turndown'

const turndown = new Turndown({
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    headingStyle: 'atx',
})
    .remove('button')
    // A table as Markdown's, with its first row as its header.
    .addRule('table', {
        filter: 'table',
        replacement: (content) => `\n\n${content.trim()}\n\n`,
    })
    .addRule('table section', {
        filter: ['thead', 'tbody', 'tfoot'],
        replacement: (content) => content,
    })
    .addRule('table row', {
        filter: 'tr',
        replacement: (content, node) => {
            const row = `|${content}\n`
            if (node.parentNode?.nodeName !== 'THEAD') return row

            const columns = content.split(' |').length - 1
            return `${row}|${' --- |'.repeat(columns)}\n`
        },
    })
    .addRule('table cell', {
        filter: ['th', 'td'],
        replacement: (content) => ` ${content.replaceAll('\n', ' ').trim()} |`,
    })
    // Added last, so it comes first: turndown's `remove` gives way to any rule
    // that converts the element, such as a list item's.
    .addRule('no markdown', {
        filter: (node) => node.hasAttribute('data-no-markdown'),
        replacement: () => '',
    })

/** Converts the `main` of a page's HTML, leaving out what has `data-no-markdown`. */
export function toMarkdown(html: string): string {
    const [main] = /<main[\s\S]*<\/main>/.exec(html) ?? []
    if (main == null) throw new Error('The page has no <main>')

    return `${turndown.turndown(main)}\n`
}

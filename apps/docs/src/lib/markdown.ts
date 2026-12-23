import Turndown from 'turndown'

const turndown = new Turndown({
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    headingStyle: 'atx',
})
    .remove('button')
    .addRule('table', {
        filter: 'table',
        replacement: (content) => `\n\n${content}\n\n`,
    })
    .addRule('table head', {
        filter: 'thead',
        // Followed by the same row, with each cell's text as dashes.
        replacement: (row) => `${row}${row.replace(/(\\\||[^|\n])+/g, ' --- ')}`,
    })
    .addRule('table body', {
        filter: 'tbody',
        replacement: (rows) => rows,
    })
    .addRule('table row', {
        filter: 'tr',
        replacement: (cells) => `|${cells}\n`,
    })
    .addRule('table cell', {
        filter: ['th', 'td'],
        // On one line, with its pipes escaped, as either would end the cell.
        replacement: (content) =>
            ` ${content.replace(/\s+/g, ' ').replaceAll('|', '\\|').trim()} |`,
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
    if (main == null) {
        throw new Error('The page has no <main>')
    }

    return `${turndown.turndown(main)}\n`
}

import Turndown from 'turndown'

const turndown: Turndown = new Turndown({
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
        replacement: (content) => ` ${toCell(content)} |`,
    })
    // A props table, with a row for each prop.
    .addRule('props', {
        filter: (node) => node.hasAttribute('data-props'),
        replacement: (_, node) => {
            const rows = Array.from((node as HTMLElement).children, toPropRow)
            const head = ['| Prop | Type | Default | Description |', '| --- | --- | --- | --- |']

            return `\n\n${[...head, ...rows].join('\n')}\n\n`
        },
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

/** Text as a table's cell, on one line. */
function toCell(text: string) {
    return text.replace(/\s+/g, ' ').replaceAll('|', '\\|').trim()
}

/** A prop's row, from the parts that `PropsTable` marks. */
function toPropRow(row: Element) {
    const name = row.querySelector('dt')?.textContent ?? ''
    const type = row.querySelector('[data-type]')?.getAttribute('data-type') ?? ''
    const isRequired = row.querySelector('[data-required]') != null
    const defaultValue = row.querySelector('[data-default] code')?.textContent
    const description = row.querySelector('[data-description]')

    const cells = [
        `\`${name}\`${isRequired ? ' (required)' : ''}`,
        `\`${type}\``,
        defaultValue == null ? '' : `\`${defaultValue}\``,
        description == null ? '' : turndown.turndown(description.innerHTML),
    ]

    return `| ${cells.map(toCell).join(' | ')} |`
}

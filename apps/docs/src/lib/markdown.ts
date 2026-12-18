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
    // An example's tabs and icon links, which mean nothing as text.
    .addRule('controls', {
        filter: (node) =>
            node.getAttribute('role') === 'tablist' ||
            (node.nodeName === 'A' && node.textContent.trim() === ''),
        replacement: () => '',
    })
    // A props table as the interface it documents, the form agents read best.
    .addRule('props', {
        filter: (node) => node.nodeName === 'DL' && node.hasAttribute('data-component'),
        replacement: (_, node) => {
            const name = node.getAttribute('data-component') ?? ''
            const props = Array.from(node.children, toProperty).join('\n')

            return `\n\n\`\`\`ts\ninterface ${name}Props {\n${props}\n}\n\`\`\`\n\n`
        },
    })

/** Converts the `main` of a page's HTML, leaving out its demos and buttons. */
export function toMarkdown(html: string): string {
    const [main] = /<main[\s\S]*<\/main>/.exec(html) ?? []
    if (main == null) throw new Error('The page has no <main>')

    return `${turndown.turndown(main)}\n`
}

function toJsDoc(text: string) {
    if (text === '') return ''
    const lines = text.replaceAll('*/', '*\\/').split('\n')
    if (lines.length === 1) return `  /** ${text} */\n`
    const body = lines.map((line) => `   * ${line}`.trimEnd()).join('\n')

    return `  /**\n${body}\n   */\n`
}

/** A prop's row in `PropsTable`, as a property with its description as JSDoc. */
function toProperty(row: Element) {
    const [name, type, ...details] = Array.from(row.children)
    const key = name?.textContent.trim() ?? ''
    const property = /^[$A-Z_a-z][\w$]*$/.test(key) ? key : `'${key}'`
    let optional = '?'
    const docs = []

    for (const detail of details) {
        const text = detail.textContent.trim()
        if (text === 'Required') optional = ''
        else if (text.startsWith('Default: ')) docs.push(`@default ${text.slice(9)}`)
        else docs.unshift(turndown.turndown(detail.innerHTML))
    }

    const value = toValue(type?.querySelector('code')?.textContent.trim() ?? '')

    return `${toJsDoc(docs.join('\n'))}  ${property}${optional}:${value}`
}

// A union across lines starts on its own line, as Prettier writes it.
function toValue(type: string) {
    return type.startsWith('|')
        ? `\n    ${type.replaceAll('\n', '\n    ')}`
        : ` ${type.replaceAll('\n', '\n  ')}`
}

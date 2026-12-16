import { globSync, readFileSync, writeFileSync } from 'node:fs'

import { toMarkdown } from './lib/markdown.ts'

const SITE = 'https://ui-kit.ai'

/** Writes a Markdown copy beside each docs page, and returns links to them. */
function writePages(section: string) {
    const pages = globSync(`out/docs/${section}/*.html`).sort()

    return pages.map((page) => {
        const file = page.replace('.html', '.md')
        const html = readFileSync(page, 'utf8').replaceAll('href="/', `href="${SITE}/`)
        const markdown = toMarkdown(html)
        const [, title, description] = /^# (.+)\n\n(.+)/.exec(markdown) ?? []
        if (title == null) throw new Error(`${page} does not start with a title`)

        writeFileSync(file, markdown)

        return `- [${title}](${file.replace('out', SITE)}): ${description}`
    })
}

// The format is described at https://llmstxt.org.
const index = `# ui-kit.ai

> A React component library for building AI-powered applications.

## Getting started

${writePages('getting-started').join('\n')}

## Components

${writePages('components').join('\n')}
`

writeFileSync('out/llms.txt', index)

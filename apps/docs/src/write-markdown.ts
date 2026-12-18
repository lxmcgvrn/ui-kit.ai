import { globSync, readFileSync, writeFileSync } from 'node:fs'

import { getComponent } from './lib/components'
import { formatInterface } from './lib/format-interface'
import { SITE } from './lib/links'
import { toMarkdown } from './lib/markdown'

/** The interface each props table on a page documents, by its component. */
async function readInterfaces(html: string) {
    const names = html.matchAll(/data-props="(\w+)"/g).map(([, name = '']) => name)
    const interfaces = await Promise.all(
        [...new Set(names)].map(async (name) => {
            return [name, await formatInterface(name, getComponent(name))] as const
        })
    )

    return new Map(interfaces)
}

/** Writes a Markdown copy beside each docs page, and returns links to them. */
async function writePages(section: string) {
    const pages = globSync(`out/docs/${section}/*.html`).sort()

    const links = pages.map(async (page) => {
        const file = page.replace('.html', '.md')
        const html = readFileSync(page, 'utf8').replaceAll('href="/', `href="${SITE}/`)
        const markdown = toMarkdown(html, await readInterfaces(html))
        const [, title, description] = /^# (.+)\n\n(.+)/.exec(markdown) ?? []
        if (title == null) throw new Error(`${page} does not start with a title`)

        writeFileSync(file, markdown)

        return `- [${title}](${file.replace('out', SITE)}): ${description}`
    })

    return (await Promise.all(links)).join('\n')
}

// The format is described at https://llmstxt.org.
const index = `# ui-kit.ai

> A React component library for building AI-powered applications.

## Getting started

${await writePages('getting-started')}

## Components

${await writePages('components')}
`

writeFileSync('out/llms.txt', index)

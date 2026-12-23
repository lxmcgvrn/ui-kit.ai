import type { Metadata } from 'next'

import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'

import { getComponent, PAGES } from './components'
import { hrefs } from './hrefs'
import { toPlainText } from './links'

export interface Page {
    /** The component's JSDoc, as Markdown. */
    description: string
    /** The component's JSDoc as plain text, such as for search. */
    descriptionText: string
    href: string
    /** The pages its component's `@see` tags link to, such as React Aria's. */
    see: string[]
    slug: string
    title: string
}

/** A component page's title, description and Markdown copy, for its `<head>`. */
export function getComponentMetadata(slug: string): Metadata {
    const { descriptionText, href, title } = getComponentPage(slug)

    return {
        alternates: { types: { 'text/markdown': `${href}.md` } },
        description: descriptionText,
        title,
    }
}

/** A component's page, by its slug, such as `card`. */
export function getComponentPage(slug: string) {
    if (!existsSync(path.join(PAGES, slug))) {
        throw new Error(`There is no page for ${slug}`)
    }

    return readPage(slug)
}

/** Every component page, a folder each, read from its component. */
export function getComponentPages(): Page[] {
    return readdirSync(PAGES)
        .map(readPage)
        .sort((a, b) => a.title.localeCompare(b.title))
}

function readPage(slug: string): Page {
    const title = readTitle(slug)
    const { description, see } = getComponent(title)
    if (description === '') {
        throw new Error(`${title} has no JSDoc`)
    }

    return {
        description,
        descriptionText: toPlainText(description),
        href: hrefs.component(slug),
        see,
        slug,
        title,
    }
}

/** The component a page's folder names in kebab case, such as `CodeBlock` for `code-block`. */
function readTitle(slug: string) {
    return slug.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase())
}

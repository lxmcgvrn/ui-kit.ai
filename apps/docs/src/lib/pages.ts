import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'

import { getComponent, PAGES } from './components'
import { hrefs } from './hrefs'
import { toPlainText } from './links'

export interface Page {
    /** The component's JSDoc, as Markdown. */
    description: string
    /** The component's JSDoc as plain text, such as for search. */
    descriptionText: string
    href: string
    /** The React Aria page that documents what it wraps. */
    reactAriaUrl?: string
    slug: string
    title: string
}

type Frontmatter = Pick<Page, 'reactAriaUrl' | 'title'>

/** A component's page, by its slug, such as `card`. */
export function getComponentPage(slug: string) {
    const page = getComponentPages().find((page) => page.slug === slug)
    if (page == null) throw new Error(`There is no page for ${slug}`)

    return page
}

/** Every component page, from the frontmatter of its `page.mdx` and its component. */
export function getComponentPages(): Page[] {
    return readdirSync(PAGES)
        .map(readPage)
        .sort((a, b) => a.title.localeCompare(b.title))
}

/** A component page's description, for its `<meta name="description">`. */
export function getMetaDescription(slug: string) {
    return getComponentPage(slug).descriptionText
}

function readPage(slug: string): Page {
    const source = readFileSync(path.join(PAGES, slug, 'page.mdx'), 'utf8')
    const { reactAriaUrl, title } = parse(source.split('---')[1] ?? '') as Frontmatter
    const { description } = getComponent(title)
    if (description === '') throw new Error(`${title} has no JSDoc`)

    return {
        description,
        descriptionText: toPlainText(description),
        href: hrefs.component(slug),
        reactAriaUrl,
        slug,
        title,
    }
}

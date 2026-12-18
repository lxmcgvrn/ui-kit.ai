import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'

import { hrefs } from './hrefs'

export interface Page {
    description: string
    href: string
    /** The React Aria page that documents what it wraps. */
    reactAriaUrl?: string
    slug: string
    title: string
}

const COMPONENTS = path.join(process.cwd(), 'src/app/docs/components')

/** Every component page, from the frontmatter of its `page.mdx`. */
export function getComponentPages(): Page[] {
    return readdirSync(COMPONENTS)
        .map((slug) => {
            const source = readFileSync(path.join(COMPONENTS, slug, 'page.mdx'), 'utf8')
            const { description, reactAriaUrl, title } = parse(source.split('---')[1] ?? '') as Page

            return { description, href: hrefs.component(slug), reactAriaUrl, slug, title }
        })
        .sort((a, b) => a.title.localeCompare(b.title))
}

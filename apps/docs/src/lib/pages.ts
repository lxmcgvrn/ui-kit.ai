import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'

import { getComponentDescription } from './descriptions'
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

const COMPONENTS = path.join(process.cwd(), 'src/app/docs/components')

/** Every component page, from the frontmatter of its `page.mdx` and its component. */
export function getComponentPages(): Page[] {
    return readdirSync(COMPONENTS)
        .map((slug) => {
            const source = readFileSync(path.join(COMPONENTS, slug, 'page.mdx'), 'utf8')
            const { reactAriaUrl, title } = parse(source.split('---')[1] ?? '') as Page

            const description = getComponentDescription(slug, title)

            return {
                description,
                descriptionText: toPlainText(description),
                href: hrefs.component(slug),
                reactAriaUrl,
                slug,
                title,
            }
        })
        .sort((a, b) => a.title.localeCompare(b.title))
}

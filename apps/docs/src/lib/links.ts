import packageJson from '@ui-kit.ai/components/package.json'
import { existsSync } from 'node:fs'
import path from 'node:path'

import { hrefs } from './hrefs'

/**
 * A component's name as code, linked to its page, from the file that declares
 * it. A name on its own page, or without one, stays as code.
 */
export function toComponentLink(name: string, file: string | undefined, page?: string) {
    const slug = file == null ? null : /\/src\/components\/([^/]+)\/[^/]+\.tsx?$/.exec(file)?.[1]
    const hasPage =
        slug != null &&
        slug !== page &&
        existsSync(path.join(process.cwd(), 'src/app/docs/components', slug, 'page.mdx'))

    return hasPage ? `[\`${name}\`](${hrefs.component(slug)})` : `\`${name}\``
}

/** Markdown as plain text, such as for a meta description or search. */
export function toPlainText(markdown: string) {
    return withoutLinks(markdown).replaceAll('`', '')
}

/**
 * Makes Markdown's links to the docs relative, so each deploy, such as a
 * preview, links to its own pages. The source keeps full URLs, for people and
 * agents who read it there.
 */
export function toRelativeLinks(markdown: string) {
    return markdown.replaceAll(`](${packageJson.homepage}/`, '](/')
}

/** Markdown with each link replaced by its text, such as inside another link. */
export function withoutLinks(markdown: string) {
    return markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
}

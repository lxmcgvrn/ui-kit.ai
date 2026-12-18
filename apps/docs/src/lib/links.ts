import packageJson from '@ui-kit.ai/components/package.json'

/** The docs' address, which the library's comments link to. */
export const SITE = packageJson.homepage

/** Markdown as plain text, such as for a meta description or search. */
export function toPlainText(markdown: string) {
    return markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replaceAll('`', '')
}

/**
 * Makes Markdown's links to the docs relative, so each deploy, such as a
 * preview, links to its own pages. Everywhere else keeps full URLs, for the
 * people and agents who read the source or the Markdown copy.
 */
export function toRelativeLinks(markdown: string) {
    return markdown.replaceAll(`](${SITE}/`, '](/')
}

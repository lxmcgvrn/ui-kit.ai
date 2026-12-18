import packageJson from '@ui-kit.ai/components/package.json'

/**
 * Makes Markdown's links to the docs relative, so each deploy, such as a
 * preview, links to its own pages. The source keeps full URLs, for people and
 * agents who read it there.
 */
export function toRelativeLinks(markdown: string) {
    return markdown.replaceAll(`](${packageJson.homepage}/`, '](/')
}

import { getPages } from '#lib/pages'
import { SITE_URL } from '#lib/site'

export const dynamic = 'force-static'

const SUMMARY = 'A comprehensive UI framework for building rich, AI-powered applications, built on react-aria-components and Tailwind CSS.'

/** An index of every docs page for agents, following the llms.txt convention. */
export function GET() {
  const pages = getPages()
  const guides = pages.filter(({ href }) => !href.startsWith('/docs/components/'))
  const components = pages.filter(({ href }) => href.startsWith('/docs/components/'))

  const body = [
    '# ui-kit.ai',
    `> ${SUMMARY}`,
    `The full text of every page is at ${SITE_URL}/llms-full.txt.`,
    section('Guides', guides),
    section('Components', components),
  ].join('\n\n')

  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}

function section(heading: string, pages: ReturnType<typeof getPages>): string {
  const items = pages.map(({ description, href, title }) => `- [${title}](${SITE_URL}${href}): ${description}`)

  return [`## ${heading}`, ...items].join('\n')
}

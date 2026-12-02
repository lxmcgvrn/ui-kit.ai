import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'

export interface Page {
  description: string
  href: string
  title: string
}

const DOCS = path.join(process.cwd(), 'app/docs')

/** Pages outside a section, in reading order; the rest sort by URL. */
const LEADING = ['/docs', '/docs/installation', '/docs/theming']

/** Every docs page, from the frontmatter of each `page.mdx`. */
export function getPages(): Page[] {
  return readdirSync(DOCS, { encoding: 'utf8', recursive: true })
    .filter((file) => path.basename(file) === 'page.mdx')
    .map((file) => {
      const href = path.posix.join('/docs', path.dirname(file))
      const { description, title } = parse(readSource(href).split('---')[1] ?? '') as Omit<Page, 'href'>

      return { description, href, title }
    })
    .sort((a, b) => rank(a.href) - rank(b.href) || a.href.localeCompare(b.href))
}

/** The MDX source behind a docs URL. */
export function readSource(href: string): string {
  return readFileSync(path.join(DOCS, path.relative('/docs', href), 'page.mdx'), 'utf8')
}

function rank(href: string): number {
  const index = LEADING.indexOf(href)

  return index === -1 ? LEADING.length : index
}

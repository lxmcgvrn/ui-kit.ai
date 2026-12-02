import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'

import { CATEGORIES, type Category, isCategory } from './categories'

export interface Page {
  /** Set on every component page, and on nothing else. */
  category?: Category
  description: string
  href: string
  title: string
}

const DOCS = path.join(process.cwd(), 'app/docs')

const COMPONENTS = '/docs/components/'

/** Pages outside a section, in reading order; the rest sort by URL. */
const LEADING = ['/docs', '/docs/installation', '/docs/theming']

/** Every docs page, from the frontmatter of each `page.mdx`. */
export function getPages(): Page[] {
  return readdirSync(DOCS, { encoding: 'utf8', recursive: true })
    .filter((file) => path.basename(file) === 'page.mdx')
    .map((file) => {
      const href = path.posix.join('/docs', path.dirname(file))
      const { category, description, title } = parse(readSource(href).split('---')[1] ?? '') as Record<string, unknown>

      return { category: categoryOf(href, category), description: String(description), href, title: String(title) }
    })
    .sort((a, b) => rank(a.href) - rank(b.href) || a.href.localeCompare(b.href))
}

/** The MDX source behind a docs URL. */
export function readSource(href: string): string {
  return readFileSync(path.join(DOCS, path.relative('/docs', href), 'page.mdx'), 'utf8')
}

/** A component page's category; a missing or unknown one fails the build. */
function categoryOf(href: string, category: unknown): Category | undefined {
  if (!href.startsWith(COMPONENTS)) return undefined
  if (isCategory(category)) return category

  throw new Error(`${href} needs \`category\` frontmatter: one of ${CATEGORIES.map(({ id }) => id).join(', ')}.`)
}

function rank(href: string): number {
  const index = LEADING.indexOf(href)

  return index === -1 ? LEADING.length : index
}

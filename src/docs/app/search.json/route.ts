import type { SearchEntry } from '@/components/search'

import { getPages, readSource } from '@/lib/pages'
import GithubSlugger from 'github-slugger'
import { toString } from 'mdast-util-to-string'
import { remark } from 'remark'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdx from 'remark-mdx'

export const dynamic = 'force-static'

const parser = remark().use(remarkMdx).use(remarkFrontmatter)

/** Not searchable prose: code, imports and frontmatter. */
const SKIPPED = new Set(['code', 'mdxjsEsm', 'yaml'])

/** One entry per page and per heading, fetched when search first opens. */
export function GET() {
  return Response.json(
    getPages().flatMap((page) => {
      const slugger = new GithubSlugger()
      let entry: SearchEntry = { href: page.href, text: page.description, title: page.title }
      const entries = [entry]

      for (const node of parser.parse(readSource(page.href)).children) {
        if (node.type === 'heading') {
          const heading = toString(node)
          entry = { heading, href: `${page.href}#${slugger.slug(heading)}`, text: '', title: page.title }
          entries.push(entry)
        } else if (!SKIPPED.has(node.type)) {
          entry.text += ` ${toString(node)}`
        }
      }

      return entries
    })
  )
}

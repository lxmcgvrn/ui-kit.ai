import { readExampleSource } from '#lib/examples'
import { getPages, readSource } from '#lib/pages'
import { SITE_URL } from '#lib/site'

export const dynamic = 'force-static'

const CODE_FENCE = /(^```[\s\S]*?^```$)/m
const FRONTMATTER = /^---\n[\s\S]*?\n---\n/
const IMPORT = /^import\b[\s\S]*?(?:\bfrom\s+)?['"][^'"\n]+['"]\n/gm
const COMPONENT_PREVIEW = /<ComponentPreview\s+name='([^']+)'>[\s\S]*?<\/ComponentPreview>/g

/** The text of every docs page, with each demo replaced by its source. */
export async function GET() {
  const sections = await Promise.all(
    getPages().map(async ({ href, title }) => `# ${title}\n\n${SITE_URL}${href}\n\n${await toPlainText(readSource(href))}`)
  )

  return new Response(`${sections.join('\n\n---\n\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}

function prose(text: string, sources: Map<string, string>): string {
  return text.replace(IMPORT, '').replace(COMPONENT_PREVIEW, (_, name: string) => `\`\`\`tsx\n${(sources.get(name) ?? '').trim()}\n\`\`\``)
}

/** The page's MDX without frontmatter or imports, and with demos as `tsx` blocks. */
async function toPlainText(mdx: string): Promise<string> {
  const names = [...mdx.matchAll(COMPONENT_PREVIEW)].map((match) => match[1] ?? '')
  const sources = new Map(await Promise.all(names.map(async (name) => [name, await readExampleSource(name)] as const)))

  return mdx
    .replace(FRONTMATTER, '')
    .split(CODE_FENCE)
    .map((part, index) => (index % 2 === 1 ? part : prose(part, sources)))
    .join('')
    .trim()
}

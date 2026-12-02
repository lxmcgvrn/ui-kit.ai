import { getProps } from '@/lib/props'
import { codeOptions, highlighter } from '@/lib/shiki.mjs'
import { LucideChevronRight } from 'lucide-react'
import { remark } from 'remark'
import remarkHtml from 'remark-html'
import { tv } from 'tailwind-variants'

const styles = tv({
  slots: {
    base: 'border-default my-4 divide-y rounded-lg border text-sm',
    chevron: 'text-lo-contrast size-4 shrink-0 transition-transform group-open:rotate-90',
    empty: 'my-4 text-sm',
    item: 'group border-default',
    name: 'text-hi-contrast',
    panel: 'grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 px-3 pb-3',
    summary: 'hover:bg-tint flex cursor-pointer list-none items-center gap-3 px-3 py-2 font-mono [&::-webkit-details-marker]:hidden',
    term: 'text-lo-contrast',
    type: 'text-lo-contrast truncate',
  },
})

const markdown = remark().use(remarkHtml)

/** Rendered HTML by source; React Aria props repeat across components. */
const rendered = new Map<string, string>()

export interface PropsTableProps {
  /** The exported interface or type alias to document. */
  name: string
  /** Its file, relative to the docs app. */
  path: string
}

/** Every prop of a component, read from its TypeScript source. */
export async function PropsTable({ name, path }: PropsTableProps) {
  const [documented, shiki] = await Promise.all([getProps(path, name), highlighter])
  const html = (source: string, render: (source: string) => string) => {
    if (!rendered.has(source)) rendered.set(source, render(source))

    return { __html: rendered.get(source) ?? '' }
  }
  const type = (source: string) => html(`ts:${source}`, () => shiki.codeToHtml(source, { ...codeOptions, lang: 'ts', structure: 'inline' }))
  const description = (source: string) => html(`md:${source}`, () => markdown.processSync(source).toString())
  const s = styles()

  if (documented.length === 0) return <p className={s.empty()}>Takes the standard props of its HTML element.</p>

  return (
    <div className={s.base()}>
      {documented.map((prop) => (
        <details
          className={s.item()}
          key={prop.name}
        >
          <summary className={s.summary()}>
            <LucideChevronRight className={s.chevron()} />
            <span className={s.name()}>
              {prop.deprecated ? <s>{prop.name}</s> : prop.name}
              {prop.required ? '' : '?'}
            </span>
            <code
              className={s.type()}
              dangerouslySetInnerHTML={type(prop.typeSummary)}
            />
          </summary>
          <dl className={s.panel()}>
            {prop.description === '' ? null : (
              <>
                <dt className={s.term()}>Description</dt>
                <dd dangerouslySetInnerHTML={description(prop.description)} />
              </>
            )}
            <dt className={s.term()}>Type</dt>
            <dd>
              <code dangerouslySetInnerHTML={type(prop.type)} />
            </dd>
            {prop.default == null ? null : (
              <>
                <dt className={s.term()}>Default</dt>
                <dd>
                  <code dangerouslySetInnerHTML={type(prop.default)} />
                </dd>
              </>
            )}
          </dl>
        </details>
      ))}
    </div>
  )
}

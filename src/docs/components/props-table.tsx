import { getProps } from '@/lib/props'
import { codeOptions, highlighter } from '@/lib/shiki.mjs'
import { LucideChevronRight } from 'lucide-react'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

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

  if (documented.length === 0) return <p className='my-4 text-sm'>Takes the standard props of its HTML element.</p>

  return (
    <div className='border-default my-4 divide-y rounded-lg border text-sm'>
      {documented.map((prop) => (
        <details
          className='group border-default'
          key={prop.name}
        >
          <summary className='hover:bg-tint flex cursor-pointer list-none items-center gap-3 px-3 py-2 font-mono [&::-webkit-details-marker]:hidden'>
            <LucideChevronRight className='text-lo-contrast ease-out-expo size-4 shrink-0 transition-transform duration-500 group-open:rotate-90' />
            <span className='text-hi-contrast'>
              {prop.deprecated ? <s>{prop.name}</s> : prop.name}
              {prop.required ? '' : '?'}
            </span>
            <code
              className='text-lo-contrast truncate'
              dangerouslySetInnerHTML={type(prop.typeSummary)}
            />
          </summary>
          <dl className='grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 px-3 pb-3'>
            {prop.description === '' ? null : (
              <>
                <dt className='text-lo-contrast'>Description</dt>
                <dd dangerouslySetInnerHTML={description(prop.description)} />
              </>
            )}
            <dt className='text-lo-contrast'>Type</dt>
            <dd>
              <code dangerouslySetInnerHTML={type(prop.type)} />
            </dd>
            {prop.default == null ? null : (
              <>
                <dt className='text-lo-contrast'>Default</dt>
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

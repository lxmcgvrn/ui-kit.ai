import type { Prop } from '#lib/props'
import type { ComponentProps, ReactNode } from 'react'

import { getProps } from '#lib/props'
import { Card, CodeInline, Disclosure, DisclosureButton, DisclosurePanel, Link } from '@ui-kit.ai/components'
import { highlight } from '@ui-kit.ai/components/shiki'
import { toJsxRuntime } from 'hast-util-to-jsx-runtime'
import { toHast } from 'mdast-util-to-hast'
import { Fragment, jsx, jsxs } from 'react/jsx-runtime'
import { remark } from 'remark'

const markdown = remark()

/** Highlighted types by source; React Aria props repeat across components. */
const highlighted = new Map<string, Promise<ReactNode>>()

export interface PropsTableProps {
  /** The exported interface or type alias to document. */
  name: string
  /** Its file, relative to the docs app. */
  path: string
}

/** Every prop of a component, read from its TypeScript source. */
export async function PropsTable({ name, path }: PropsTableProps) {
  const documented = await getProps(path, name)

  if (documented.length === 0) return <p className='my-4 text-sm'>Takes the standard props of its HTML element.</p>

  return (
    <Card className='my-4 divide-y text-sm'>
      {documented.map((prop) => (
        <PropRow
          key={prop.name}
          prop={prop}
        />
      ))}
    </Card>
  )
}

/** A prop's description, with links and code as library components. */
function Description({ source }: { source: string }) {
  // Its types return the global `JSX` that React 19 dropped.
  return toJsxRuntime(toHast(markdown.parse(source)), {
    components: {
      a: ({ children, href }: ComponentProps<'a'>) => <Link href={href}>{children}</Link>,
      code: ({ children }: ComponentProps<'code'>) => <CodeInline>{children}</CodeInline>,
    },
    Fragment,
    jsx,
    jsxs,
  }) as ReactNode
}

function highlightType(source: string): Promise<ReactNode> {
  const cached = highlighted.get(source) ?? highlight(source, 'ts')
  highlighted.set(source, cached)

  return cached
}

/** One prop, folded to its name and type until opened. */
async function PropRow({ prop }: { prop: Prop }) {
  const [summary, type, fallback] = await Promise.all([
    highlightType(prop.typeSummary),
    highlightType(prop.type),
    prop.default == null ? null : highlightType(prop.default),
  ])

  return (
    <Disclosure className='border-default'>
      <DisclosureButton className='gap-3 rounded-none px-3 font-mono font-normal -outline-offset-2'>
        <span className='text-hi-contrast'>
          {prop.deprecated ? <s>{prop.name}</s> : prop.name}
          {prop.required ? '' : '?'}
        </span>
        <CodeInline className='truncate'>{summary}</CodeInline>
      </DisclosureButton>
      <DisclosurePanel>
        {/* Lines up with the prop name: the button's border, padding, chevron and gap. */}
        <dl className='grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 ps-[calc(--spacing(9)+1px)] pe-3 pt-2 pb-4'>
          {prop.description === '' ? null : (
            <>
              <dt className='text-lo-contrast'>Description</dt>
              <dd>
                <Description source={prop.description} />
              </dd>
            </>
          )}
          <dt className='text-lo-contrast'>Type</dt>
          <dd>
            <CodeInline>{type}</CodeInline>
          </dd>
          {fallback == null ? null : (
            <>
              <dt className='text-lo-contrast'>Default</dt>
              <dd>
                <CodeInline>{fallback}</CodeInline>
              </dd>
            </>
          )}
        </dl>
      </DisclosurePanel>
    </Disclosure>
  )
}

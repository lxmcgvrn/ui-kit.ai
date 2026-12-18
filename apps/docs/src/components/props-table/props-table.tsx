import { CodeBlock, CodeInline, Markdown } from '@ui-kit.ai/components'

import type { Prop } from '../../lib/components'

import { toRelativeLinks } from '../../lib/links'
import { formatType } from './lib/format-type'

export function PropsTable({ component, props }: { component: string; props: Prop[] }) {
    return (
        // The Markdown copy prints the interface it documents in its place.
        <dl
            className='border-default border-b'
            data-props={component}
        >
            {props.map((prop) => (
                <PropRow
                    key={prop.name}
                    prop={prop}
                />
            ))}
        </dl>
    )
}

async function PropRow({
    prop: { defaultValue, description, isRequired, name, type },
}: {
    prop: Prop
}) {
    return (
        // The name on the left, level with its type; the rest stacks under the type.
        <div className='border-default grid items-baseline gap-x-6 gap-y-3 border-t py-4 md:grid-cols-[1fr_3fr]'>
            <dt>
                <code className='text-hi-contrast font-mono text-sm font-medium break-words'>
                    {name}
                </code>
            </dt>
            <dd className='min-w-0'>
                <CodeBlock language='ts'>{await formatType(type)}</CodeBlock>
            </dd>
            {/* What happens without it: it's required, or it falls back to a default. */}
            {isRequired ? (
                <dd className='text-hi-contrast text-sm font-medium md:col-start-2'>Required</dd>
            ) : (
                defaultValue != null && (
                    <dd className='text-lo-contrast text-sm md:col-start-2'>
                        Default: <CodeInline>{await formatType(defaultValue)}</CodeInline>
                    </dd>
                )
            )}
            {description !== '' && (
                <dd className='min-w-0 text-sm md:col-start-2'>
                    <Markdown>{toRelativeLinks(description)}</Markdown>
                </dd>
            )}
        </div>
    )
}

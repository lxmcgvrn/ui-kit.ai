import { CodeBlock, CodeInline, Markdown } from '@ui-kit.ai/components'

import type { Prop } from '../../lib/components'

import { formatType } from './lib/format-type'

export function PropsTable({ props }: { props: Prop[] }) {
    return (
        // The Markdown copy writes it as a table, from its `data-*` attributes.
        <dl
            className='border-default border-b'
            data-props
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
            <dd
                className='min-w-0'
                data-type={await formatType(type, Infinity)}
            >
                <CodeBlock language='ts'>{await formatType(type)}</CodeBlock>
            </dd>
            {/* What happens without it: it's required, or it falls back to a default. */}
            {isRequired ? (
                <dd
                    className='text-hi-contrast text-sm font-medium md:col-start-2'
                    data-required
                >
                    Required
                </dd>
            ) : (
                defaultValue != null && (
                    <dd
                        className='text-lo-contrast text-sm md:col-start-2'
                        data-default
                    >
                        Default: <CodeInline>{await formatType(defaultValue)}</CodeInline>
                    </dd>
                )
            )}
            {description !== '' && (
                <dd
                    className='min-w-0 text-sm md:col-start-2'
                    data-description
                >
                    <Markdown>{description}</Markdown>
                </dd>
            )}
        </div>
    )
}

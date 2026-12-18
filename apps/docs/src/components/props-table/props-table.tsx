import { CodeBlock, CodeInline, Markdown } from '@ui-kit.ai/components'

import type { Prop } from '../../lib/components'

import { formatType } from './lib/format-type'
import { PropRows } from './lib/prop-rows'

/** The length a type's lines wrap at, to fit its column. */
const TYPE_WIDTH = 32

export function PropsTable({ props }: { props: Prop[] }) {
    const rows = props.map((prop) => ({
        description: <Description prop={prop} />,
        name: prop.name,
        title: <Title prop={prop} />,
        type: <Type type={prop.type} />,
    }))

    return (
        <div className='overflow-x-auto'>
            <PropRows rows={rows} />
        </div>
    )
}

async function Description({ prop: { defaultValue, description } }: { prop: Prop }) {
    return (
        <>
            <Markdown>{description}</Markdown>
            {defaultValue != null && (
                <p className='text-lo-contrast mt-1'>
                    Default: <CodeInline>{await formatType(defaultValue)}</CodeInline>
                </p>
            )}
        </>
    )
}

function Title({ prop: { isRequired, name } }: { prop: Prop }) {
    return (
        <>
            <code className='text-hi-contrast font-mono font-medium'>{name}</code>
            {isRequired && ' (required)'}
        </>
    )
}

async function Type({ type }: { type: string }) {
    const line = await formatType(type)

    return (
        <>
            {/* The Markdown copy has the type on one line, as a table's cell must be. */}
            <code className='hidden'>{line}</code>
            <CodeBlock
                className='text-xs/5 wrap-anywhere whitespace-pre-wrap'
                data-no-markdown
                language='ts'
            >
                {line.length > TYPE_WIDTH ? await formatType(type, TYPE_WIDTH) : line}
            </CodeBlock>
        </>
    )
}

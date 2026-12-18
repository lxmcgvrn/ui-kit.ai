import { CodeBlock, CodeInline, Markdown } from '@ui-kit.ai/components'

import type { Prop } from '../../lib/components'

import { formatType } from './lib/format-type'

/** The length a type's lines wrap at, to fit its column. */
const TYPE_WIDTH = 32

export function PropsTable({ props }: { props: Prop[] }) {
    return (
        <div className='overflow-x-auto'>
            <table className='w-full min-w-2xl text-left text-sm'>
                <thead>
                    <tr className='border-default text-lo-contrast border-b'>
                        <th className='py-2 pr-4 font-semibold'>Prop</th>
                        <th className='w-[45%] py-2 pr-4 font-semibold'>Type</th>
                        <th className='py-2 font-semibold'>Description</th>
                    </tr>
                </thead>
                <tbody>
                    {props.map((prop) => (
                        <PropRow
                            key={prop.name}
                            prop={prop}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

async function PropRow({
    prop: { defaultValue, description, isRequired, name, type },
}: {
    prop: Prop
}) {
    const line = await formatType(type)

    return (
        <tr className='border-default border-b align-top'>
            <th
                className='py-3 pr-4 text-xs/5 font-normal'
                scope='row'
            >
                <code className='text-hi-contrast font-mono font-medium'>{name}</code>
                {isRequired && ' (required)'}
            </th>
            <td className='py-3 pr-4'>
                {/* The Markdown copy has the type on one line, as a table's cell must be. */}
                <code className='hidden'>{line}</code>
                <CodeBlock
                    className='text-xs/5 wrap-anywhere whitespace-pre-wrap'
                    data-no-markdown
                    language='ts'
                >
                    {line.length > TYPE_WIDTH ? await formatType(type, TYPE_WIDTH) : line}
                </CodeBlock>
            </td>
            <td className='py-3'>
                <Markdown>{description}</Markdown>
                {defaultValue != null && (
                    <p className='text-lo-contrast mt-1'>
                        Default: <CodeInline>{await formatType(defaultValue)}</CodeInline>
                    </p>
                )}
            </td>
        </tr>
    )
}

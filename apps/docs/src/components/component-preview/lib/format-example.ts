import { format } from 'prettier'

import { withoutLayout } from './without-layout'

/**
 * Leaves out the component around the JSX, unless it has code of its own, the
 * element the example lays itself out with, and a fragment around the whole
 * JSX, and puts each import on one line.
 */
export async function formatExample(source: string) {
    const code = withoutLayout(source)
        .replace(/^"use client";\n/, '')
        .replace(/export default function \w+\(\) \{\n\s+return (.*)\n\}\n$/s, '$1')

    // The JSX moves left, so more of it can fit on a line.
    const formatted = await format(code, { parser: 'typescript' })
    // A fragment around the whole JSX only groups what's in it, which is what people use.
    return formatted
        .replace(/;\n$/, '')
        .replace(
            /(^|\n)<>\n([\s\S]*)\n<\/>$/,
            (_, start: string, inner: string) => `${start}${inner.replace(/^ {2}/gm, '')}`
        )
        .replace(/^import .*\{\n[^}]*\}/gm, (names) =>
            names.replace(/\s+/g, ' ').replace(', }', ' }')
        )
}

/** The example's whole file, without the element it lays itself out with. */
export async function formatFile(source: string) {
    return format(withoutLayout(source), { parser: 'typescript' })
}

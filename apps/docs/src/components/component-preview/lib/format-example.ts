import { format } from 'prettier'

/**
 * Leaves out the component around the JSX, unless it has code of its own, and
 * puts each import on one line.
 */
export async function formatExample(source: string) {
    const code = source
        .replace(/^"use client";\n/, '')
        .replace(/export default function \w+\(\) \{\n\s+return (.*)\n\}\n$/s, '$1')

    // The JSX moves left, so more of it can fit on a line.
    const formatted = await format(code, { parser: 'typescript' })
    return formatted
        .replace(/;\n$/, '')
        .replace(/^import .*\{\n[^}]*\}/gm, (names) =>
            names.replace(/\s+/g, ' ').replace(', }', ' }')
        )
}

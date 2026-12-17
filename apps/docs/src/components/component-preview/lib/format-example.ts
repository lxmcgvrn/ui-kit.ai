import { format } from 'prettier'

/**
 * Leaves out the component around the JSX, unless it has code of its own, and
 * puts each import on one line.
 */
export async function formatExample(source: string) {
    const code = source
        .replace(/^'use client'\n/, '')
        // The `;` ends the line above, which would otherwise run into the JSX.
        .replace(/export default function \w+\(\) \{\n\s+return (.*)\n\}\n$/s, ';\n\n$1')

    // Prettier's defaults are the style most readers know.
    const formatted = await format(code, { parser: 'typescript' })
    return formatted
        .replace(/;\n$/, '')
        .replace(/^import .*\{\n[^}]*\}/gm, (names) =>
            names.replace(/\s+/g, ' ').replace(', }', ' }')
        )
}

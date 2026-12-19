import { format } from 'prettier'

/** Formats a type, or a simple value, with Prettier's defaults, on one line unless given a width. */
export async function formatType(type: string, width = Infinity): Promise<string> {
    try {
        const source = await format(`type T = ${type}`, {
            parser: 'typescript',
            printWidth: width,
            semi: false,
        })

        const formatted = source.replace('type T =', '')

        // A long union starts on its own line, indented.
        return (formatted.startsWith('\n') ? formatted.replaceAll('\n  ', '\n') : formatted).trim()
    } catch {
        // Not every documented default is code, such as `'Submit' (localized)`.
        return type
    }
}

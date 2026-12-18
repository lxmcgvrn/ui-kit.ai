import { format } from 'prettier'

/** Formats a type, or a simple value, with Prettier's defaults. */
export async function formatType(type: string): Promise<string> {
    try {
        const source = await format(`type T = ${type}`, {
            parser: 'typescript',
            printWidth: 60,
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

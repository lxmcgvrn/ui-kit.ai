import { format } from 'prettier'

import type { Component, Prop } from '../../../lib/components.ts'

/**
 * A component's props as the interface they make up, such as `interface FormProps`,
 * after the imports and declarations of the types they name. Throws if it isn't
 * valid TypeScript.
 */
export async function formatInterface(name: string, component: Component) {
    const { declarations, imports, props, typeParameters } = component
    const parameters = typeParameters.length > 0 ? `<${typeParameters.join(', ')}>` : ''
    const members = props.map(toMember).join('\n')
    const head = [...imports, '', ...declarations].join('\n')

    return format(`${head}\n\ninterface ${name}Props${parameters} {\n${members}\n}`, {
        parser: 'typescript',
        semi: false,
    })
}

function toJsDoc(text: string) {
    if (text === '') return ''
    const lines = text.replaceAll('*/', '*\\/').split('\n')
    if (lines.length === 1) return `/** ${text} */\n`

    const body = lines.map((line) => ` * ${line}`).join('\n')

    return `/**\n${body}\n */\n`
}

function toMember({ defaultValue, description, isRequired, name, type }: Prop) {
    const docs = defaultValue == null ? description : `${description}\n@default ${defaultValue}`

    // Quoted, as some names aren't identifiers. Prettier unquotes the rest.
    return `${toJsDoc(docs.trim())}${JSON.stringify(name)}${isRequired ? '' : '?'}: ${type}`
}

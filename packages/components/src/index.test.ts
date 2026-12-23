import path from 'node:path'
import ts from 'typescript'
import { expect, test } from 'vitest'

const ENTRY = path.join(import.meta.dirname, 'index.ts')

const program = ts.createProgram([ENTRY], {
    jsx: ts.JsxEmit.Preserve,
    module: ts.ModuleKind.Preserve,
    strict: true,
    target: ts.ScriptTarget.ESNext,
    types: [],
})
const checker = program.getTypeChecker()
const source = program.getSourceFile(ENTRY)
const module = source && checker.getSymbolAtLocation(source)
const exports = new Map(
    (module ? checker.getExportsOfModule(module) : []).map((symbol) => [
        symbol.name,
        resolve(symbol),
    ])
)

// Our components, with how each is called. Re-exports, such as React Aria's
// `RouterProvider`, keep their own package's props and docs.
const ours = [...exports].flatMap(([name, symbol]) => {
    const [signature] = checker.getTypeOfSymbol(symbol).getCallSignatures()
    const isOurComponent =
        /^[A-Z]/.test(name) && signature != null && isOurs(signature.getDeclaration())

    return isOurComponent ? [[name, symbol, signature] as const] : []
})

// Each comment starts with the name it documents, as Go's do, such as
// "{@linkcode Button} performs an action…".
test.each(ours)('%s has JSDoc that starts with its name', (name, component) => {
    expect(readJSDoc(component)).toMatch(new RegExp(`^${name}\\b`))
})

const components = ours.filter(([, , signature]) => signature.parameters.length > 0)

test.each(components)('%s takes its props as an exported interface', (name, _, signature) => {
    expect(findProblems(name, signature)).toEqual([])
})

function findProblems(name: string, signature: ts.Signature) {
    const props = exports.get(`${name}Props`)
    if (props == null) {
        return [`${name}Props is not exported`]
    }

    const problems = []
    const [declaration] = props.declarations ?? []
    // An interface can't extend a union, so a union is the one `type` allowed.
    const isInterface = declaration != null && ts.isInterfaceDeclaration(declaration)
    const isUnion =
        declaration != null &&
        ts.isTypeAliasDeclaration(declaration) &&
        ts.isUnionTypeNode(declaration.type)
    if (!isInterface && !isUnion) {
        problems.push(`${name}Props is not an interface`)
    }

    const expected = `${name}Props${readTypeParameters(signature)}`
    const written = readFirstParameter(signature)
    if (written !== expected) {
        problems.push(`${name} takes ${written ?? 'no props'}, not ${expected}`)
    }

    for (const type of findUnexportedTypes(props)) {
        problems.push(`${type} is used, but not exported`)
    }

    return problems
}

/**
 * Our own types that a props interface uses, and the package doesn't export.
 * Only the members a reader sees count, not the types they come from.
 */
function findUnexportedTypes(props: ts.Symbol) {
    const exported = new Set(exports.values())
    const missing = new Set<string>()
    const seen = new Set<ts.Symbol>()

    const visitType = (symbol: ts.Symbol) => {
        if (seen.has(symbol)) {
            return
        }
        seen.add(symbol)
        readParts(symbol).forEach(visit)
    }
    const visit = (node: ts.Node): void => {
        if (ts.isTypeReferenceNode(node)) {
            const symbol = checker.getSymbolAtLocation(node.typeName)
            const type = symbol && resolve(symbol)
            const isOwnType =
                type != null &&
                !(type.flags & ts.SymbolFlags.TypeParameter) &&
                type.declarations?.some(isOurs) === true
            if (isOwnType) {
                if (!exported.has(type)) {
                    missing.add(type.name)
                }
                visitType(type)
            }
        }
        ts.forEachChild(node, visit)
    }

    visitType(props)

    return [...missing]
}

function isOurs(declaration: ts.Declaration) {
    const file = declaration.getSourceFile().fileName
    return file.startsWith(import.meta.dirname) && !file.includes('/node_modules/')
}

/** How the component declares its props, such as `FormProps<TFieldValues>`. */
function readFirstParameter(signature: ts.Signature) {
    return signature.getDeclaration().parameters[0]?.type?.getText()
}

/** A symbol's JSDoc, with each name it links to as plain text. */
function readJSDoc(symbol: ts.Symbol) {
    return symbol
        .getDocumentationComment(checker)
        .filter(({ kind }) => kind !== 'link')
        .map(({ text }) => text)
        .join('')
}

/**
 * What a type is made of: its type parameters, then an alias's own type, or an interface's members,
 * inherited ones too.
 */
function readParts(type: ts.Symbol): ts.Node[] {
    const declarations = type.declarations?.filter(isOurs) ?? []
    const aliases = declarations.filter(ts.isTypeAliasDeclaration)
    const interfaces = declarations.filter(ts.isInterfaceDeclaration)
    const members =
        interfaces.length > 0 ? checker.getDeclaredTypeOfSymbol(type).getProperties() : []

    return [
        ...[...aliases, ...interfaces].flatMap(({ typeParameters }) => typeParameters ?? []),
        ...aliases.map((alias) => alias.type),
        ...members.flatMap((member) => member.declarations?.filter(isOurs) ?? []),
    ]
}

/** The component's type parameters, as type arguments, such as `<TFieldValues>`. */
function readTypeParameters(signature: ts.Signature) {
    const names = signature.getTypeParameters()?.map(({ symbol }) => symbol.name) ?? []

    return names.length > 0 ? `<${names.join(', ')}>` : ''
}

function resolve(symbol: ts.Symbol) {
    return symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
}

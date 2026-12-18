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

// Our components. Re-exports, such as React Aria's `RouterProvider`, keep their
// own package's props and docs.
const ours = [...exports].filter(([name, symbol]) => {
    const [signature] = checker.getTypeOfSymbol(symbol).getCallSignatures()
    const declaration = signature?.getDeclaration()

    return /^[A-Z]/.test(name) && declaration != null && isOurs(declaration)
})

// Each comment starts with the name it documents, as Go's do, such as
// "{@linkcode Button} performs an action…".
test.each(ours)('%s has JSDoc that starts with its name', (name, component) => {
    expect(readJSDoc(component)).toMatch(new RegExp(`^${name}\\b`))
})

const components = ours.filter(([, symbol]) => {
    const [signature] = checker.getTypeOfSymbol(symbol).getCallSignatures()
    return (signature?.getDeclaration().parameters.length ?? 0) > 0
})

test.each(components)('%s takes its props as an exported interface', (name, component) => {
    expect(findProblems(name, component)).toEqual([])
})

function findProblems(name: string, component: ts.Symbol) {
    const props = exports.get(`${name}Props`)
    if (props == null) return [`${name}Props is not exported`]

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

    const expected = `${name}Props${readTypeParameters(component)}`
    const written = readFirstParameter(component)
    if (written !== expected)
        problems.push(`${name} takes ${written ?? 'no props'}, not ${expected}`)

    for (const type of findUnexportedTypes(props))
        problems.push(`${type} is used, but not exported`)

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
        if (seen.has(symbol)) return
        seen.add(symbol)
        for (const declaration of symbol.declarations ?? []) {
            if (!isOurs(declaration)) continue
            // Its type parameters' constraints and defaults are part of it.
            if (ts.isTypeAliasDeclaration(declaration) || ts.isInterfaceDeclaration(declaration)) {
                declaration.typeParameters?.forEach(visit)
            }
            // A union, or other alias, by what it's written as.
            if (ts.isTypeAliasDeclaration(declaration)) visit(declaration.type)
        }
        // An interface by its members, inherited ones too, once overridden.
        if (symbol.flags & ts.SymbolFlags.Interface) {
            for (const member of checker.getDeclaredTypeOfSymbol(symbol).getProperties()) {
                member.declarations?.filter(isOurs).forEach(visit)
            }
        }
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
                if (!exported.has(type)) missing.add(type.name)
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
function readFirstParameter(component: ts.Symbol) {
    const [signature] = checker.getTypeOfSymbol(component).getCallSignatures()
    const declaration = signature?.getDeclaration()
    if (declaration == null || !isOurs(declaration)) return

    return declaration.parameters[0]?.type?.getText()
}

/** A symbol's JSDoc, with each name it links to as plain text. */
function readJSDoc(symbol: ts.Symbol) {
    return symbol
        .getDocumentationComment(checker)
        .filter(({ kind }) => kind !== 'link')
        .map(({ text }) => text)
        .join('')
}

/** The component's type parameters, as type arguments, such as `<TFieldValues>`. */
function readTypeParameters(component: ts.Symbol) {
    const [signature] = checker.getTypeOfSymbol(component).getCallSignatures()
    const names = signature?.getTypeParameters()?.map(({ symbol }) => symbol.name) ?? []

    return names.length > 0 ? `<${names.join(', ')}>` : ''
}

function resolve(symbol: ts.Symbol) {
    return symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
}

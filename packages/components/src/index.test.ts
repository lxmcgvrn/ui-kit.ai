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

// Our components that take props. Re-exports, such as React Aria's
// `RouterProvider`, keep their own package's props.
const components = [...exports].filter(([name, symbol]) => {
    const [signature] = checker.getTypeOfSymbol(symbol).getCallSignatures()
    const declaration = signature?.getDeclaration()

    return (
        /^[A-Z]/.test(name) &&
        declaration != null &&
        isOurs(declaration) &&
        declaration.parameters.length > 0
    )
})

test.each(components)('%s takes its props as an exported interface', (name, component) => {
    expect(findProblems(name, component)).toEqual([])
})

// Our components that render React Aria's component of the same name, such as
// `Button`, where React Aria describes it.
const wrappers = components.flatMap(([name, component]) => {
    const wrapped = findWrapped(name, component)
    return wrapped != null && readJSDoc(wrapped) !== '' ? [[name, component, wrapped] as const] : []
})

test.each(wrappers)(
    '%s has the JSDoc of the React Aria component it wraps',
    (_, component, wrapped) => {
        expect(readJSDoc(component)).toBe(readJSDoc(wrapped))
    }
)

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

/** The React Aria component of the same name that a component renders, if any. */
function findWrapped(name: string, component: ts.Symbol) {
    let wrapped: ts.Symbol | undefined
    const visit = (node: ts.Node) => {
        if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
            const symbol = checker.getSymbolAtLocation(node.tagName)
            const element = symbol && resolve(symbol)
            const isReactAria = element?.declarations?.some((declaration) =>
                declaration.getSourceFile().fileName.includes('/react-aria-components/')
            )
            if (element?.name === name && isReactAria === true) wrapped = element
        }
        ts.forEachChild(node, visit)
    }
    if (component.valueDeclaration) visit(component.valueDeclaration)

    return wrapped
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

/**
 * A symbol's JSDoc as plain text: without links, code spans or the brackets
 * around a name, such as `<Breadcrumbs>`, however its lines are wrapped.
 */
function readJSDoc(symbol: ts.Symbol) {
    return symbol
        .getDocumentationComment(checker)
        .filter(({ kind }) => kind !== 'link')
        .map(({ text }) => text)
        .join('')
        .replaceAll('`', '')
        .replace(/<([A-Z]\w*)>/g, '$1')
        .replace(/\s+/g, ' ')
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

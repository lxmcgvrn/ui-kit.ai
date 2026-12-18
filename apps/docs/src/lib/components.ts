import { readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

import { hrefs } from './hrefs'
import { SITE } from './links'

/** A component's JSDoc and props, as Markdown. */
export interface Component {
    /** The types its props name that no package exports, as their packages declare them. */
    declarations: string[]
    /** Its comment, on one line. */
    description: string
    /** What its props' types need imported, such as `import type * as React from 'react'`. */
    imports: string[]
    props: Prop[]
    /** The pages its `@see` tags link to. */
    see: string[]
    /** Its type parameters, as written, such as `TValue extends object = object`. */
    typeParameters: string[]
}

export interface Prop {
    defaultValue: null | string
    description: string
    isRequired: boolean
    name: string
    type: string
}

const HERE = fileURLToPath(import.meta.url)

/** The docs' component pages, a folder each, named like its component's folder. */
export const PAGES = path.join(process.cwd(), 'src/app/docs/components')

/** How the reader compiles the library, as an app that uses it would. */
export const OPTIONS: ts.CompilerOptions = {
    jsx: ts.JsxEmit.Preserve,
    module: ts.ModuleKind.Preserve,
    strict: true,
    target: ts.ScriptTarget.ESNext,
    // Skips Node's types, which are big and unused here.
    types: [],
}

/** The modules an interface can import its types from. */
interface Importable {
    /** The module that exports each type, under its own name. */
    exporters: Map<ts.Symbol, string>
    /** The module each namespace types are written in comes from, such as `React`. */
    namespaces: Map<string, string>
}

// TypeScript's defaults, without cutting long types short.
const TYPE_FORMAT =
    ts.TypeFormatFlags.AllowUniqueESSymbolType |
    ts.TypeFormatFlags.NoTruncation |
    ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope |
    // As `React.MouseEvent`, unlike the DOM's `MouseEvent`.
    ts.TypeFormatFlags.UseFullyQualifiedType

/** A component exported by the library. */
export const getComponent = createComponentReader('@ui-kit.ai/components', PAGES)

/**
 * Reads the components that a module exports. Each component their comments
 * name, such as `{@linkcode Menu}`, links to its page in `pages`, unless that's
 * the page it's on.
 */
export function createComponentReader(module: string, pages: string) {
    const { resolvedModule } = ts.resolveModuleName(module, HERE, OPTIONS, ts.sys)
    if (resolvedModule == null) throw new Error(`Cannot find ${module}`)

    const entry = resolvedModule.resolvedFileName
    const service = createService(entry)

    const modules = [module, ...readPeers(entry)]

    let program: ts.Program | undefined
    let components = new Map<string, Component>()

    return (name: string): Component => {
        const latest = service.getProgram()
        if (latest && latest !== program) {
            components = readComponents(latest, entry, pages, modules)
            program = latest
        }

        const component = components.get(name)
        if (component == null) throw new Error(`${name} is not exported by ${module}`)

        return component
    }
}

// Required props first, as they're what it takes to use a component.
function byRequiredThenName(a: Prop, b: Prop) {
    return (
        Number(b.isRequired) - Number(a.isRequired) ||
        a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })
    )
}

/** Stays in memory, so that an edit only re-checks what it changed. */
function createService(entry: string) {
    return ts.createLanguageService({
        ...ts.sys,
        getCompilationSettings: () => OPTIONS,
        getDefaultLibFileName: ts.getDefaultLibFilePath,
        getScriptFileNames: () => [entry],
        getScriptSnapshot: (file) => ts.ScriptSnapshot.fromString(ts.sys.readFile(file) ?? ''),
        // Packages only change on an install, so only the library's own files are checked.
        getScriptVersion: (file) =>
            file.includes('/node_modules/')
                ? ''
                : String(ts.sys.getModifiedTime?.(file)?.getTime()),
        useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
    })
}

function isFromPackage(declaration: ts.Declaration) {
    return declaration.getSourceFile().fileName.includes('/node_modules/')
}

/** An interface or class, which `typeToString` writes by its name. */
function isNamedObject(type: ts.Type) {
    const flags = ts.ObjectFlags.Class | ts.ObjectFlags.Interface | ts.ObjectFlags.Reference
    return (
        (type.flags & ts.TypeFlags.Object) !== 0 &&
        ((type as ts.ObjectType).objectFlags & flags) !== 0 &&
        // A tuple has none, though its type says every type has one.
        (type.symbol as ts.Symbol | undefined) != null
    )
}

/** A type a package declares in a module, not globally. */
function isPackageType(symbol: ts.Symbol) {
    return (
        symbol.declarations?.every(
            (declaration) =>
                isFromPackage(declaration) && ts.isExternalModule(declaration.getSourceFile())
        ) === true
    )
}

// React's DOM attributes would bury each component's own props.
function isReactAttribute(declaration: ts.Declaration) {
    return declaration.getSourceFile().fileName.includes('/node_modules/@types/react/')
}

function isReference(type: ts.Type): type is ts.TypeReference {
    return ((type as ts.ObjectType).objectFlags & ts.ObjectFlags.Reference) !== 0
}

/** A type's own name, unlike a type parameter's. */
function isType(symbol: ts.Symbol) {
    return (symbol.flags & ts.SymbolFlags.Type & ~ts.SymbolFlags.TypeParameter) !== 0
}

/**
 * A component's description and props. Its comments link to the pages in
 * `linkable`, except its own.
 */
function readComponent(
    checker: ts.TypeChecker,
    component: ts.Symbol,
    linkable: Set<string>,
    importable: Importable
) {
    const own = new Set(
        component.declarations?.map((declaration) => readPage(declaration.getSourceFile()))
    )
    const links = linkable.difference(own)
    const description = readMarkdown(component.getDocumentationComment(checker), links)
    const [signature] = checker.getTypeOfSymbol(component).getCallSignatures()
    const props = readProps(checker, signature, links)
    const typeParameters = readTypeParameters(signature)
    const written = [...props.map(({ type }) => type), ...typeParameters].join('\n')

    return {
        ...readImports(checker, signature, importable, written),
        description: description.replace(/\s+/g, ' ').trim(),
        props,
        see: readTags(checker, component, 'see'),
        typeParameters,
    }
}

/** Reads them all at once, as TypeScript sorts types by which it saw first. */
function readComponents(program: ts.Program, entry: string, pages: string, modules: string[]) {
    const checker = program.getTypeChecker()
    const importable = readImportable(program, entry, modules)
    const linkable = new Set(readdirSync(pages))

    return new Map(
        readExports(program, entry).map((exported) => [
            exported.name,
            readComponent(checker, resolve(checker, exported), linkable, importable),
        ])
    )
}

/** A type as its package declares it, such as `interface HoverEvent {…}`, without `export`. */
function readDeclaration(declaration: ts.Declaration) {
    return declaration.getText().replace(/^(?:export\s+)?(?:declare\s+)?/, '')
}

/** The defaults a component destructures, such as `variant = 'primary'`. */
function readDefaults(props: ts.Symbol) {
    const pattern = ts.getNameOfDeclaration(props.valueDeclaration)
    const elements = pattern && ts.isObjectBindingPattern(pattern) ? pattern.elements : []

    return new Map(
        elements.map(({ initializer, name, propertyName }) => [
            (propertyName ?? name).getText(),
            initializer?.getText(),
        ])
    )
}

/** The symbols a file exports, or none if the program doesn't include it. */
function readExports(program: ts.Program, file: string) {
    const checker = program.getTypeChecker()
    const source = program.getSourceFile(file)
    const module = source && checker.getSymbolAtLocation(source)

    return module ? checker.getExportsOfModule(module) : []
}

/**
 * Where to import each type from: the first of `modules` that exports it under
 * its own name, or the namespace it's written in. The first is the library itself.
 */
function readImportable(program: ts.Program, entry: string, modules: string[]): Importable {
    const checker = program.getTypeChecker()
    const exporters = new Map<ts.Symbol, string>()
    const namespaces = new Map<string, string>()

    for (const module of modules.toReversed()) {
        const { resolvedModule } = ts.resolveModuleName(module, entry, OPTIONS, ts.sys)
        const file = module === modules[0] ? entry : resolvedModule?.resolvedFileName

        for (const exported of file == null ? [] : readExports(program, file)) {
            const symbol = resolve(checker, exported)
            const [namespace, member] = readQualifiedName(checker, symbol).split('.')
            if (namespace != null && member != null) namespaces.set(namespace, module)
            if (symbol.name !== exported.name) continue

            exporters.set(symbol, module)
            // Such as `type Options = import('./lib').Options`, as JSDoc packages re-export a type.
            const target = checker.getDeclaredTypeOfSymbol(symbol).aliasSymbol
            if (target?.name === symbol.name) exporters.set(target, module)
        }
    }

    return { exporters, namespaces }
}

/**
 * What a component's interface needs for each type it names to resolve: an
 * import of each type a package exports, and a copy of each one it doesn't, such
 * as React Aria's `HoverEvent`. Only the types `written` names, as an alias such
 * as `ReactNode` can be written as its members.
 */
function readImports(
    checker: ts.TypeChecker,
    signature: ts.Signature | undefined,
    { exporters, namespaces }: Importable,
    written: string
) {
    const props = readPropSymbols(checker, signature)
    const typeParameters = signature?.getTypeParameters() ?? []
    const declared = [...props, ...typeParameters.map(({ symbol }) => symbol)].flatMap(
        (symbol) => symbol.declarations ?? []
    )
    const types = props.map((prop) => checker.getTypeOfSymbol(prop))
    const symbols = [
        ...readNamedTypes(checker, types),
        ...readWrittenTypes(checker, declared).map(([, symbol]) => symbol),
    ]
    // Each type, by the name `text` writes it with. Grows as each copy names more.
    const named = symbols.map((symbol) => [readQualifiedName(checker, symbol), symbol] as const)
    const used = new Map<string, string | ts.Symbol>()
    const declarations: string[] = []
    const namespaceImports = new Map<string, string>()
    const specifiers = new Map<string, Set<string>>()
    let text = written

    for (const [name, symbol] of named) {
        // The module it's imported from, or the type itself, if it's copied or global.
        const source = exporters.get(symbol) ?? symbol
        const other = used.get(name)
        // Not `MouseEvent` in `React.MouseEvent`.
        const isWritten = new RegExp(`(?<![\\w.])${name.replaceAll('.', '\\.')}\\b`).test(text)
        if (other === source || !isWritten) continue
        if (other != null)
            throw new Error(`Two types are written ${name}, so one would hide the other`)

        used.set(name, source)

        const [root = name] = name.split('.')
        const namespace = name.includes('.') ? namespaces.get(root) : undefined
        const module = exporters.get(symbol)

        if (namespace != null) {
            namespaceImports.set(namespace, root)
        } else if (module != null) {
            const specifier = symbol.name === name ? name : `${symbol.name} as ${name}`
            specifiers.set(module, (specifiers.get(module) ?? new Set()).add(specifier))
        } else if (isPackageType(symbol)) {
            const copies = symbol.declarations?.map(readDeclaration) ?? []
            declarations.push(...copies)
            text += copies.join('\n')

            named.push(...readWrittenTypes(checker, symbol.declarations ?? []))
        }
    }

    const imports = [
        ...[...namespaceImports].map(([module, root]) => [module, `* as ${root}`]),
        ...[...specifiers].map(([module, names]) => [
            module,
            `{ ${[...names].sort().join(', ')} }`,
        ]),
    ].sort(([a = ''], [b = '']) => a.localeCompare(b))

    return {
        declarations,
        imports: imports.map(([module, imported]) => `import type ${imported} from '${module}'`),
    }
}

/**
 * A comment as Markdown, with each component it names as code, linked to its
 * page if that's one of `links`.
 */
function readMarkdown(parts: ts.SymbolDisplayPart[], links: ReadonlySet<string>) {
    const markdown = parts.map((part) => {
        if (part.kind === 'link') return ''
        if (part.kind !== 'linkName') return part.text

        const code = `\`${part.text}\``
        const page = readPage((part as ts.JSDocLinkDisplayPart).target)
        return links.has(page) ? `[${code}](${SITE}${hrefs.component(page)})` : code
    })

    return markdown.join('')
}

/**
 * The named types that types are written with, as `typeToString` writes them:
 * an alias or interface by its name, and anything else by what it's made of.
 */
function readNamedTypes(checker: ts.TypeChecker, types: ts.Type[]) {
    const named = new Set<ts.Symbol>()
    const seen = new Set<ts.Type>()

    const visit = (type: ts.Type) => {
        if (seen.has(type)) return
        seen.add(type)

        if (type.aliasSymbol != null) {
            named.add(type.aliasSymbol)
            type.aliasTypeArguments?.forEach(visit)
        } else if (type.isUnionOrIntersection()) {
            type.types.forEach(visit)
        } else if (isNamedObject(type)) {
            named.add(type.symbol)
            if (isReference(type)) checker.getTypeArguments(type).forEach(visit)
        } else if (type.flags & ts.TypeFlags.Object) {
            for (const signature of type.getCallSignatures()) {
                signature
                    .getParameters()
                    .forEach((parameter) => visit(checker.getTypeOfSymbol(parameter)))
                visit(signature.getReturnType())
            }
            type.getProperties().forEach((property) => visit(checker.getTypeOfSymbol(property)))
        }
    }

    types.forEach(visit)

    return named
}

/** The folder a file is in, which names its component's page, such as `card`. */
function readPage({ fileName }: { fileName: string }) {
    return path.basename(path.dirname(fileName))
}

/** A package's peer dependencies, which are what its users can import types from. */
function readPeers(entry: string) {
    const file = ts.findConfigFile(path.dirname(entry), ts.sys.fileExists, 'package.json')
    const { peerDependencies = {} } = JSON.parse(ts.sys.readFile(file ?? '') ?? '{}') as {
        peerDependencies?: Record<string, string>
    }

    return Object.keys(peerDependencies).filter((peer) => !peer.startsWith('@types/'))
}

function readProp(
    checker: ts.TypeChecker,
    prop: ts.Symbol,
    defaults: Map<string, string | undefined>,
    links: ReadonlySet<string>
): Prop {
    const isRequired = (prop.flags & ts.SymbolFlags.Optional) === 0
    const written = readTypeAsWritten(checker, prop)
    const type =
        written ?? checker.typeToString(checker.getTypeOfSymbol(prop), undefined, TYPE_FORMAT)

    return {
        defaultValue: defaults.get(prop.name) ?? readTags(checker, prop, 'default')[0] ?? null,
        description: readMarkdown(prop.getDocumentationComment(checker), links),
        isRequired,
        name: prop.name,
        type: isRequired ? type : type.replace(/ \| undefined$/, ''),
    }
}

function readProps(
    checker: ts.TypeChecker,
    signature: ts.Signature | undefined,
    links: ReadonlySet<string>
) {
    const [props] = signature?.getParameters() ?? []
    const defaults = props ? readDefaults(props) : new Map<string, string | undefined>()

    return readPropSymbols(checker, signature)
        .map((prop) => readProp(checker, prop, defaults, links))
        .sort(byRequiredThenName)
}

/** The props a component's table shows, without React's DOM attributes. */
function readPropSymbols(checker: ts.TypeChecker, signature: ts.Signature | undefined) {
    const [props] = signature?.getParameters() ?? []
    const symbols = props ? checker.getTypeOfSymbol(props).getProperties() : []

    return symbols.filter((prop) => prop.declarations?.every(isReactAttribute) !== true)
}

/**
 * A type's name as `typeToString` writes it, such as `React.FocusEvent` for a type
 * in a namespace, or `HoverEvent` for one in a module.
 */
function readQualifiedName(checker: ts.TypeChecker, symbol: ts.Symbol) {
    const qualified = checker.getFullyQualifiedName(symbol)
    return qualified.startsWith('"') ? symbol.name : qualified
}

/** The text of each of a symbol's tags called `name`, such as `@default`. */
function readTags(checker: ts.TypeChecker, symbol: ts.Symbol, name: string) {
    return symbol
        .getJsDocTags(checker)
        .filter((tag) => tag.name === name)
        .map((tag) => ts.displayPartsToString(tag.text))
}

/**
 * A type named from another package, such as `UseFormProps<Values>`, as written,
 * but by the name its package exports. Its package documents it better than its
 * expanded type can.
 */
function readTypeAsWritten(checker: ts.TypeChecker, prop: ts.Symbol) {
    const declaration = prop.valueDeclaration
    if (declaration == null || !ts.isPropertySignature(declaration)) return
    const written = declaration.type
    if (isFromPackage(declaration) || written == null || !ts.isTypeReferenceNode(written)) return

    const name = checker.getSymbolAtLocation(written.typeName)
    const type = name && resolve(checker, name)

    if (type?.declarations?.every(isFromPackage) !== true) return

    const typeArguments = written.getText().slice(written.typeName.getEnd() - written.getStart())
    return `${readQualifiedName(checker, type)}${typeArguments}`
}

function readTypeParameters(signature: ts.Signature | undefined) {
    const typeParameters = signature?.getTypeParameters() ?? []
    return typeParameters.flatMap(({ symbol }) =>
        (symbol.declarations ?? []).map((declaration) => declaration.getText())
    )
}

/**
 * The types that declarations name, by the name each is written with, such as
 * `ForwardedRef` in `ref?: ForwardedRef<T>`. Types alone can't say, as a union
 * folds in the members of a union it names.
 */
function readWrittenTypes(checker: ts.TypeChecker, declarations: ts.Node[]) {
    const written: (readonly [string, ts.Symbol])[] = []

    const visit = (node: ts.Node) => {
        if (ts.isTypeReferenceNode(node)) {
            const name = checker.getSymbolAtLocation(node.typeName)
            const type = name && resolve(checker, name)
            if (type && isType(type)) written.push([node.typeName.getText(), type])
        }

        ts.forEachChild(node, visit)
    }

    declarations.forEach(visit)

    return written
}

/** The symbol an export or import names, such as a re-exported component. */
function resolve(checker: ts.TypeChecker, symbol: ts.Symbol) {
    return symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
}

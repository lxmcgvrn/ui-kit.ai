import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

import { hrefs } from './hrefs'
import { toRelativeLinks } from './links'

/** A component's JSDoc and props, as Markdown. */
export interface Component {
    /** Its comment, on one line. */
    description: string
    props: Prop[]
}

export interface Prop {
    defaultValue: null | string
    description: string
    isRequired: boolean
    name: string
    type: string
}

const HERE = fileURLToPath(import.meta.url)

/** The docs' component pages, a folder each, named like the component's folder. */
export const PAGES = path.join(process.cwd(), 'src/app/docs/components')

const OPTIONS: ts.CompilerOptions = {
    jsx: ts.JsxEmit.Preserve,
    module: ts.ModuleKind.Preserve,
    strict: true,
    target: ts.ScriptTarget.ESNext,
    // Skips Node's types, which are big and unused here.
    types: [],
}

// TypeScript's defaults, without cutting long types short.
const TYPE_FORMAT =
    ts.TypeFormatFlags.AllowUniqueESSymbolType |
    ts.TypeFormatFlags.NoTruncation |
    ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope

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

    let program: ts.Program | undefined
    let components = new Map<string, Component>()

    return (name: string): Component => {
        const latest = service.getProgram()
        if (latest && latest !== program) {
            components = readComponents(latest, entry, pages)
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
        getScriptVersion: (file) => String(ts.sys.getModifiedTime?.(file)?.getTime()),
        useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
    })
}

function isFromPackage(declaration: ts.Declaration) {
    return declaration.getSourceFile().fileName.includes('/node_modules/')
}

// React's DOM attributes would bury each component's own props.
function isReactAttribute(declaration: ts.Declaration) {
    return declaration.getSourceFile().fileName.includes('/node_modules/@types/react/')
}

/** Reads them all at once, as TypeScript sorts types by which it saw first. */
function readComponents(program: ts.Program, entry: string, pages: string) {
    const checker = program.getTypeChecker()
    const source = program.getSourceFile(entry)
    const module = source && checker.getSymbolAtLocation(source)
    const exports = module ? checker.getExportsOfModule(module) : []

    return new Map(
        exports.map((exported) => {
            const symbol =
                exported.flags & ts.SymbolFlags.Alias
                    ? checker.getAliasedSymbol(exported)
                    : exported
            const page = readSlug(symbol.valueDeclaration?.getSourceFile().fileName)
            const toMarkdown = (parts: ts.SymbolDisplayPart[]) =>
                toRelativeLinks(readMarkdown(parts, page, pages))

            const description = toMarkdown(symbol.getDocumentationComment(checker))
            return [
                exported.name,
                {
                    description: description.replace(/\s+/g, ' ').trim(),
                    props: readProps(checker, symbol, toMarkdown),
                },
            ]
        })
    )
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

/**
 * A comment as Markdown, with each component it names as code, linked to its
 * page if it has one and that isn't `page`.
 */
function readMarkdown(parts: ts.SymbolDisplayPart[], page: string | undefined, pages: string) {
    return parts
        .map((part) => {
            if (part.kind === 'link') return ''
            if (part.kind !== 'linkName') return part.text

            const slug = readSlug((part as ts.JSDocLinkDisplayPart).target.fileName)
            const hasPage =
                slug != null && slug !== page && existsSync(path.join(pages, slug, 'page.mdx'))
            return hasPage ? `[\`${part.text}\`](${hrefs.component(slug)})` : `\`${part.text}\``
        })
        .join('')
}

function readProps(
    checker: ts.TypeChecker,
    component: ts.Symbol,
    toMarkdown: (parts: ts.SymbolDisplayPart[]) => string
): Prop[] {
    const [signature] = checker.getTypeOfSymbol(component).getCallSignatures()
    const [props] = signature?.getParameters() ?? []
    if (props == null) return []

    const defaults = readDefaults(props)

    return checker
        .getTypeOfSymbol(props)
        .getProperties()
        .filter((prop) => prop.declarations?.every(isReactAttribute) !== true)
        .map((prop) => {
            const type =
                readTypeAsWritten(checker, prop) ??
                checker.typeToString(checker.getTypeOfSymbol(prop), undefined, TYPE_FORMAT)
            const tag = prop.getJsDocTags(checker).find(({ name }) => name === 'default')
            const isRequired = (prop.flags & ts.SymbolFlags.Optional) === 0

            return {
                defaultValue:
                    defaults.get(prop.name) ?? (tag ? ts.displayPartsToString(tag.text) : null),
                description: toMarkdown(prop.getDocumentationComment(checker)),
                isRequired,
                name: prop.name,
                type: isRequired ? type : type.replace(/ \| undefined$/, ''),
            }
        })
        .sort(byRequiredThenName)
}

/** The folder of the library's component that a file belongs to, such as `card`. */
function readSlug(file: string | undefined) {
    return file == null ? undefined : /\/src\/components\/([^/]+)\/[^/]+$/.exec(file)?.[1]
}

/**
 * A type named from another package, such as `UseFormProps<Values>`, as written.
 * Its package documents it better than its expanded type can.
 */
function readTypeAsWritten(checker: ts.TypeChecker, prop: ts.Symbol) {
    const declaration = prop.valueDeclaration
    if (declaration == null || !ts.isPropertySignature(declaration)) return
    const written = declaration.type
    if (isFromPackage(declaration) || written == null || !ts.isTypeReferenceNode(written)) return

    const name = checker.getSymbolAtLocation(written.typeName)
    const type = name && name.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(name) : name

    return type?.declarations?.every(isFromPackage) === true ? written.getText() : undefined
}

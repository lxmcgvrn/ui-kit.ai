import type * as TS from 'typescript'

import { realpathSync } from 'node:fs'
import path from 'node:path'

export interface Prop {
  default?: string
  deprecated: boolean
  /** JSDoc, as markdown. */
  description: string
  name: string
  required: boolean
  /** The type as written, minus `undefined` on optional props. */
  type: string
  /** A one-glance summary of `type`: `function`, `object`, alias names. */
  typeSummary: string
}

/** Packages whose props are part of a component's API: React Aria's. */
const DOCUMENTED_PACKAGES = /\/node_modules\/(react-aria-components|@react-(aria|stately|types))\//

/** Declared in this library or React Aria, so part of a component's API. */
function isDocumented(declaration: TS.Declaration): boolean {
  const fileName = declaration.getSourceFile().fileName

  return !fileName.includes('/node_modules/') || DOCUMENTED_PACKAGES.test(fileName)
}

/** On `globalThis`: Next dev re-runs server modules after every edit. */
const cache = globalThis as typeof globalThis & {
  propsCompiler?: Promise<{ files: Set<string>; service: TS.LanguageService; ts: typeof TS }>
}

/** Documented props of an exported type, without React's DOM attributes. */
export async function getProps(file: string, name: string): Promise<Prop[]> {
  const { files, service, ts } = await getCompiler()
  // Workspace packages are symlinks, which `isDocumented` would skip.
  const fileName = realpathSync(path.resolve(file))
  files.add(fileName)

  const program = service.getProgram()
  const checker = program?.getTypeChecker()
  const module = program?.getSourceFile(fileName)
  const moduleSymbol = module && checker?.getSymbolAtLocation(module)
  const exported = moduleSymbol && checker?.getExportsOfModule(moduleSymbol).find((symbol) => symbol.name === name)
  if (checker == null || module == null || exported == null) throw new Error(`${name} is not exported from ${file}`)

  const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported

  return checker
    .getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol))
    .filter((prop) => prop.declarations?.some(isDocumented) === true)
    .map((prop) => describe(ts, checker, module, prop))
}

function describe(ts: typeof TS, checker: TS.TypeChecker, module: TS.SourceFile, prop: TS.Symbol): Prop {
  const required = (prop.flags & ts.SymbolFlags.Optional) === 0
  const type = withoutUndefined(ts, checker.getTypeOfSymbolAtLocation(prop, module), required)
  const tags = prop.getJsDocTags(checker)

  return {
    default: ts.displayPartsToString(tags.find((tag) => tag.name === 'default')?.text) || undefined,
    deprecated: tags.some((tag) => tag.name === 'deprecated'),
    description: ts.displayPartsToString(prop.getDocumentationComment(checker)),
    name: prop.name,
    required,
    type: type
      .map((member) =>
        checker.typeToString(member, module, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope)
      )
      .join(' | '),
    typeSummary: [...new Set(type.map((member) => summarize(ts, checker, member)))].join(' | ').replace('false | true', 'boolean'),
  }
}

/** Lazy, as the compiler is heavy; mtime versions mean edits re-check little. */
function getCompiler() {
  cache.propsCompiler ??= import('typescript').then(({ default: ts }) => {
    const configFile = path.resolve('./tsconfig.json')
    const { options } = ts.parseJsonConfigFileContent(
      ts.readConfigFile(configFile, (fileName) => ts.sys.readFile(fileName)).config,
      ts.sys,
      path.dirname(configFile)
    )
    const files = new Set<string>()

    const service = ts.createLanguageService({
      // Resolving through pnpm's symlinked `node_modules` needs these.
      directoryExists: (directory) => ts.sys.directoryExists(directory),
      fileExists: (fileName) => ts.sys.fileExists(fileName),
      getCompilationSettings: () => options,
      getCurrentDirectory: () => process.cwd(),
      getDefaultLibFileName: ts.getDefaultLibFilePath,
      getDirectories: (directory) => ts.sys.getDirectories(directory),
      getScriptFileNames: () => [...files],
      getScriptSnapshot: (fileName) => {
        const text = ts.sys.readFile(fileName)

        return text === undefined ? undefined : ts.ScriptSnapshot.fromString(text)
      },
      // Installed packages don't change mid-session, so skip statting them.
      getScriptVersion: (fileName) => (fileName.includes('/node_modules/') ? '' : String(ts.sys.getModifiedTime?.(fileName)?.getTime())),
      readFile: (fileName) => ts.sys.readFile(fileName),
      realpath: (fileName) => ts.sys.realpath?.(fileName) ?? fileName,
    })

    return { files, service, ts }
  })

  return cache.propsCompiler
}

/** Function and object types read better by kind; aliases by name. */
function summarize(ts: typeof TS, checker: TS.TypeChecker, type: TS.Type): string {
  if (type.aliasSymbol) return type.aliasSymbol.name
  if (type.getCallSignatures().length > 0) return 'function'
  if (type.flags & ts.TypeFlags.Object) return 'object'

  return checker.typeToString(type)
}

/** Drops `| undefined` from optional props, where the `?` says it already. */
function withoutUndefined(ts: typeof TS, type: TS.Type, required: boolean): TS.Type[] {
  const members = type.isUnion() && type.aliasSymbol == null ? type.types : [type]

  return required ? members : members.filter((member) => (member.flags & ts.TypeFlags.Undefined) === 0)
}

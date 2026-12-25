import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

import { hrefs } from "./hrefs";
import { toRelativeLinks } from "./links";

/** A component's JSDoc and props, as Markdown. */
export interface Component {
  /** Its comment, on one line. */
  description: string;
  /**
   * Whose props it also takes, which `props` leaves out: those of a tag such as
   * `div`, of a `heading` or of `any` element, or the few that `react-aria` allows.
   */
  elementProps: null | string;
  props: Prop[];
  /** The pages its `@see` tags link to. */
  see: string[];
}

export interface Prop {
  defaultValue: null | string;
  description: string;
  isRequired: boolean;
  name: string;
  type: string;
}

type LiteralNode = ts.LiteralTypeNode & { literal: ts.LiteralExpression };

const HERE = fileURLToPath(import.meta.url);

/** The docs' component pages, a folder each, named like its component's folder. */
export const PAGES = path.join(process.cwd(), "src/app/docs/components");

const OPTIONS: ts.CompilerOptions = {
  jsx: ts.JsxEmit.Preserve,
  module: ts.ModuleKind.Preserve,
  strict: true,
  target: ts.ScriptTarget.ESNext,
  // Skips Node's types, which are big and unused here.
  types: [],
};

// The defaults of `typeToString`, without cutting long types short.
const TYPE_FORMAT =
  ts.NodeBuilderFlags.AllowUniqueESSymbolType |
  ts.NodeBuilderFlags.IgnoreErrors |
  ts.NodeBuilderFlags.NoTruncation |
  ts.NodeBuilderFlags.UseAliasDefinedOutsideCurrentScope |
  // As `React.MouseEvent`, unlike the DOM's `MouseEvent`.
  ts.NodeBuilderFlags.UseFullyQualifiedType;

// Sorts each union's literals, as TypeScript lists them in the order it first met
// them in any file, so an unrelated import could swap two.
const TYPE_PRINTER = ts.createPrinter(
  {},
  {
    substituteNode: (_, node) =>
      ts.isUnionTypeNode(node) ? sortLiterals(node) : node,
  },
);

// The printer needs a file to copy text from, but the checker's types have none.
const NO_FILE = ts.createSourceFile("", "", ts.ScriptTarget.ESNext);

/** React Aria's interfaces of the props that every element takes. */
const REACT_ARIA_ELEMENT_PROPS = new Set([
  "GlobalDOMAttributes",
  "GlobalDOMEvents",
]);

/** The props React handles itself, which aren't an element's. */
const REACT_PROPS = new Set(["key", "ref"]);

/** TypeScript's interfaces of each tag's element. */
const TAG_NAME_MAPS = new Set([
  "HTMLElementTagNameMap",
  "SVGElementTagNameMap",
]);

/** A component exported by the library. */
export const getComponent = createComponentReader(
  "@ui-kit.ai/components",
  PAGES,
);

/**
 * Reads the components that a module exports. Each component their comments
 * name, such as `{@linkcode Menu}`, links to its page in `pages`, unless that's
 * the page it's on.
 */
export function createComponentReader(module: string, pages: string) {
  const { resolvedModule } = ts.resolveModuleName(
    module,
    HERE,
    OPTIONS,
    ts.sys,
  );
  if (resolvedModule == null) {
    throw new Error(`Cannot find ${module}`);
  }

  const entry = resolvedModule.resolvedFileName;
  const service = createService(entry);

  let program: ts.Program | undefined;
  let components = new Map<string, Component>();

  return (name: string): Component => {
    const latest = service.getProgram();
    if (latest && latest !== program) {
      components = readComponents(latest, entry, pages);
      program = latest;
    }

    const component = components.get(name);
    if (component == null) {
      throw new Error(`${name} is not exported by ${module}`);
    }

    return component;
  };
}

// Required props first, as they're what it takes to use a component.
function byRequiredThenName(a: Prop, b: Prop) {
  return (
    Number(b.isRequired) - Number(a.isRequired) ||
    a.name.localeCompare(b.name, "en", { sensitivity: "base" })
  );
}

/** Stays in memory, so that an edit only re-checks what it changed. */
function createService(entry: string) {
  return ts.createLanguageService({
    ...ts.sys,
    getCompilationSettings: () => OPTIONS,
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getScriptFileNames: () => [entry],
    getScriptSnapshot: (file) =>
      ts.ScriptSnapshot.fromString(ts.sys.readFile(file) ?? ""),
    // Packages only change on an install, so only the library's own files are checked.
    getScriptVersion: (file) =>
      file.includes("/node_modules/")
        ? ""
        : String(ts.sys.getModifiedTime?.(file)?.getTime()),
    useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
  });
}

/** Whether a prop is one of its element's, which would bury a component's own. */
function isElementProp({ declarations }: ts.Symbol) {
  return (
    declarations?.every(
      (declaration) =>
        isFromReact(declaration) || isFromReactAriaElement(declaration),
    ) === true
  );
}

function isFromPackage(declaration: ts.Declaration) {
  return declaration.getSourceFile().fileName.includes("/node_modules/");
}

function isFromReact(declaration: ts.Declaration) {
  return declaration
    .getSourceFile()
    .fileName.includes("/node_modules/@types/react/");
}

function isFromReactAriaElement({ parent }: ts.Declaration) {
  return (
    ts.isInterfaceDeclaration(parent) &&
    REACT_ARIA_ELEMENT_PROPS.has(parent.name.text)
  );
}

/** Whether a type is a string or number, such as `'sm'`. */
function isLiteral(type: ts.TypeNode): type is LiteralNode {
  return ts.isLiteralTypeNode(type) && ts.isLiteralExpression(type.literal);
}

/**
 * A component's description and props. Its comments link to the pages in
 * `linkable`, except its own.
 */
function readComponent(
  checker: ts.TypeChecker,
  source: ts.Node,
  component: ts.Symbol,
  linkable: Set<string>,
) {
  const own = new Set(
    component.declarations?.map((declaration) =>
      readPage(declaration.getSourceFile()),
    ),
  );
  const links = linkable.difference(own);
  const description = readMarkdown(
    component.getDocumentationComment(checker),
    links,
  );
  const [signature] = checker.getTypeOfSymbol(component).getCallSignatures();
  const [props] = signature?.getParameters() ?? [];
  const all = props ? checker.getTypeOfSymbol(props).getProperties() : [];
  const documented = all.filter((prop) => !isElementProp(prop));

  return {
    description: description.replace(/\s+/g, " ").trim(),
    elementProps: readElementProps(checker, source, all),
    props: readProps(checker, props, documented, links),
    see: readTags(checker, component, "see"),
  };
}

/** Reads them all at once, as TypeScript sorts types by which it saw first. */
function readComponents(program: ts.Program, entry: string, pages: string) {
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(entry);
  const module = source && checker.getSymbolAtLocation(source);
  if (source == null || module == null) {
    return new Map<string, Component>();
  }

  const linkable = new Set(readdirSync(pages));

  return new Map(
    checker
      .getExportsOfModule(module)
      .map((exported) => [
        exported.name,
        readComponent(checker, source, resolve(checker, exported), linkable),
      ]),
  );
}

/** The defaults a component destructures, such as `variant = 'primary'`. */
function readDefaults(props: ts.Symbol) {
  const pattern = ts.getNameOfDeclaration(props.valueDeclaration);
  const elements =
    pattern && ts.isObjectBindingPattern(pattern) ? pattern.elements : [];

  return new Map(
    elements.map(({ initializer, name, propertyName }) => [
      (propertyName ?? name).getText(),
      initializer?.getText(),
    ]),
  );
}

/** A prop's `@default`, unless it's React Aria's own class name, which our components replace. */
function readDefaultTag(checker: ts.TypeChecker, prop: ts.Symbol) {
  return readTags(checker, prop, "default").find(
    (text) => !text.includes("react-aria-"),
  );
}

/** Whose props a component takes, from those that aren't its own and the element its `ref` is to. */
function readElementProps(
  checker: ts.TypeChecker,
  source: ts.Node,
  props: ts.Symbol[],
) {
  const elementProps = props.filter(
    (prop) => isElementProp(prop) && !REACT_PROPS.has(prop.name),
  );
  if (elementProps.length === 0) {
    return null;
  }
  if (
    !elementProps.some((prop) => prop.declarations?.some(isFromReact) === true)
  ) {
    return "react-aria";
  }

  const ref = props.find((prop) => prop.name === "ref");
  const type = ref && /(HTML|SVG)\w*Element/.exec(readType(checker, ref))?.[0];
  const [tag = "any", ...others] = readTagNames(checker, source, type);
  if (others.length === 0) {
    return tag;
  }

  return tag === "h1" ? "heading" : "any";
}

/**
 * A comment as Markdown, with each component it names as code, linked to its
 * page if that's one of `links`.
 */
function readMarkdown(
  parts: ts.SymbolDisplayPart[],
  links: ReadonlySet<string>,
) {
  const markdown = parts.map((part) => {
    if (part.kind === "link") {
      return "";
    }
    if (part.kind !== "linkName") {
      return part.text;
    }

    const code = `\`${part.text}\``;
    const page = readPage((part as ts.JSDocLinkDisplayPart).target);
    return links.has(page) ? `[${code}](${hrefs.component(page)})` : code;
  });

  return toRelativeLinks(markdown.join(""));
}

/** The folder a file is in, which names its component's page, such as `card`. */
function readPage({ fileName }: { fileName: string }) {
  return path.basename(path.dirname(fileName));
}

function readProp(
  checker: ts.TypeChecker,
  prop: ts.Symbol,
  defaults: Map<string, string | undefined>,
  links: ReadonlySet<string>,
): Prop {
  const isRequired = (prop.flags & ts.SymbolFlags.Optional) === 0;
  const type = readTypeAsWritten(checker, prop) ?? readType(checker, prop);

  return {
    defaultValue:
      defaults.get(prop.name) ?? readDefaultTag(checker, prop) ?? null,
    description: readMarkdown(prop.getDocumentationComment(checker), links),
    isRequired,
    name: prop.name,
    type: isRequired ? type : type.replace(/ \| undefined$/, ""),
  };
}

/** The props a component's table shows, from the `props` parameter it destructures them from. */
function readProps(
  checker: ts.TypeChecker,
  props: ts.Symbol | undefined,
  documented: ts.Symbol[],
  links: ReadonlySet<string>,
) {
  const defaults = props
    ? readDefaults(props)
    : new Map<string, string | undefined>();

  return documented
    .map((prop) => readProp(checker, prop, defaults, links))
    .sort(byRequiredThenName);
}

/**
 * A type's name as `typeToString` writes it, such as `React.FocusEvent` for a type
 * in a namespace, or `HoverEvent` for one in a module.
 */
function readQualifiedName(checker: ts.TypeChecker, symbol: ts.Symbol) {
  const qualified = checker.getFullyQualifiedName(symbol);
  return qualified.startsWith('"') ? symbol.name : qualified;
}

/** The tags of the elements with a type, such as `h1` to `h6` for `HTMLHeadingElement`. */
function readTagNames(
  checker: ts.TypeChecker,
  source: ts.Node,
  type: string | undefined,
) {
  return checker
    .getSymbolsInScope(source, ts.SymbolFlags.Interface)
    .filter(({ name }) => TAG_NAME_MAPS.has(name))
    .flatMap((map) => checker.getDeclaredTypeOfSymbol(map).getProperties())
    .filter((tag) => readType(checker, tag) === type)
    .map((tag) => tag.name);
}

/** The text of each of a symbol's tags called `name`, such as `@default`. */
function readTags(checker: ts.TypeChecker, symbol: ts.Symbol, name: string) {
  return symbol
    .getJsDocTags(checker)
    .filter((tag) => tag.name === name)
    .map((tag) => ts.displayPartsToString(tag.text));
}

function readType(checker: ts.TypeChecker, prop: ts.Symbol) {
  const type = checker.typeToTypeNode(
    checker.getTypeOfSymbol(prop),
    undefined,
    TYPE_FORMAT,
  );
  if (type == null) {
    throw new Error(`Cannot read the type of ${prop.name}`);
  }

  return TYPE_PRINTER.printNode(ts.EmitHint.Unspecified, type, NO_FILE);
}

/**
 * A type named from another package, such as `UseFormProps<Values>`, as written,
 * but by the name its package exports. Its package documents it better than its
 * expanded type can.
 */
function readTypeAsWritten(checker: ts.TypeChecker, prop: ts.Symbol) {
  const declaration = prop.valueDeclaration;
  if (declaration == null || !ts.isPropertySignature(declaration)) {
    return;
  }
  const written = declaration.type;
  if (
    isFromPackage(declaration) ||
    written == null ||
    !ts.isTypeReferenceNode(written)
  ) {
    return;
  }

  const name = checker.getSymbolAtLocation(written.typeName);
  const type = name && resolve(checker, name);

  if (type?.declarations?.every(isFromPackage) !== true) {
    return;
  }

  const typeArguments = written
    .getText()
    .slice(written.typeName.getEnd() - written.getStart());
  return `${readQualifiedName(checker, type)}${typeArguments}`;
}

/** The symbol an export or import names, such as a re-exported component. */
function resolve(checker: ts.TypeChecker, symbol: ts.Symbol) {
  return symbol.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol;
}

/** Puts a union's literals first, in order. The rest keep their order, such as `null` last. */
function sortLiterals({ types }: ts.UnionTypeNode) {
  const literals = types
    .filter(isLiteral)
    .sort((a, b) =>
      a.literal.text.localeCompare(b.literal.text, "en", { numeric: true }),
    );
  const others = types.filter((type) => !isLiteral(type));

  return ts.factory.createUnionTypeNode([...literals, ...others]);
}

import { readdirSync } from "node:fs";
import path from "node:path";

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * Keeps the component classes on an element to one CSS file's, so that the order
 * of the files never decides which of them wins. Utilities can join them, as
 * they always win.
 *
 * A class's file is the start of its name: `collection__item--grid` is from
 * `collection.css`. What `styles/collection.ts` exports has classes from
 * `styles/collection.css`.
 * @param {string} folder Where the CSS files are.
 * @returns {TSESLint.RuleModule<'component' | 'files'>}
 */
export const createOneCssFile = (folder) => {
  const files = readdirSync(folder, { encoding: "utf8", recursive: true })
    .filter((file) => file.endsWith(".css"))
    .map((file) => path.basename(file, ".css"));

  return {
    create: ({ report, sourceCode }) => ({
      JSXAttribute: (node) => {
        if (node.name.name !== "className" || !node.value) {
          return;
        }

        const [file, other] = new Set(readFiles(node.value, sourceCode, files));
        const component = readImport(node.parent.name, sourceCode);
        if (file !== undefined && other !== undefined) {
          report({ data: { file, other }, messageId: "files", node });
        } else if (file !== undefined && (component ?? file) !== file) {
          const name = sourceCode.getText(node.parent.name);
          const data = { component, file, name };
          report({ data, messageId: "component", node });
        }
      },
    }),
    meta: {
      docs: { description: "An element's component classes are in one file." },
      messages: {
        component:
          "Give `{{ name }}` utilities, or a class from `{{ component }}.css`. Its own classes may win over one from `{{ file }}.css`.",
        files:
          "Use component classes from `{{ file }}.css` or `{{ other }}.css`, not both, as either may win. Use utilities for the rest.",
      },
      schema: [],
      type: "problem",
    },
  };
};

/**
 * The CSS file of each component class in some code, and in the variables it uses.
 * @param {TSESTree.Node} node
 * @param {Readonly<TSESLint.SourceCode>} sourceCode
 * @param {string[]} files
 * @param {Set<unknown>} seen The variables already read, as one may use itself.
 * @returns {string[]}
 */
function readFiles(node, sourceCode, files, seen = new Set()) {
  // Markup has classes of its own.
  if (node.type === "JSXElement") {
    return [];
  }
  if (node.type === "Literal" || node.type === "TemplateElement") {
    return sourceCode
      .getText(node)
      .split(/[\s"'`]+/)
      .filter((name) => isComponentClass(name, files))
      .map(readFile);
  }

  const file = readImport(node, sourceCode);
  if (file !== undefined) {
    return files.filter((name) => name === file);
  }
  const value = readValue(node, sourceCode);
  if (value && !seen.has(value)) {
    seen.add(value);
    return readFiles(value, sourceCode, files, seen);
  }

  const keys = sourceCode.visitorKeys[node.type] ?? [];
  return keys
    .filter((key) => !isPropertyName(node, key))
    .flatMap((key) => /** @type {Record<string, any>} */ (node)[key] ?? [])
    .flatMap((child) => readFiles(child, sourceCode, files, seen));
}

/** @param {string} name */
function readFile(name) {
  return name.replace(/(__|--).*/, "");
}

/**
 * The name of the file of ours that a variable is imported from, without its extension.
 * @param {TSESTree.Node} node
 * @param {Readonly<TSESLint.SourceCode>} sourceCode
 */
function readImport(node, sourceCode) {
  const source = findVariable(node, sourceCode)?.defs[0]?.parent;
  if (!source || source.type !== "ImportDeclaration") {
    return undefined;
  }
  const from = source.source.value;
  return from.startsWith(".") ? path.basename(from) : undefined;
}

/**
 * @param {TSESTree.Node} node
 * @param {Readonly<TSESLint.SourceCode>} sourceCode
 * @returns {TSESLint.Scope.Variable | undefined}
 */
function findVariable(node, sourceCode) {
  if (node.type !== "Identifier" && node.type !== "JSXIdentifier") {
    return undefined;
  }
  /** @type {TSESLint.Scope.Scope | null} */
  let scope = sourceCode.getScope(node);
  while (scope) {
    const variable = scope.set.get(node.name);
    if (variable) {
      return variable;
    }
    scope = scope.upper;
  }
  return undefined;
}

/**
 * What a variable is set to where it's declared.
 * @param {TSESTree.Node} node
 * @param {Readonly<TSESLint.SourceCode>} sourceCode
 */
function readValue(node, sourceCode) {
  const definition = findVariable(node, sourceCode)?.defs[0]?.node;
  return definition && definition.type === "VariableDeclarator"
    ? definition.init
    : null;
}

/**
 * Whether a child is a name, as in `props.name` or `{ name: … }`, and not a variable.
 * @param {TSESTree.Node} node
 * @param {string} key
 */
function isPropertyName(node, key) {
  return (
    (node.type === "MemberExpression" && key === "property") ||
    (node.type === "Property" && key === "key")
  );
}

/**
 * Whether a class is a component's, part's or variant's, and is in one of some
 * CSS files.
 * @param {string} name
 * @param {string[]} files Without their extensions.
 */
export function isComponentClass(name, files) {
  const file = readFile(name);
  return files.includes(file) && PART.test(name.slice(file.length));
}

/** The part and the variant, as in `collection__item--grid`. */
const PART = /^(__[a-z]+(-[a-z]+)*)?(--[a-z]+(-[a-z]+)*)?$/;

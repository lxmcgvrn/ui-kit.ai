import { AST_NODE_TYPES, AST_TOKEN_TYPES } from '@typescript-eslint/utils'

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/**
 * A divider and the top-level statements beneath it, up to the next divider.
 * @typedef {object} Section
 * @property {TSESTree.BlockComment} divider The comment that opens the section.
 * @property {TSESTree.ProgramStatement[]} statements Its declarations, in order.
 * @property {string} title The divider's title.
 */

/**
 * A module split at its dividers.
 * @typedef {object} Layout
 * @property {TSESTree.ProgramStatement[]} preamble Statements above the first divider.
 * @property {Section[]} sections Each divider's section, in order.
 */

export const DIVIDER_WIDTH = 100

/** A line that opens or closes a divider: dashes and comment marks, no text. */
const RULE_LINE = /^[\s*/]*-{3,}[\s*/]*$/

const DECLARATIONS = new Set([
  AST_NODE_TYPES.ClassDeclaration,
  AST_NODE_TYPES.FunctionDeclaration,
  AST_NODE_TYPES.TSEnumDeclaration,
  AST_NODE_TYPES.TSInterfaceDeclaration,
  AST_NODE_TYPES.TSTypeAliasDeclaration,
])

/** @type {WeakMap<TSESLint.SourceCode, Layout>} */
const layouts = new WeakMap()

/**
 * The divider for a title, in the one shape the rules accept.
 * @type {(title: string) => string}
 */
export const formatDivider = (title) =>
  [`/* ${'-'.repeat(DIVIDER_WIDTH - 3)}`, ` * ${title}`, ` * ${'-'.repeat(DIVIDER_WIDTH - 5)}*/`].join('\n')

/**
 * Whether a comment opens like a divider: a block comment on a line of dashes.
 * @type {(comment: TSESTree.Comment) => comment is TSESTree.BlockComment}
 */
export const isDivider = (comment) => comment.type === AST_TOKEN_TYPES.Block && RULE_LINE.test(comment.value.split('\n')[0] ?? '')

/**
 * The text between a divider's dashes, on one line.
 * @type {(divider: TSESTree.BlockComment) => string}
 */
export const dividerTitle = (divider) =>
  divider.value
    .split('\n')
    .filter((line) => !RULE_LINE.test(line))
    .map((line) => line.replace(/^\s*\*?\s*/, '').trim())
    .filter((line) => line !== '')
    .join(' ')

/**
 * The module's sections, split at its top-level dividers.
 * @type {(sourceCode: TSESLint.SourceCode) => Layout}
 */
export const getLayout = (sourceCode) => {
  const cached = layouts.get(sourceCode)
  if (cached) return cached

  const { body } = sourceCode.ast
  const dividers = sourceCode
    .getAllComments()
    .filter(isDivider)
    .filter((comment) => !body.some((statement) => contains(statement, comment)))

  /** @type {Layout} */
  const layout = {
    preamble: [],
    sections: dividers.map((divider) => ({ divider, statements: [], title: dividerTitle(divider) })),
  }

  let current = -1
  for (const statement of body) {
    while ((dividers[current + 1]?.range[1] ?? Infinity) <= statement.range[0]) {
      current += 1
    }
    ;(layout.sections[current]?.statements ?? layout.preamble).push(statement)
  }

  layouts.set(sourceCode, layout)
  return layout
}

/**
 * Whether one node's source range holds another's.
 * @type {(outer: TSESTree.Node | TSESTree.Token, inner: TSESTree.Node | TSESTree.Token) => boolean}
 */
export const contains = (outer, inner) => outer.range[0] <= inner.range[0] && inner.range[1] <= outer.range[1]

/**
 * The declaration a top-level statement makes, looking through `export`.
 * @type {(statement: TSESTree.ProgramStatement) => TSESTree.Node | null}
 */
const declarationOf = (statement) => (statement.type === AST_NODE_TYPES.ExportNamedDeclaration ? statement.declaration : statement)

/**
 * The names a top-level statement declares, looking through `export`.
 * @type {(statement: TSESTree.ProgramStatement) => string[]}
 */
export const declaredNames = (statement) => {
  const node = declarationOf(statement)
  if (!node) return []

  if (node.type === AST_NODE_TYPES.VariableDeclaration) {
    return node.declarations.flatMap(({ id }) => (id.type === AST_NODE_TYPES.Identifier ? [id.name] : []))
  }
  if (DECLARATIONS.has(node.type) && 'id' in node && node.id?.type === AST_NODE_TYPES.Identifier) return [node.id.name]

  return []
}

/**
 * The component a `X.displayName = '…'` statement names, if any.
 * @type {(statement: TSESTree.ProgramStatement) => string | undefined}
 */
export const displayNameTarget = (statement) => {
  if (statement.type !== AST_NODE_TYPES.ExpressionStatement) return undefined
  if (statement.expression.type !== AST_NODE_TYPES.AssignmentExpression) return undefined

  const { left } = statement.expression
  if (left.type !== AST_NODE_TYPES.MemberExpression || left.object.type !== AST_NODE_TYPES.Identifier) return undefined
  if (left.property.type !== AST_NODE_TYPES.Identifier || left.property.name !== 'displayName') return undefined

  return left.object.name
}

/**
 * Whether a statement declares a type, which the build erases.
 * @type {(statement: TSESTree.ProgramStatement) => boolean}
 */
export const isTypeDeclaration = (statement) => {
  const type = declarationOf(statement)?.type
  return type === AST_NODE_TYPES.TSInterfaceDeclaration || type === AST_NODE_TYPES.TSTypeAliasDeclaration
}

/**
 * The section title for an export's name: `TableBody` becomes "Table body".
 * @type {(name: string) => string}
 */
export const titleFor = (name) =>
  name
    .split(/(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/)
    .map((word, index) => {
      if (word.length > 1 && word === word.toUpperCase()) return word
      return index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word.toLowerCase()
    })
    .join(' ')

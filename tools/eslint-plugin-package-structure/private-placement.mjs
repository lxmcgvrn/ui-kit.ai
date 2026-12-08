import { AST_NODE_TYPES } from '@typescript-eslint/utils'

import { contains, declaredNames, displayNameTarget, getLayout, isTypeDeclaration } from './sections.mjs'

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */
/** @import { Section } from './sections.mjs' */

/** @type {TSESLint.RuleModule<'belowUser' | 'eagerAbove' | 'wrongSection'>} */
export const privatePlacement = {
  create(context) {
    const { sourceCode } = context

    return {
      Program() {
        const { sections } = getLayout(sourceCode)

        /** @type {Map<TSESTree.ProgramStatement, Section>} */
        const sectionOf = new Map(sections.flatMap((section) => section.statements.map((statement) => [statement, section])))

        /**
         * The top-level statement a node sits in.
         * @type {(node: TSESTree.Node) => TSESTree.ProgramStatement | undefined}
         */
        const topLevel = (node) => sourceCode.ast.body.find((statement) => contains(statement, node))

        for (const section of sections) {
          section.statements.forEach((statement, index) => {
            if (!PRIVATE_DECLARATIONS.has(statement.type)) return

            const names = declaredNames(statement)

            for (const variable of sourceCode.getDeclaredVariables(statement)) {
              if (!names.includes(variable.name)) continue

              const users = variable.references.flatMap((reference) => {
                if (contains(statement, reference.identifier)) return []
                const user = topLevel(reference.identifier)
                if (!user || displayNameTarget(user) === variable.name) return []
                return [{ eager: isEager(reference), statement: user }]
              })

              const [firstUser] = users
              if (!firstUser) continue

              const own = users
                .filter((user) => sectionOf.get(user.statement) === section)
                .sort((a, b) => a.statement.range[0] - b.statement.range[0])
              const data = { name: variable.name, section: section.title }

              const [firstOwn] = own
              if (!firstOwn) {
                const other = sectionOf.get(firstUser.statement)?.title ?? nameOf(firstUser.statement)
                context.report({ data: { ...data, other }, messageId: 'wrongSection', node: statement })
                continue
              }

              const firstEager = own.find((user) => user.eager)
              if (firstEager) {
                if (firstEager.statement.range[0] < statement.range[0]) {
                  context.report({ data: { ...data, user: nameOf(firstEager.statement) }, messageId: 'eagerAbove', node: statement })
                }
                continue
              }

              if (firstOwn.statement.range[0] < statement.range[0]) continue
              // A type may sit directly above its first user, as props do.
              if (isTypeDeclaration(statement) && firstOwn.statement === section.statements[index + 1]) continue

              context.report({ data: { ...data, user: nameOf(firstOwn.statement) }, messageId: 'belowUser', node: statement })
            }
          })
        }
      },
    }
  },
  defaultOptions: [],
  meta: {
    docs: { description: 'Private declarations sit in a section that uses them, below their first user there.' },
    messages: {
      belowUser: 'Move `{{name}}` below `{{user}}`, the first thing in the “{{section}}” section that uses it.',
      eagerAbove: '`{{name}}` runs as the module loads, so declare it above `{{user}}`, its first user.',
      wrongSection: 'Nothing in the “{{section}}” section uses `{{name}}`. Move it to a section that does: “{{other}}”.',
    },
    schema: [],
    type: 'suggestion',
  },
}

const PRIVATE_DECLARATIONS = new Set([
  AST_NODE_TYPES.ClassDeclaration,
  AST_NODE_TYPES.FunctionDeclaration,
  AST_NODE_TYPES.TSEnumDeclaration,
  AST_NODE_TYPES.TSInterfaceDeclaration,
  AST_NODE_TYPES.TSTypeAliasDeclaration,
  AST_NODE_TYPES.VariableDeclaration,
])

const FUNCTIONS = new Set([AST_NODE_TYPES.ArrowFunctionExpression, AST_NODE_TYPES.FunctionDeclaration, AST_NODE_TYPES.FunctionExpression])

/**
 * Whether a reference runs as the module loads, outside every function body.
 * @type {(reference: TSESLint.Scope.Reference) => boolean}
 */
const isEager = (reference) => {
  if (reference.isTypeReference) return false

  /** @type {TSESTree.Node | undefined} */
  let node = reference.identifier.parent
  for (; node; node = node.parent) {
    if (FUNCTIONS.has(node.type)) return false
  }
  return true
}

/**
 * A name to point at a statement by in a message.
 * @type {(statement: TSESTree.ProgramStatement) => string}
 */
const nameOf = (statement) => declaredNames(statement)[0] ?? displayNameTarget(statement) ?? 'its first user'

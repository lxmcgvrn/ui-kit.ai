import { AST_NODE_TYPES } from '@typescript-eslint/utils'

import { declaredNames, displayNameTarget, getLayout, isTypeDeclaration, usesOf } from './sections.mjs'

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

        for (const section of sections) {
          section.statements.forEach((statement, index) => {
            if (!PRIVATE_DECLARATIONS.has(statement.type)) return

            for (const [name, users] of usesOf(sourceCode, statement)) {
              const [firstUser] = users
              if (!firstUser) continue

              const own = users
                .filter((user) => sectionOf.get(user.statement) === section)
                .sort((a, b) => a.statement.range[0] - b.statement.range[0])
              const data = { name, section: section.title ?? 'module' }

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
      belowUser: 'Move `{{name}}` below `{{user}}`, the first thing in its section that uses it.',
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

/**
 * A name to point at a statement by in a message.
 * @type {(statement: TSESTree.ProgramStatement) => string}
 */
const nameOf = (statement) => declaredNames(statement)[0] ?? displayNameTarget(statement) ?? 'its first user'

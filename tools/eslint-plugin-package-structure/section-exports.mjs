import { AST_NODE_TYPES } from '@typescript-eslint/utils'

import {
  declaredNames,
  displayNameTarget,
  formatDivider,
  getLayout,
  isDirective,
  isTypeDeclaration,
  titleFor,
  usesOf,
} from './sections.mjs'

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/** @type {TSESLint.RuleModule<'aboveFirstSection' | 'displayName' | 'extraType' | 'extraValue' | 'importInSection' | 'inlineExport' | 'noExport' | 'noSections' | 'oneSection' | 'privateFirst' | 'title' | 'typeFirst'>} */
export const sectionExports = {
  create(context) {
    const { sourceCode } = context

    return {
      Program() {
        const { preamble, sections } = getLayout(sourceCode)
        // Imports and directives such as 'use client' may sit above the first divider.
        for (const node of preamble.filter((node) => node.type !== AST_NODE_TYPES.ImportDeclaration && !isDirective(node))) {
          context.report({ messageId: 'aboveFirstSection', node })
        }

        const [only, ...rest] = sections
        if (only && rest.length === 0) {
          const exports = only.statements.filter((statement) => ['type', 'value'].includes(kindOf(statement)))
          const fits =
            exports.filter((node) => kindOf(node) === 'value').length <= 1 && exports.filter((node) => kindOf(node) === 'type').length <= 1
          const { divider } = only

          if (!divider && !fits) {
            context.report({ messageId: 'noSections', node: only.statements[0] ?? sourceCode.ast })
            return
          }
          if (divider && fits) {
            const next = sourceCode.getTokenAfter(divider, { includeComments: true })
            context.report({
              fix: (fixer) => fixer.removeRange([divider.range[0], next?.range[0] ?? divider.range[1]]),
              loc: divider.loc,
              messageId: 'oneSection',
            })
          }
        }

        for (const { divider, statements, title } of sections) {
          const kinds = statements.map(kindOf)
          const targets = statements.map(displayNameTarget)
          const types = statements.filter((_, index) => kinds[index] === 'type')
          const values = statements.filter((_, index) => kinds[index] === 'value')
          const [value] = values
          const valueName = value ? declaredNames(value)[0] : undefined
          // A section with no value may export a type alone, such as `SlotNode`.
          const exportName = valueName ?? (types[0] ? declaredNames(types[0])[0] : undefined)

          if (exportName === undefined) {
            context.report({
              data: { title: title ?? 'module' },
              loc: (divider ?? statements[0] ?? sourceCode.ast).loc,
              messageId: 'noExport',
            })
          } else if (divider && title !== titleFor(exportName)) {
            const expected = titleFor(exportName)
            context.report({
              data: { expected, name: exportName },
              fix: (fixer) => fixer.replaceTextRange(divider.range, formatDivider(expected)),
              loc: divider.loc,
              messageId: 'title',
            })
          }

          for (const node of values.slice(1)) context.report({ data: { name: declaredNames(node)[0] }, messageId: 'extraValue', node })
          for (const node of types.slice(1)) context.report({ data: { name: declaredNames(node)[0] }, messageId: 'extraType', node })

          const firstPrivate = kinds.findIndex(
            (kind, index) =>
              (kind === 'private' && !leadsExport(sourceCode, statements, index)) ||
              (kind === 'displayName' && targets[index] !== valueName)
          )
          const valueIndex = value ? statements.indexOf(value) : -1

          statements.forEach((node, index) => {
            const kind = kinds[index]
            const name = declaredNames(node)[0]

            if (node.type === AST_NODE_TYPES.ImportDeclaration) context.report({ messageId: 'importInSection', node })
            if (kind === 'reexport') context.report({ messageId: 'inlineExport', node })
            if ((kind === 'type' || kind === 'value') && firstPrivate !== -1 && index > firstPrivate) {
              context.report({ data: { name }, messageId: 'privateFirst', node })
            }
            if (kind === 'type' && valueIndex !== -1 && index > valueIndex) {
              context.report({ data: { name, value: valueName }, messageId: 'typeFirst', node })
            }

            const target = targets[index]
            const previous = statements[index - 1]
            if (target !== undefined && !(previous && declaredNames(previous).includes(target))) {
              context.report({ data: { name: target }, messageId: 'displayName', node })
            }
          })
        }
      },
    }
  },
  defaultOptions: [],
  meta: {
    docs: {
      description:
        'Each section exports one value and at most one type, first, under a title that names the value, or the type when there is no value.',
    },
    fixable: 'code',
    messages: {
      aboveFirstSection: 'Imports alone go above the first section divider. Move this into the section that uses it.',
      displayName: 'Put `{{name}}.displayName` directly below `{{name}}`.',
      extraType: '`{{name}}` needs its own section: a section exports one type, for its value’s props.',
      extraValue: '`{{name}}` needs its own section: a section exports one value.',
      importInSection: 'Imports go at the top of the module, above the first section divider.',
      inlineExport: 'Export declarations inline (`export function …`), so each export sits in its own section.',
      noExport: 'The “{{title}}” section needs an export: a component, hook, constant or type.',
      noSections:
        'This module has several exports. Split it into sections: a divider titled after each export, then that export, then its private pieces.',
      oneSection: 'A module with one export needs no section divider. Run --fix to remove it.',
      privateFirst: 'Move `{{name}}` above the section’s private pieces: public exports come first.',
      title: 'Title this section “{{expected}}”, after its export `{{name}}`.',
      typeFirst: 'Move `{{name}}` above `{{value}}`: the section’s type comes before its value.',
    },
    schema: [],
    type: 'suggestion',
  },
}

/**
 * What a statement is to its section: its public type or value, or private.
 * @type {(statement: TSESTree.ProgramStatement) => 'displayName' | 'private' | 'reexport' | 'type' | 'value'}
 */
const kindOf = (statement) => {
  if (statement.type === AST_NODE_TYPES.ExportAllDeclaration || statement.type === AST_NODE_TYPES.ExportDefaultDeclaration)
    return 'reexport'
  if (statement.type === AST_NODE_TYPES.ExportNamedDeclaration) {
    if (!statement.declaration) return 'reexport'
    return isTypeDeclaration(statement) ? 'type' : 'value'
  }
  return displayNameTarget(statement) === undefined ? 'private' : 'displayName'
}

/**
 * Whether `private-placement` wants a private above the section's export.
 * @type {(sourceCode: TSESLint.SourceCode, statements: TSESTree.ProgramStatement[], index: number) => boolean}
 */
const leadsExport = (sourceCode, statements, index) => {
  const statement = statements[index]
  if (!statement) return false

  for (const uses of usesOf(sourceCode, statement).values()) {
    const later = uses.filter((use) => statements.indexOf(use.statement) > index)
    if (later.some((use) => use.eager)) return true
    // A type may sit directly above its first user.
    const first = Math.min(...uses.map((use) => use.statement.range[0]))
    if (isTypeDeclaration(statement) && first === statements[index + 1]?.range[0]) return true
  }
  return false
}

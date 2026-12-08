import { AST_NODE_TYPES } from '@typescript-eslint/utils'

import { declaredNames, displayNameTarget, formatDivider, getLayout, isTypeDeclaration, titleFor } from './sections.mjs'

/** @import { TSESLint, TSESTree } from '@typescript-eslint/utils' */

/** @type {TSESLint.RuleModule<'aboveFirstSection' | 'displayName' | 'extraType' | 'extraValue' | 'importInSection' | 'inlineExport' | 'noPublicValue' | 'noSections' | 'privateFirst' | 'title' | 'typeFirst'>} */
export const sectionExports = {
  create(context) {
    const { sourceCode } = context

    return {
      Program() {
        const { preamble, sections } = getLayout(sourceCode)
        const code = preamble.filter(({ type }) => type !== AST_NODE_TYPES.ImportDeclaration)

        if (sections.length === 0) {
          if (code[0]) context.report({ messageId: 'noSections', node: code[0] })
          return
        }

        for (const node of code) context.report({ messageId: 'aboveFirstSection', node })

        for (const { divider, statements, title } of sections) {
          const kinds = statements.map(kindOf)
          const targets = statements.map(displayNameTarget)
          const types = statements.filter((_, index) => kinds[index] === 'type')
          const values = statements.filter((_, index) => kinds[index] === 'value')
          const [value] = values
          const valueName = value ? declaredNames(value)[0] : undefined

          if (valueName === undefined) {
            context.report({ data: { title }, loc: divider.loc, messageId: 'noPublicValue' })
          } else if (title !== titleFor(valueName)) {
            const expected = titleFor(valueName)
            context.report({
              data: { expected, name: valueName },
              fix: (fixer) => fixer.replaceTextRange(divider.range, formatDivider(expected)),
              loc: divider.loc,
              messageId: 'title',
            })
          }

          for (const node of values.slice(1)) context.report({ data: { name: declaredNames(node)[0] }, messageId: 'extraValue', node })
          for (const node of types.slice(1)) context.report({ data: { name: declaredNames(node)[0] }, messageId: 'extraType', node })

          const firstPrivate = kinds.findIndex(
            (kind, index) => kind === 'private' || (kind === 'displayName' && targets[index] !== valueName)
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
    docs: { description: 'Each section exports one value and at most one type, first, under a title that names the value.' },
    fixable: 'code',
    messages: {
      aboveFirstSection: 'Imports alone go above the first section divider. Move this into the section that uses it.',
      displayName: 'Put `{{name}}.displayName` directly below `{{name}}`.',
      extraType: '`{{name}}` needs its own section: a section exports one type, for its value’s props.',
      extraValue: '`{{name}}` needs its own section: a section exports one value.',
      importInSection: 'Imports go at the top of the module, above the first section divider.',
      inlineExport: 'Export declarations inline (`export function …`), so each export sits in its own section.',
      noPublicValue: 'The “{{title}}” section needs one exported value: a component, hook or constant.',
      noSections: 'Split this module into sections: a divider titled after the export, then one public export, then its private pieces.',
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

import { contains, dividerTitle, formatDivider, isDivider } from './sections.mjs'

/** @import { TSESLint } from '@typescript-eslint/utils' */

/** @type {TSESLint.RuleModule<'malformed' | 'nested' | 'untitled'>} */
export const sectionDivider = {
  create(context) {
    const { sourceCode } = context
    const { body } = sourceCode.ast

    return {
      Program() {
        for (const comment of sourceCode.getAllComments().filter(isDivider)) {
          if (body.some((statement) => contains(statement, comment))) {
            context.report({ loc: comment.loc, messageId: 'nested' })
            continue
          }

          const title = dividerTitle(comment)
          if (!title) {
            context.report({ loc: comment.loc, messageId: 'untitled' })
            continue
          }

          const expected = formatDivider(title)
          if (sourceCode.getText(comment) === expected) continue

          context.report({
            fix: (fixer) => fixer.replaceTextRange(comment.range, expected),
            loc: comment.loc,
            messageId: 'malformed',
          })
        }
      },
    }
  },
  defaultOptions: [],
  meta: {
    docs: { description: 'Section dividers take one shape: three lines, 100 wide, with a title.' },
    fixable: 'code',
    messages: {
      malformed: 'Section dividers are three lines, 100 wide: dashes, ` * Title`, dashes. Run --fix to redraw it.',
      nested: 'Section dividers go at the top level of the module, between declarations.',
      untitled: 'Give this section divider a title: the name of the section’s export, in sentence case.',
    },
    schema: [],
    type: 'layout',
  },
}

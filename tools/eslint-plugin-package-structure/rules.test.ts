import type { Rule } from 'eslint'

import { RuleTester } from 'eslint'
import tseslint from 'typescript-eslint'

import plugin from './index.mjs'
import { formatDivider } from './sections.mjs'

const tester = new RuleTester({
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
})

/** Reads a typescript-eslint rule as an ESLint one. */
const rule = (name: keyof typeof plugin.rules) => plugin.rules[name] as unknown as Rule.RuleModule

/** Joins sections into a module, each under its divider. */
const sections = (...parts: [title: string, code: string][]) =>
  parts.map(([title, code]) => `${formatDivider(title)}\n\n${code}`).join('\n\n')

describe('formatDivider', () => {
  it('draws three lines, 100 wide', () => {
    const lines = formatDivider('Table body').split('\n')
    expect(lines.map((line) => line.length)).toEqual([100, 13, 100])
  })
})

tester.run('section-divider', rule('section-divider'), {
  invalid: [
    {
      code: '/* --------\n * Table body\n * --------*/\nexport const a = 1',
      errors: [{ messageId: 'malformed' }],
      output: `${formatDivider('Table body')}\nexport const a = 1`,
    },
    {
      code: '/* ---------------\n * ------------- */\nexport const a = 1',
      errors: [{ messageId: 'untitled' }],
    },
    {
      code: `export function a() {\n  ${formatDivider('A')}\n  return 1\n}`,
      errors: [{ messageId: 'nested' }],
    },
  ],
  valid: [
    sections(['Table body', 'export const a = 1']),
    '/* -- not a divider */\nexport const a = 1',
    '// ----------\nexport const a = 1',
  ],
})

tester.run('section-exports', rule('section-exports'), {
  invalid: [
    {
      code: 'export const a = 1',
      errors: [{ messageId: 'noSections' }],
    },
    {
      code: `const a = 1\n\n${sections(['B', 'export const b = a'])}`,
      errors: [{ messageId: 'aboveFirstSection' }],
    },
    {
      code: sections(['Table', 'export function TableBody() {}']),
      errors: [{ messageId: 'title' }],
      output: sections(['Table body', 'export function TableBody() {}']),
    },
    {
      code: sections(['Table', 'export interface TableProps {}']),
      errors: [{ messageId: 'noPublicValue' }],
    },
    {
      code: sections(['A', 'export const a = 1\nexport const b = 2']),
      errors: [{ messageId: 'extraValue' }],
    },
    {
      code: sections(['A', 'export interface AProps {}\nexport type AOther = 1\nexport const a = 1']),
      errors: [{ messageId: 'extraType' }],
    },
    {
      code: sections(['A', 'function helper() {}\nexport function a() { helper() }']),
      errors: [{ messageId: 'privateFirst' }],
    },
    {
      code: sections(['A', 'export function a() {}\nexport interface AProps {}']),
      errors: [{ messageId: 'typeFirst' }],
    },
    {
      code: sections(['A', 'export function a() {}\nconst b = 1\na.displayName = "A"']),
      errors: [{ messageId: 'displayName' }],
    },
    {
      code: sections(['A', 'export const a = 1\nimport b from "b"']),
      errors: [{ messageId: 'importInSection' }],
    },
    {
      code: sections(['A', 'export const a = 1\nconst b = 2\nexport { b }']),
      errors: [{ messageId: 'inlineExport' }],
    },
  ],
  valid: [
    `import { x } from 'x'\n\n${sections(['Table body', 'export interface TableBodyProps {}\nexport function TableBody() {}\nTableBody.displayName = "TableBody"\nfunction helper() {}'])}`,
    sections(['URL field', 'export function URLField() {}']),
    sections(['Use scroll area', 'export function useScrollArea() {}']),
  ],
})

tester.run('private-placement', rule('private-placement'), {
  invalid: [
    {
      code: sections(['A', 'export function a() { return b() }'], ['C', 'export const c = 1\nfunction b() {}']),
      errors: [{ data: { name: 'b', other: 'A', section: 'C' }, messageId: 'wrongSection' }],
    },
    {
      code: sections(['A', 'export function a() { return <Label /> }\nfunction Icon() {}\nfunction Label() { return <Icon /> }']),
      errors: [{ data: { name: 'Icon', section: 'A', user: 'Label' }, messageId: 'belowUser' }],
    },
    {
      code: sections(['A', 'export const a = tv({ base })\nconst base = ["p-2"]']),
      errors: [{ data: { name: 'base', section: 'A', user: 'a' }, messageId: 'eagerAbove' }],
    },
    {
      code: sections([
        'A',
        'export function a() {}\ninterface LabelProps {}\nfunction Unused() {}\nfunction Label(props: LabelProps) { return a }',
      ]),
      errors: [{ data: { name: 'LabelProps', section: 'A', user: 'Label' }, messageId: 'belowUser' }],
    },
  ],
  valid: [
    sections(['A', 'export function a() { return <Label /> }\nfunction Label() { return <Icon /> }\nfunction Icon() {}']),
    sections(['A', 'export function a() {}\ninterface LabelProps {}\nfunction Label(props: LabelProps) { return a }']),
    sections(['A', 'export function a() { return styles() }\nconst base = ["p-2"]\nconst styles = tv({ base })']),
    sections(['A', 'export function a() { return useB() }']),
    sections(
      ['A', 'export function a() { return useCtx() }'],
      [
        'B',
        'export function b() { return useCtx() }\nfunction useCtx() { return Ctx }\nconst Ctx = createContext(null)\nCtx.displayName = "Ctx"',
      ]
    ),
    sections(['A', 'export function a() { return Ctx }'], ['B', 'export function b() { return Ctx }\nconst Ctx = 1']),
  ],
})

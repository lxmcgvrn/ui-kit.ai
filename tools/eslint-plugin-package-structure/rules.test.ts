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

/** Joins sections into a module, each under its divider. */
const sections = (...parts: [title: string, code: string][]) =>
  parts.map(([title, code]) => `${formatDivider(title)}\n\n${code}`).join('\n\n')

/** Sections, plus one more export, so the module needs its dividers. */
const multi = (...parts: [title: string, code: string][]) => sections(...parts, ['Other', 'export const other = 1'])

describe('formatDivider', () => {
  it('draws three lines, 100 wide', () => {
    const lines = formatDivider('Table body').split('\n')
    expect(lines.map((line) => line.length)).toEqual([100, 13, 100])
  })
})

tester.run('section-divider', plugin.rules['section-divider'], {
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

tester.run('section-exports', plugin.rules['section-exports'], {
  invalid: [
    {
      code: 'export const a = 1\nexport const b = 2',
      errors: [{ messageId: 'noSections' }],
    },
    {
      code: sections(['A', 'export const a = 1']),
      errors: [{ messageId: 'oneSection' }],
      output: 'export const a = 1',
    },
    {
      code: 'function helper() {}\nexport function a() { helper() }',
      errors: [{ messageId: 'privateFirst' }],
    },
    {
      code: `const a = 1\n\n${multi(['B', 'export const b = a'])}`,
      errors: [{ messageId: 'aboveFirstSection' }],
    },
    {
      code: multi(['Table', 'export function TableBody() {}']),
      errors: [{ messageId: 'title' }],
      output: multi(['Table body', 'export function TableBody() {}']),
    },
    {
      code: multi(['A', 'const a = 1']),
      errors: [{ messageId: 'noExport' }],
    },
    {
      code: multi(['Table', 'export interface TableProps {}']),
      errors: [{ messageId: 'title' }],
      output: multi(['Table props', 'export interface TableProps {}']),
    },
    {
      code: multi(['DEFAULT_THEMES', "export const DEFAULT_THEMES = ['light']"]),
      errors: [{ messageId: 'title' }],
      output: multi(['Default themes', "export const DEFAULT_THEMES = ['light']"]),
    },
    {
      code: multi(['A', 'export const a = 1\nexport const b = 2']),
      errors: [{ messageId: 'extraValue' }],
    },
    {
      code: multi(['A', 'export interface AProps {}\nexport type AOther = 1\nexport const a = 1']),
      errors: [{ messageId: 'extraType' }],
    },
    {
      code: multi(['A', 'function helper() {}\nexport function a() { helper() }']),
      errors: [{ messageId: 'privateFirst' }],
    },
    {
      code: multi(['A', 'export function a() {}\nexport interface AProps {}']),
      errors: [{ messageId: 'typeFirst' }],
    },
    {
      code: multi(['A', 'export function a() {}\nconst b = 1\na.displayName = "A"']),
      errors: [{ messageId: 'displayName' }],
    },
    {
      code: multi(['A', 'export const a = 1\nimport b from "b"']),
      errors: [{ messageId: 'importInSection' }],
    },
    {
      code: multi(['A', 'export const a = 1\nconst b = 2\nexport { b }']),
      errors: [{ messageId: 'inlineExport' }],
    },
  ],
  valid: [
    "'use client'\n\nimport { x } from 'x'\n\nexport interface AProps {}\nexport function A() {}\nA.displayName = 'A'\nfunction helper() {}",
    `import { x } from 'x'\n\n${multi(['Table body', 'export interface TableBodyProps {}\nexport function TableBody() {}\nTableBody.displayName = "TableBody"\nfunction helper() {}'])}`,
    multi(['URL field', 'export function URLField() {}']),
    multi(['Use scroll area', 'export function useScrollArea() {}']),
    multi(['Intent', "export type Intent = 'error'"]),
    multi(['Default themes', "export const DEFAULT_THEMES = ['light']"]),
    `'use client'\n\n${multi(['A', 'export const a = 1'])}`,
    multi(['A', 'const base = 1\nexport const a = base + 1']),
    multi(['A', 'interface AProps {}\nexport function a(props: AProps) {}']),
  ],
})

tester.run('private-placement', plugin.rules['private-placement'], {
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
    {
      code: 'function Icon() {}\nexport function a() { return <Icon /> }',
      errors: [{ data: { name: 'Icon', user: 'a' }, messageId: 'belowUser' }],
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

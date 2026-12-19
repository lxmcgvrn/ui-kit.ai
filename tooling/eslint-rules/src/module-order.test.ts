import { RuleTester } from 'eslint'
import tseslint from 'typescript-eslint'
import { describe, test } from 'vitest'

import { moduleOrder } from './module-order.mjs'

RuleTester.describe = describe
RuleTester.it = test

const tester = new RuleTester({
    languageOptions: {
        parser: tseslint.parser,
        parserOptions: { ecmaFeatures: { jsx: true } },
    },
})

/** A module that should change, named `card-list.tsx`. */
const invalid = (name: string, code: string, output: string) => ({
    code,
    errors: 1,
    filename: 'card-list.tsx',
    name,
    output,
})

const valid = (name: string, code: string) => ({ code, filename: 'card-list.tsx', name })

tester.run('module-order', moduleOrder as never, {
    invalid: [
        invalid(
            'puts the export named like the file first',
            'export const Card = 1\nexport const CardList = 2',
            'export const CardList = 2\nexport const Card = 1'
        ),
        invalid(
            'puts the code a component uses below it, in the order it uses it',
            'const b = 1\nconst a = 1\nexport function CardList() { return a + b }',
            'export function CardList() { return a + b }\nconst a = 1\nconst b = 1'
        ),
        invalid(
            'puts the types a component takes above it, and the types those use below it',
            'type Size = 1\nexport function CardList(props: Props) {}\ninterface Props { size: Size }',
            'interface Props { size: Size }\nexport function CardList(props: Props) {}\ntype Size = 1'
        ),
        invalid(
            'moves comments and the display name with their component',
            '/** Styles. */\nconst styles = 1\n\n/** A list. */\nexport function CardList() { return styles }\nCardList.displayName = "CardList"',
            '/** A list. */\nexport function CardList() { return styles }\nCardList.displayName = "CardList"\n\n/** Styles. */\nconst styles = 1'
        ),
        invalid(
            'puts code that several exports use below the first of them',
            'const styles = 1\nexport function CardList() { return styles }\nexport function Card() { return styles }',
            'export function CardList() { return styles }\nconst styles = 1\nexport function Card() { return styles }'
        ),
    ],
    valid: [
        valid(
            'keeps what runs as the module loads above what needs it',
            'const base = 1\nexport const CardList = tv(base)'
        ),
        valid(
            'keeps other exports in their order',
            'export function CardList() { return B + A }\nexport const A = 1\nexport const B = 2'
        ),
        valid(
            'keeps directives and imports at the top',
            '"use client"\nimport a from "a"\nexport const CardList = a'
        ),
        valid(
            'allows functions that use each other',
            'export function CardList() { return a() }\nfunction a() { return b() }\nfunction b() { return a() }'
        ),
    ],
})

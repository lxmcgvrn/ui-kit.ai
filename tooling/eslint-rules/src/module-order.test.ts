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

const divider = (title: string) => `/* ${'-'.repeat(77)}
 * ${title}
 * ${'-'.repeat(75)}*/

`
const cardList = divider('CardList')
const card = divider('Card')
const shared = divider('Shared')

tester.run('module-order', moduleOrder as never, {
    invalid: [
        invalid(
            'puts the export named like the file first',
            `${card}export const Card = 1\n${cardList}export const CardList = 2`,
            `${cardList}export const CardList = 2\n${card}export const Card = 1`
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
            'puts code that several components use in a section at the end',
            `const styles = 1\n${cardList}export function CardList() { return styles }\n${card}export function Card() { return styles }`,
            `${cardList}export function CardList() { return styles }\n${card}export function Card() { return styles }\n${shared}const styles = 1`
        ),
        invalid(
            'puts types that several components take in the section at the end',
            `${cardList}type Props = 1\nexport function CardList(props: Props) {}\n${card}export function Card(props: Props) {}`,
            `${cardList}export function CardList(props: Props) {}\n${card}export function Card(props: Props) {}\n${shared}type Props = 1`
        ),
        invalid(
            'puts code that only shared code uses below it',
            `${cardList}export function CardList() { return a() }\n${card}export function Card() { return a() }\n${shared}const b = 1\nfunction a() { return b }`,
            `${cardList}export function CardList() { return a() }\n${card}export function Card() { return a() }\n${shared}function a() { return b }\nconst b = 1`
        ),
        invalid(
            'puts code that several exports use below the first of them, in a module with one component',
            'const a = 1\nexport function CardList() { return a }\nexport function getCards() { return a }',
            'export function CardList() { return a }\nconst a = 1\nexport function getCards() { return a }'
        ),
        invalid(
            'opens the section of each export with a divider, above its types and comments',
            'type Props = 1\nexport function CardList(props: Props) {}\n\n/** A card. */\nexport function Card() {}',
            `${cardList}type Props = 1\nexport function CardList(props: Props) {}\n\n${card}/** A card. */\nexport function Card() {}`
        ),
        invalid(
            'redraws a divider with the wrong title or width',
            `/* --- */\nexport function CardList() {}\n${divider('A card')}export function Card() {}`,
            `${cardList}export function CardList() {}\n${card}export function Card() {}`
        ),
        invalid(
            'removes the divider from a module with one component',
            `${cardList}interface Props {}\nexport function CardList(props: Props) {}`,
            'interface Props {}\nexport function CardList(props: Props) {}'
        ),
        invalid(
            'removes a divider from code that is not an export',
            `${cardList}export function CardList() { return a }\n${divider('Helpers')}const a = 1\n${card}export function Card() {}`,
            `${cardList}export function CardList() { return a }\nconst a = 1\n${card}export function Card() {}`
        ),
        invalid(
            'keeps a comment above a divider where it is',
            `export function CardList() {}\n// Below are parts.\n${divider('Parts')}export function Card() {}`,
            `${cardList}export function CardList() {}\n// Below are parts.\n${card}export function Card() {}`
        ),
    ],
    valid: [
        valid(
            'keeps what runs as the module loads above what needs it',
            'const base = 1\nexport const CardList = tv(base)'
        ),
        valid(
            'keeps shared code that runs as the module loads above what needs it',
            `${cardList}const base = 1\nexport const CardList = tv(base)\n${card}export const Card = tv(base)`
        ),
        valid(
            'keeps the props of a component with it when another component uses them',
            `${cardList}interface CardListProps { size: Size }\nexport function CardList(props: CardListProps) {}\ntype Size = 1\n${card}interface CardProps extends CardListProps {}\nexport function Card(props: CardProps) {}`
        ),
        valid(
            'keeps other exports in their order',
            `${cardList}export function CardList() { return B + A }\n${divider('A')}export const A = 1\n${divider('B')}export const B = 2`
        ),
        valid(
            'needs no dividers for one component, whatever else the module exports',
            'export interface CardListProps {}\nexport function CardList(props: CardListProps) {}\nexport const getCards = () => []'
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

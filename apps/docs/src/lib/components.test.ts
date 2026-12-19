import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, test } from 'vitest'

import { createComponentReader } from './components'

// Pages for some of the fixture library's components, a folder each.
const PAGES = path.join(import.meta.dirname, 'fixtures/pages')
const getFixture = createComponentReader('./fixtures/components', PAGES)
const getFixtureProps = (name: string) => getFixture(name).props
const getLibraryComponent = createComponentReader('./fixtures/library', PAGES)

describe('links', () => {
    // `List` and `Item` share a page, `Card` has its own, and `Unpaged` has none.
    test("link each component a comment names to its page, unless it's this one or there's none", () => {
        expect(getLibraryComponent('List').description).toBe(
            '`List` shows `Item`s in a [`Card`](/docs/components/card), after an `Unpaged`.'
        )
    })

    test("are the same in a prop's comment", () => {
        expect(getLibraryComponent('List').props).toEqual([
            expect.objectContaining({
                description: 'The `Item`s, in a [`Card`](/docs/components/card).',
            }),
        ])
    })
})

test("reads the pages a component's `@see` tags link to", () => {
    expect(getLibraryComponent('List').see).toEqual([
        'https://example.com/list',
        'https://example.com/item',
    ])
})

describe('types and defaults', () => {
    const props = getFixtureProps('TypesAndDefaults')

    test.each([
        ['both', 'Size', "'sm'"],
        ['described', 'string', null],
        ['destructured', 'Size', "'sm'"],
        ['fromPackage', "React.ComponentProps<'i'>", null],
        ['nullable', 'string | null', null],
        ['renamed', 'number', '1'],
        ['required', 'string', null],
        ['requiredOrUndefined', 'string | undefined', null],
        ['returnsUndefined', '((value: string) => string | undefined)', null],
        ['tagged', 'Size', "'sm'"],
    ])('%s: %s = %s', (name, type, defaultValue) => {
        expect(props.find((prop) => prop.name === name)).toMatchObject({ defaultValue, type })
    })

    test.each([
        ['described', 'What it does.'],
        ['destructured', ''],
        ['linked', 'Like `FunctionDeclaration`.'],
        ['tagged', ''],
    ])('%s is described as "%s"', (name, description) => {
        expect(props.find((prop) => prop.name === name)).toMatchObject({ description })
    })
})

describe('ways to write a component', () => {
    test.each([
        ['Arrow', { size: "'sm'" }],
        ['FunctionDeclaration', { size: "'sm'" }],
        ['MappedProps', { end: null, start: null }],
        ['NoProps', {}],
        ['NotDestructured', { size: null }],
        // `id` is React's too, but the component declares it.
        ['ReactAttributes', { id: null, own: null }],
    ])('%s', (component, defaults) => {
        const props = getFixtureProps(component).map(({ defaultValue, name }) => [
            name,
            defaultValue,
        ])

        expect(Object.fromEntries(props)).toEqual(defaults)
    })
})

test.each([
    ['Arrow', 'none'],
    ['NoProps', 'none'],
    ['ReactAria', 'global'],
    ['ReactAttributes', 'all'],
    // Only has React's own `key` and `ref`.
    ['ReactRef', 'none'],
])("says which of its element's props %s takes: %s", (name, elementProps) => {
    expect(getFixture(name)).toMatchObject({ elementProps })
})

test.each(['ReactAria', 'ReactAttributes'])("leaves %s's element props out of its own", (name) => {
    expect(getFixtureProps(name).map((prop) => prop.name)).not.toContain('onClick')
})

test("leaves out React Aria's own class name, which a component replaces", () => {
    const className = getFixtureProps('ReactAria').find(({ name }) => name === 'className')

    expect(className).toMatchObject({ defaultValue: null })
})

test('lists required props first, each group by name, ignoring case', () => {
    expect(getFixtureProps('Unsorted').map(({ isRequired, name }) => [name, isRequired])).toEqual([
        ['apricot', true],
        ['cherry', true],
        ['Apple', false],
        ['banana', false],
        ['UNSTABLE_date', false],
    ])
})

test("lists a union's literals in order, whichever TypeScript meets first", () => {
    expect(getFixtureProps('SmallOrLarge').map(({ name, type }) => [name, type])).toEqual([
        ['size', '"large" | "small"'],
        ['level', '1 | 2 | 10'],
        ['onResize', '((size: "large" | "small" | null) => void)'],
    ])
})

test('throws when the component is not exported', () => {
    expect(() => getFixtureProps('Missing')).toThrow('Missing is not exported')
})

test('reads the same props whichever component comes first', () => {
    const getAgain = createComponentReader('./fixtures/components', PAGES)
    getAgain('Small')

    expect(getAgain('SmallOrLarge')).toEqual(getFixture('SmallOrLarge'))
})

test('reads a file again after an edit', () => {
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'props-')), 'index.ts')
    const write = (prop: string, time: number) => {
        fs.writeFileSync(file, `export const A = (props: { ${prop}: string }) => props`)
        fs.utimesSync(file, time, time)
    }

    write('before', 1)
    const getEdited = createComponentReader(file, PAGES)
    expect(getEdited('A').props).toMatchObject([{ name: 'before' }])

    write('after', 2)
    expect(getEdited('A').props).toMatchObject([{ name: 'after' }])
})

test(
    "includes React Aria's props and types in the library's components",
    { timeout: 30_000 },
    () => {
        const type: unknown = expect.stringContaining('ButtonRenderProps')
        const getComponent = createComponentReader('@ui-kit.ai/components', PAGES)

        expect(getComponent('Button').props).toContainEqual(
            expect.objectContaining({ name: 'children', type })
        )
    }
)

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, test } from 'vitest'

import { createComponentReader } from './components'

// The real pages, as tests don't run from the docs' folder.
const PAGES = path.join(import.meta.dirname, '../app/docs/components')
const getComponent = createComponentReader('@ui-kit.ai/components', PAGES)
const getFixture = createComponentReader('./fixtures/components', PAGES)
const getFixtureProps = (name: string) => getFixture(name).props

describe('descriptions', () => {
    test('reads a comment as Markdown on one line', () => {
        expect(getFixture('Described').description).toBe(
            '`Described` has a comment over two lines.'
        )
    })

    test('links each component a comment names to its page', () => {
        expect(getComponent('CodeBlock').description).toContain('[`Card`](/docs/components/card)')
    })

    test("leaves a component as code on its own page, or when it hasn't one", () => {
        const children = getComponent('Chat').props.find(({ name }) => name === 'children')

        expect(children?.description).toContain('`ChatMessage`')
        expect(children?.description).not.toContain('](')
        expect(getFixtureProps('TypesAndDefaults')).toContainEqual(
            expect.objectContaining({ description: 'Like `FunctionDeclaration`.' })
        )
    })
})

describe('types and defaults', () => {
    const props = getFixtureProps('TypesAndDefaults')

    test.each([
        ['both', 'Size', "'sm'"],
        ['described', 'string', null],
        ['destructured', 'Size', "'sm'"],
        ['fromPackage', "ComponentProps<'i'>", null],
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

test('lists required props first, each group by name, ignoring case', () => {
    expect(getFixtureProps('Unsorted').map(({ isRequired, name }) => [name, isRequired])).toEqual([
        ['apricot', true],
        ['cherry', true],
        ['Apple', false],
        ['banana', false],
        ['UNSTABLE_date', false],
    ])
})

test('throws when the component is not exported', () => {
    expect(() => getFixtureProps('Missing')).toThrow('Missing is not exported')
})

test('reads the same props whichever component comes first', () => {
    const getAgain = createComponentReader('./fixtures/components', PAGES)
    getAgain('Small')

    expect(getAgain('LargeOrSmall')).toEqual(getFixture('LargeOrSmall'))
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

test("includes React Aria's props and types in the library's components", () => {
    const type: unknown = expect.stringContaining('ButtonRenderProps')

    expect(getComponent('Button').props).toContainEqual(
        expect.objectContaining({ name: 'children', type })
    )
})

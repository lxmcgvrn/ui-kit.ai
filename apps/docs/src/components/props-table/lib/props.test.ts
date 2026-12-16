import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, test } from 'vitest'

import { createPropsReader, getProps } from './props'

const getFixtureProps = createPropsReader('./fixtures/props')

describe('types and defaults', () => {
    const props = getFixtureProps('TypesAndDefaults')

    test.each([
        ['both', 'Size', "'sm'"],
        ['described', 'string', null],
        ['destructured', 'Size', "'sm'"],
        // Named from another package, so not expanded.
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
    const getPropsAgain = createPropsReader('./fixtures/props')
    getPropsAgain('Small')

    expect(getPropsAgain('LargeOrSmall')).toEqual(getFixtureProps('LargeOrSmall'))
})

test('reads a file again after an edit', () => {
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'props-')), 'index.ts')
    const write = (prop: string, time: number) => {
        fs.writeFileSync(file, `export const A = (props: { ${prop}: string }) => props`)
        fs.utimesSync(file, time, time)
    }

    write('before', 1)
    const getEditedProps = createPropsReader(file)
    expect(getEditedProps('A')).toMatchObject([{ name: 'before' }])

    write('after', 2)
    expect(getEditedProps('A')).toMatchObject([{ name: 'after' }])
})

test("includes React Aria's props and types in the library's components", () => {
    const type: unknown = expect.stringContaining('ButtonRenderProps')

    expect(getProps('Button')).toContainEqual(expect.objectContaining({ name: 'children', type }))
})

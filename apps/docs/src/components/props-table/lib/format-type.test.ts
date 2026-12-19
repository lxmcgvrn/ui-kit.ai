import { expect, test } from 'vitest'

import { formatType } from './format-type'

test.each([
    ['a short type', 'boolean', 'boolean'],
    ['a string in single quotes', "'sm'", '"sm"'],
    ['a function in brackets', '((isOpen: boolean) => void)', '(isOpen: boolean) => void'],
    [
        'a long union, on one line',
        'ReactNode | ((values: RenderProps & { defaultChildren: ReactNode; isOpen: boolean }) => ReactNode)',
        'ReactNode | ((values: RenderProps & { defaultChildren: ReactNode; isOpen: boolean }) => ReactNode)',
    ],
    ['text that is not code', "'Submit' (localized)", "'Submit' (localized)"],
])('formats %s', async (_, type, formatted) => {
    expect(await formatType(type)).toBe(formatted)
})

test('wraps a type to a width', async () => {
    expect(await formatType("'primary' | 'secondary' | 'tertiary'", 32)).toBe(
        '| "primary"\n| "secondary"\n| "tertiary"'
    )
})

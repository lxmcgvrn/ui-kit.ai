import { expect, test } from 'vitest'

import { formatType } from './format-type'

test.each([
    ['a short type', 'boolean', 'boolean'],
    ['a string in single quotes', "'sm'", '"sm"'],
    ['a function in brackets', '((isOpen: boolean) => void)', '(isOpen: boolean) => void'],
    [
        'a long union',
        'CSSProperties | ((values: RenderProps & { defaultStyle: CSSProperties }) => CSSProperties)',
        `| CSSProperties
| ((
    values: RenderProps & { defaultStyle: CSSProperties },
  ) => CSSProperties)`,
    ],
    ['text that is not code', "'Submit' (localized)", "'Submit' (localized)"],
])('formats %s', async (_, type, formatted) => {
    expect(await formatType(type)).toBe(formatted)
})

test('keeps a long type on one line, given an infinite width', async () => {
    const type =
        'ReactNode | ((values: RenderProps & { defaultChildren: ReactNode; isOpen: boolean }) => ReactNode)'

    expect(await formatType(type, Infinity)).toBe(type)
})

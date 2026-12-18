import path from 'node:path'
import { expect, test, vi } from 'vitest'

import { toComponentLink, toPlainText, toRelativeLinks } from './links'

test('makes links to the docs relative', () => {
    expect(toRelativeLinks('The [intent](https://ui-kit.ai/docs/theme#intent-api).')).toBe(
        'The [intent](/docs/theme#intent-api).'
    )
})

test('leaves other links and plain URLs alone', () => {
    const markdown = 'See [MDN](https://developer.mozilla.org/) or https://ui-kit.ai/docs.'
    expect(toRelativeLinks(markdown)).toBe(markdown)
})

test.each([
    ['card/card.tsx', undefined, '[`Card`](/docs/components/card)'],
    ['card/card.tsx', 'card', '`Card`'],
    ['options/options.tsx', undefined, '`Card`'],
    [undefined, undefined, '`Card`'],
])('links a name declared in %s, on the page %s, as %s', (file, page, expected) => {
    // The docs run from their own folder, where the pages are.
    vi.spyOn(process, 'cwd').mockReturnValue(path.join(import.meta.dirname, '../..'))
    const declared = file == null ? undefined : `/repo/packages/components/src/components/${file}`
    expect(toComponentLink('Card', declared, page)).toBe(expected)
})

test('takes links and code spans out of plain text', () => {
    expect(toPlainText('Put it in a [`Card`](/docs/components/card).')).toBe('Put it in a Card.')
})

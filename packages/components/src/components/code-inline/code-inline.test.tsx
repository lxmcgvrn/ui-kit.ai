import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { CodeInline } from './code-inline'

test('highlights code once its language loads, and keeps the text as written', async () => {
    const example = <CodeInline language='ts'>const a = 1</CodeInline>
    const { container, rerender } = await render(example)
    expect(container.textContent).toBe('const a = 1')

    await vi.dynamicImportSettled()
    await rerender(example)

    expect(container.querySelectorAll('span').length).toBeGreaterThan(1)
    expect(container.textContent).toBe('const a = 1')
})

test.each([undefined, 'not-a-language'])(
    'code stays plain when language is %s',
    async (language) => {
        const { container } = await render(<CodeInline language={language}>const a = 1</CodeInline>)

        expect(container.querySelector('code')?.innerHTML).toBe('const a = 1')
    }
)

test('puts its `className` over its own', async () => {
    const screen = await render(<CodeInline className='px-2'>npm i</CodeInline>)

    await expect.element(screen.getByText('npm i')).toHaveClass('px-2')
    await expect.element(screen.getByText('npm i')).not.toHaveClass('px-1')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLElement>()

    await render(<CodeInline ref={ref}>npm i</CodeInline>)

    expect(ref.current?.tagName).toBe('CODE')
})

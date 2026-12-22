import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { CodeInline } from './code-inline'

test('highlights code once its language loads, and keeps the text as written', async () => {
    const example = <CodeInline language='ts'>const a = 1</CodeInline>
    const screen = await render(example)
    expect(screen.container.textContent).toBe('const a = 1')

    await vi.dynamicImportSettled()
    await screen.rerender(example)

    expect(screen.container.querySelectorAll('span').length).toBeGreaterThan(1)
    expect(screen.container.textContent).toBe('const a = 1')
})

test.each([undefined, 'not-a-language'])(
    'code stays plain when language is %s',
    async (language) => {
        const example = <CodeInline language={language}>const a = 1</CodeInline>
        const screen = await render(example)

        await vi.dynamicImportSettled()
        await screen.rerender(example)

        expect(screen.container.querySelector('code')?.innerHTML).toBe('const a = 1')
    }
)

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<CodeInline>npm i</CodeInline>)
    const code = screen.getByText('npm i')
    await expect.element(code).toHaveClass('px-1')

    await screen.rerender(<CodeInline className='px-2'>npm i</CodeInline>)

    await expect.element(code).toHaveClass('px-2')
    await expect.element(code).not.toHaveClass('px-1')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLElement>()

    await render(<CodeInline ref={ref}>npm i</CodeInline>)

    expect(ref.current?.tagName).toBe('CODE')
})

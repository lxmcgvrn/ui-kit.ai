import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { CodeBlock } from './code-block'

const SOURCE = 'const a = 1\n\n// The end\n'

test('highlights code once its language loads, and keeps the text as written', async () => {
    const screen = await render(<CodeBlock language='ts'>{SOURCE}</CodeBlock>)
    expect(screen.container.textContent).toBe(SOURCE.trimEnd())

    await expect.poll(() => screen.container.querySelectorAll('span').length).toBeGreaterThan(1)
    expect(screen.container.textContent).toBe(SOURCE.trimEnd())
})

test.each([undefined, 'not-a-language'])(
    'code stays plain when language is %s',
    async (language) => {
        const example = <CodeBlock language={language}>{SOURCE}</CodeBlock>
        const screen = await render(example)

        await vi.dynamicImportSettled()
        await screen.rerender(example)

        expect(screen.getByRole('code').element().innerHTML).toBe(SOURCE.trimEnd())
    }
)

test('line numbers are not part of the text', async () => {
    const screen = await render(<CodeBlock showLineNumbers>{SOURCE}</CodeBlock>)

    expect(screen.container.textContent).toBe(SOURCE.trimEnd())
    expect(screen.container.querySelector('pre')).toHaveAttribute('data-lines', '1\n2\n3')
})

test('allows overriding its styles with `className`, and passes on its other props', async () => {
    const screen = await render(<CodeBlock data-testid='code'>{SOURCE}</CodeBlock>)
    const code = screen.getByTestId('code')
    await expect.element(code).toHaveClass('text-sm')

    await screen.rerender(
        <CodeBlock
            className='text-lg'
            data-testid='code'
        >
            {SOURCE}
        </CodeBlock>
    )

    await expect.element(code).toHaveClass('text-lg')
    await expect.element(code).not.toHaveClass('text-sm')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLPreElement>()

    const screen = await render(
        <CodeBlock
            data-testid='code'
            ref={ref}
        >
            {SOURCE}
        </CodeBlock>
    )

    expect(ref.current).toBe(screen.getByTestId('code').element())
})

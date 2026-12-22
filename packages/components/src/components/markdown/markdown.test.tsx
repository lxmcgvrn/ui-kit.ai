import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { Markdown } from './markdown'

const FENCE = '```ts\nconst a = 1\n```'

test('highlights a code block that names its language', async () => {
    const { container } = await render(<Markdown>{FENCE}</Markdown>)

    await expect.poll(() => container.querySelectorAll('pre span').length).toBeGreaterThan(1)
    expect(container.querySelector('pre')?.textContent).toBe('const a = 1')
})

test('keeps code that a plugin has highlighted', async () => {
    const rehypeMark = () => (tree: { children: { children: { children: unknown[] }[] }[] }) => {
        const code = tree.children[0]?.children[0]
        if (code) code.children = [{ ...code, children: code.children, tagName: 'mark' }]
    }
    const { container } = await render(
        <Markdown options={{ rehypePlugins: [rehypeMark] }}>{FENCE}</Markdown>
    )

    expect(container.querySelector('pre mark')?.textContent).toBe('const a = 1\n')
})

test('renders Markdown, with tables', async () => {
    const screen = await render(
        <Markdown>
            {
                '# Release\n\n- Fixes the [build](/build)\n\n1. Publish\n\n| Name |\n| --- |\n| Apple |'
            }
        </Markdown>
    )

    await expect.element(screen.getByRole('heading', { level: 1, name: 'Release' })).toBeVisible()
    await expect
        .element(screen.getByRole('link', { name: 'build' }))
        .toHaveAttribute('href', '/build')
    await expect.element(screen.getByRole('listitem').nth(1)).toHaveTextContent('Publish')
    await expect.element(screen.getByRole('cell', { name: 'Apple' })).toBeVisible()
})

test.each([1, 2, 3, 4, 5, 6])('renders a level %i heading', async (level) => {
    const screen = await render(<Markdown>{`${'#'.repeat(level)} Release`}</Markdown>)

    await expect.element(screen.getByRole('heading', { level, name: 'Release' })).toBeVisible()
})

test('shows code within text, and images with their alternative text', async () => {
    const screen = await render(<Markdown>{'Run `npm i`\n\n![Logo](data:,)'}</Markdown>)

    expect(screen.getByText('npm i').element().tagName).toBe('CODE')
    await expect.element(screen.getByRole('img', { name: 'Logo' })).toBeInTheDocument()
})

test('copies the code of a code block', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const screen = await render(<Markdown>{FENCE}</Markdown>)

    await screen.getByRole('button', { name: 'Copy' }).click()

    expect(writeText).toHaveBeenCalledExactlyOnceWith('const a = 1\n')
})

test('adds its `className`', async () => {
    const screen = await render(<Markdown className='max-w-lg'>Release</Markdown>)

    expect(screen.container.firstElementChild?.classList).toContain('max-w-lg')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    await render(<Markdown ref={ref}>{FENCE}</Markdown>)

    expect(ref.current?.tagName).toBe('DIV')
})

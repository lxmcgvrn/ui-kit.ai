import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { CopyButton } from './copy-button'

test('copies its value, and says so', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const screen = await render(<CopyButton value='npm i' />)

    await userEvent.click(screen.getByRole('button', { name: 'Copy' }))

    expect(writeText).toHaveBeenCalledWith('npm i')
    await expect.element(screen.getByRole('status')).toHaveTextContent('Copied')
})

test('is named by its children, when it has them', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const screen = await render(<CopyButton value='npm i'>Copy command</CopyButton>)

    await userEvent.click(screen.getByRole('button', { name: 'Copy command' }))

    expect(writeText).toHaveBeenCalledWith('npm i')
    await expect.element(screen.getByRole('status')).toHaveTextContent('Copied')
})

test('gives its children whether it has copied', async () => {
    vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const screen = await render(
        <CopyButton value='npm i'>
            {({ hasCopied }) => (hasCopied ? 'Copied command' : 'Copy command')}
        </CopyButton>
    )

    await userEvent.click(screen.getByRole('button', { name: 'Copy command' }))

    await expect.element(screen.getByRole('button', { name: 'Copied command' })).toBeVisible()
})

test('gives its children its own icon', async () => {
    const screen = await render(
        <CopyButton value='npm i'>
            {({ defaultChildren }) => (
                <>
                    {defaultChildren}
                    Copy command
                </>
            )}
        </CopyButton>
    )
    const button = screen.getByRole('button', { name: 'Copy command' })

    expect(button.element().querySelector('svg')).not.toBeNull()
})

test('does not say it copied when the browser refuses', async () => {
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'))
    const screen = await render(<CopyButton value='npm i' />)

    await userEvent.click(screen.getByRole('button', { name: 'Copy' }))

    await expect.element(screen.getByRole('status')).toHaveTextContent('')
})

test('shows only "Copied" after a copy, then closes it', async () => {
    vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const screen = await render(<CopyButton value='npm i' />)
    const button = screen.getByRole('button', { name: 'Copy' })
    const tooltip = screen.getByRole('tooltip')

    await userEvent.tab()
    await expect.element(tooltip).toHaveTextContent('Copy')

    await userEvent.click(button)
    await expect.element(tooltip).toHaveTextContent('Copied')

    await userEvent.unhover(button)
    await userEvent.hover(button)
    await expect.element(tooltip).toHaveTextContent('Copied')

    await expect.element(tooltip, { timeout: 3000 }).not.toBeInTheDocument()
})

test('gives its ref to the button', async () => {
    const ref = createRef<HTMLButtonElement>()

    await render(
        <CopyButton
            ref={ref}
            value='npm i'
        />
    )

    expect(ref.current?.tagName).toBe('BUTTON')
})

import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { TopNav } from './top-nav'

test('is a navigation landmark, and passes on its other props', async () => {
    const screen = await render(
        <TopNav aria-label='Main'>
            <a href='/docs'>Docs</a>
        </TopNav>
    )
    const nav = screen.getByRole('navigation', { name: 'Main' })

    await expect.element(nav.getByRole('link', { name: 'Docs' })).toBeVisible()
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<TopNav />)
    const nav = screen.getByRole('navigation')
    await expect.element(nav).toHaveClass('px-6')

    await screen.rerender(<TopNav className='px-2' />)

    await expect.element(nav).toHaveClass('px-2')
    await expect.element(nav).not.toHaveClass('px-6')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLElement>()

    const screen = await render(<TopNav ref={ref} />)

    expect(ref.current).toBe(screen.getByRole('navigation').element())
})

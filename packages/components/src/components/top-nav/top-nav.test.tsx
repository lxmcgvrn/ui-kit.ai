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

test('puts its `className` over its own', async () => {
    const screen = await render(<TopNav className='static h-16' />)

    await expect.element(screen.getByRole('navigation')).toHaveClass('static', 'h-16')
    await expect.element(screen.getByRole('navigation')).not.toHaveClass('sticky')
    await expect.element(screen.getByRole('navigation')).not.toHaveClass('h-12')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLElement>()

    await render(<TopNav ref={ref} />)

    expect(ref.current?.tagName).toBe('NAV')
})

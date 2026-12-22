import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { ColorSwatch } from './color-swatch'

test('names its color for screen readers', async () => {
    const screen = await render(<ColorSwatch color='#f00' />)
    await expect.element(screen.getByRole('img')).toHaveAccessibleName(/red/)

    await screen.rerender(
        <ColorSwatch
            color='#f00'
            colorName='Fire truck'
        />
    )
    await expect.element(screen.getByRole('img')).toHaveAccessibleName('Fire truck')
})

test('gives its render props to `className`', async () => {
    const screen = await render(
        <ColorSwatch
            className={({ color }) => color.toString('hex')}
            color='#f00'
        />
    )

    await expect.element(screen.getByRole('img')).toHaveClass('#FF0000')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<ColorSwatch color='#f00' />)
    const swatch = screen.getByRole('img')
    await expect.element(swatch).toHaveClass('size-8')

    await screen.rerender(
        <ColorSwatch
            className='size-4'
            color='#f00'
        />
    )

    await expect.element(swatch).toHaveClass('size-4')
    await expect.element(swatch).not.toHaveClass('size-8')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <ColorSwatch
            color='#f00'
            ref={ref}
        />
    )

    expect(ref.current).toBe(screen.getByRole('img').element())
})

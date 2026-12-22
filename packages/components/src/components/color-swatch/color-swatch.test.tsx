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

test('puts its `className` over its own', async () => {
    const screen = await render(
        <ColorSwatch
            className='size-4'
            color='#f00'
        />
    )

    await expect.element(screen.getByRole('img')).toHaveClass('size-4')
    await expect.element(screen.getByRole('img')).not.toHaveClass('size-8')
})

test('gives its color to a `className` that is a function', async () => {
    const screen = await render(
        <ColorSwatch
            className={({ color }) => color.toString('hex')}
            color='#f00'
        />
    )

    await expect.element(screen.getByRole('img')).toHaveClass('#FF0000')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    await render(
        <ColorSwatch
            color='#f00'
            ref={ref}
        />
    )

    expect(ref.current?.tagName).toBe('DIV')
})

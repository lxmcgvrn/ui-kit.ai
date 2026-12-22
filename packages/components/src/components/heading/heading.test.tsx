import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Heading } from './heading'

test.each([1, 2, 3, 4, 5, 6] as const)('is an `h%i` at that `level`', async (level) => {
    const screen = await render(<Heading level={level}>Releases</Heading>)

    await expect.element(screen.getByRole('heading', { level, name: 'Releases' })).toBeVisible()
})

test('is an `h3` without a `level`', async () => {
    const screen = await render(<Heading>Releases</Heading>)

    await expect.element(screen.getByRole('heading', { level: 3 })).toBeVisible()
})

test('allows overriding its styles with `className`, and passes on its other props', async () => {
    const screen = await render(<Heading id='releases'>Releases</Heading>)
    const heading = screen.getByRole('heading')
    await expect.element(heading).toHaveClass('mb-4')

    await screen.rerender(
        <Heading
            className='mb-0'
            id='releases'
        >
            Releases
        </Heading>
    )

    await expect.element(heading).toHaveClass('mb-0')
    await expect.element(heading).not.toHaveClass('mb-4')
    await expect.element(heading).toHaveAttribute('id', 'releases')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLHeadingElement>()

    const screen = await render(
        <Heading
            level={2}
            ref={ref}
        >
            Releases
        </Heading>
    )

    expect(ref.current).toBe(screen.getByRole('heading').element())
})

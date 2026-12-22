import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Kbd } from './kbd'

test('allows overriding its styles with `className`, and passes on its other props', async () => {
    const screen = await render(<Kbd title='Search'>⌘ K</Kbd>)
    const kbd = screen.getByTitle('Search')
    await expect.element(kbd).toHaveClass('px-1')

    await screen.rerender(
        <Kbd
            className='px-2'
            title='Search'
        >
            ⌘ K
        </Kbd>
    )

    await expect.element(kbd).toHaveClass('px-2')
    await expect.element(kbd).not.toHaveClass('px-1')
    await expect.element(kbd).toHaveTextContent('⌘ K')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <Kbd
            ref={ref}
            title='Search'
        >
            K
        </Kbd>
    )

    expect(ref.current).toBe(screen.getByTitle('Search').element())
})

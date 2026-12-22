import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Kbd } from './kbd'

test('puts its `className` over its own, and passes on its other props', async () => {
    const screen = await render(
        <Kbd
            className='px-2'
            title='Search'
        >
            ⌘ K
        </Kbd>
    )
    const kbd = screen.getByTitle('Search')

    await expect.element(kbd).toHaveTextContent('⌘ K')
    await expect.element(kbd).toHaveClass('px-2')
    await expect.element(kbd).not.toHaveClass('px-1')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    await render(<Kbd ref={ref}>K</Kbd>)

    expect(ref.current?.tagName).toBe('DIV')
})

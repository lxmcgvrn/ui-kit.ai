import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Skeleton } from './skeleton'

test('allows overriding its styles with `className`, and passes on its other props', async () => {
    const screen = await render(<Skeleton data-testid='skeleton' />)
    const skeleton = screen.getByTestId('skeleton')
    await expect.element(skeleton).toHaveClass('h-4')

    await screen.rerender(
        <Skeleton
            className='h-8'
            data-testid='skeleton'
        />
    )

    await expect.element(skeleton).toHaveClass('h-8')
    await expect.element(skeleton).not.toHaveClass('h-4')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <Skeleton
            data-testid='skeleton'
            ref={ref}
        />
    )

    expect(ref.current).toBe(screen.getByTestId('skeleton').element())
})

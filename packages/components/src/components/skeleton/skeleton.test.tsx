import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Skeleton } from './skeleton'

test('puts its `className` over its own, and passes on its other props', async () => {
    const screen = await render(
        <Skeleton
            className='h-8'
            data-testid='skeleton'
        />
    )

    await expect.element(screen.getByTestId('skeleton')).toHaveClass('h-8')
    await expect.element(screen.getByTestId('skeleton')).not.toHaveClass('h-4')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    await render(<Skeleton ref={ref} />)

    expect(ref.current?.tagName).toBe('DIV')
})

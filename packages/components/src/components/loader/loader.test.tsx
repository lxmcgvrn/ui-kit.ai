import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Loader } from './loader'

test('takes a name for screen readers', async () => {
    const screen = await render(
        <Loader
            aria-label='Loading'
            role='img'
        />
    )

    await expect.element(screen.getByRole('img', { name: 'Loading' })).toBeInTheDocument()
})

test('puts its `className` over its own', async () => {
    const screen = await render(
        <Loader
            className='animate-none'
            data-testid='loader'
        />
    )

    await expect.element(screen.getByTestId('loader')).toHaveClass('animate-none')
    await expect.element(screen.getByTestId('loader')).not.toHaveClass('animate-spin')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<SVGSVGElement>()

    await render(<Loader ref={ref} />)

    expect(ref.current?.tagName).toBe('svg')
})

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

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<Loader data-testid='loader' />)
    const loader = screen.getByTestId('loader')
    await expect.element(loader).toHaveClass('animate-spin')

    await screen.rerender(
        <Loader
            className='animate-none'
            data-testid='loader'
        />
    )

    await expect.element(loader).toHaveClass('animate-none')
    await expect.element(loader).not.toHaveClass('animate-spin')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<SVGSVGElement>()

    await render(<Loader ref={ref} />)

    expect(ref.current?.tagName).toBe('svg')
})

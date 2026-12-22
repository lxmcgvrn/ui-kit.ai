import type { Color as RACColor } from 'react-aria-components'

import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Label } from '../label/label'
import { ColorSlider } from './color-slider'

test('starts with the `defaultValue` of its `channel`, and moves with the arrow keys', async () => {
    const onChange = vi.fn<(color: RACColor) => void>()
    const screen = await render(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            defaultValue='hsl(100, 100%, 50%)'
            onChange={onChange}
        />
    )
    const slider = screen.getByRole('slider', { name: 'Hue' })
    await expect.element(slider).toHaveValue('100')

    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')

    await expect.element(slider).toHaveValue('101')
    expect(onChange.mock.lastCall?.[0].getChannelValue('hue')).toBe(101)
})

test('shows a new `value`', async () => {
    const screen = await render(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            value='hsl(100, 100%, 50%)'
        />
    )

    await screen.rerender(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            value='hsl(200, 100%, 50%)'
        />
    )

    await expect.element(screen.getByRole('slider')).toHaveValue('200')
})

test("can't be moved when disabled", async () => {
    const screen = await render(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            defaultValue='hsl(100, 100%, 50%)'
            isDisabled
        />
    )

    await expect.element(screen.getByRole('slider')).toBeDisabled()
})

test('gives its render props to `className` and `children`', async () => {
    const screen = await render(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
            data-testid='slider'
            defaultValue='hsl(100, 100%, 50%)'
            isDisabled
        >
            {({ isDisabled }) => (isDisabled ? 'Disabled' : 'Enabled')}
        </ColorSlider>
    )

    await expect.element(screen.getByTestId('slider')).toHaveTextContent('Disabled')
    await expect.element(screen.getByTestId('slider')).toHaveClass('on')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            data-testid='slider'
            defaultValue='hsl(100, 100%, 50%)'
        />
    )
    const slider = screen.getByTestId('slider')
    await expect.element(slider).toHaveClass('w-full')

    await screen.rerender(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            className='w-32'
            data-testid='slider'
            defaultValue='hsl(100, 100%, 50%)'
        />
    )

    await expect.element(slider).toHaveClass('w-32')
    await expect.element(slider).not.toHaveClass('w-full')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <ColorSlider
            aria-label='Hue'
            channel='hue'
            data-testid='slider'
            defaultValue='hsl(0, 100%, 50%)'
            ref={ref}
        />
    )

    expect(ref.current).toBe(screen.getByTestId('slider').element())
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(
        <ColorSlider
            channel='hue'
            defaultValue='hsl(0, 100%, 50%)'
        >
            <Label>Name</Label>
        </ColorSlider>
    )

    await screen.getByText('Name').click()

    await expect.element(screen.getByRole('slider', { name: 'Name' })).toHaveFocus()
})

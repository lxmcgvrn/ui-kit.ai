import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Input } from '../input/input'
import { TextField } from '../text-field/text-field'
import { Label } from './label'

test('names its field', async () => {
    const screen = await render(
        <TextField>
            <Label>Name</Label>
            <Input />
        </TextField>
    )

    await expect.element(screen.getByRole('textbox', { name: 'Name' })).toBeVisible()
})

test('renders its `elementType`', async () => {
    const screen = await render(<Label elementType='span'>Name</Label>)

    expect(screen.getByText('Name').element().tagName).toBe('SPAN')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<Label>Name</Label>)
    const label = screen.getByText('Name')
    await expect.element(label).toHaveClass('text-sm')

    await screen.rerender(<Label className='text-xs'>Name</Label>)

    await expect.element(label).toHaveClass('text-xs')
    await expect.element(label).not.toHaveClass('text-sm')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLLabelElement>()

    const screen = await render(<Label ref={ref}>Name</Label>)

    expect(ref.current).toBe(screen.getByText('Name').element())
})

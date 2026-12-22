import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Input } from '../input/input'
import { Label } from '../label/label'
import { TextField } from '../text-field/text-field'
import { Description } from './description'

test('describes its field, without joining its name', async () => {
    const screen = await render(
        <TextField>
            <Label>Name</Label>
            <Input />
            <Description>As on npm</Description>
        </TextField>
    )
    const input = screen.getByRole('textbox', { name: 'Name' })

    await expect.element(input).toHaveAccessibleDescription('As on npm')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<Description>As on npm</Description>)
    const description = screen.getByText('As on npm')
    await expect.element(description).toHaveClass('text-sm')

    await screen.rerender(<Description className='text-xs'>As on npm</Description>)

    await expect.element(description).toHaveClass('text-xs')
    await expect.element(description).not.toHaveClass('text-sm')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLSpanElement>()

    const screen = await render(<Description ref={ref}>Once a month</Description>)

    expect(ref.current).toBe(screen.getByText('Once a month').element())
})

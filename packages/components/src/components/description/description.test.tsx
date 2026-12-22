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
    const input = screen.getByRole('textbox', { exact: true, name: 'Name' })

    await expect.element(input).toHaveAccessibleDescription('As on npm')
})

test('puts its `className` over its own', async () => {
    const screen = await render(<Description className='text-xs'>As on npm</Description>)

    await expect.element(screen.getByText('As on npm')).toHaveClass('text-xs')
    await expect.element(screen.getByText('As on npm')).not.toHaveClass('text-sm')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLSpanElement>()

    await render(<Description ref={ref}>Once a month</Description>)

    expect(ref.current?.tagName).toBe('SPAN')
})

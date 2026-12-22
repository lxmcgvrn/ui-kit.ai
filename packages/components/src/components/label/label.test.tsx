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

test('puts its `className` over its own', async () => {
    const screen = await render(<Label className='text-xs'>Name</Label>)

    await expect.element(screen.getByText('Name')).toHaveClass('text-xs')
    await expect.element(screen.getByText('Name')).not.toHaveClass('text-sm')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLLabelElement>()

    await render(<Label ref={ref}>Name</Label>)

    expect(ref.current?.tagName).toBe('LABEL')
})

import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Label } from '../label/label'
import { TextField } from '../text-field/text-field'
import { Input } from './input'

test('takes its name and value from its field, and reports what is typed', async () => {
    const onChange = vi.fn()
    const screen = await render(
        <TextField
            defaultValue='Os'
            onChange={onChange}
        >
            <Label>City</Label>
            <Input />
        </TextField>
    )
    const input = screen.getByRole('textbox', { name: 'City' })
    await expect.element(input).toHaveValue('Os')

    await userEvent.type(input, 'lo')

    await expect.element(input).toHaveValue('Oslo')
    expect(onChange).toHaveBeenLastCalledWith('Oslo')
})

test('shows its icon, which is not part of its name', async () => {
    const screen = await render(
        <Input
            aria-label='Search'
            icon={<svg />}
        />
    )

    await expect.element(screen.getByRole('img', { includeHidden: true })).toBeInTheDocument()
    await expect.element(screen.getByRole('textbox')).toHaveAccessibleName('Search')
})

test("can't be typed in when its field is disabled", async () => {
    const screen = await render(
        <TextField
            aria-label='City'
            isDisabled
        >
            <Input />
        </TextField>
    )

    await expect.element(screen.getByRole('textbox')).toBeDisabled()
})

test('gives its render props to `className`', async () => {
    const screen = await render(
        <Input
            aria-label='City'
            className={({ isFocused }) => (isFocused ? 'on' : 'off')}
        />
    )
    await expect.element(screen.getByRole('textbox')).toHaveClass('off')

    await userEvent.tab()

    await expect.element(screen.getByRole('textbox')).toHaveClass('on')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(<Input aria-label='City' />)
    const input = screen.getByRole('textbox')
    await expect.element(input).toHaveClass('px-3')

    await screen.rerender(
        <Input
            aria-label='City'
            className='px-2'
        />
    )

    await expect.element(input).toHaveClass('px-2')
    await expect.element(input).not.toHaveClass('px-3')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLInputElement>()

    const screen = await render(
        <Input
            aria-label='Name'
            ref={ref}
        />
    )

    expect(ref.current).toBe(screen.getByRole('textbox').element())
})

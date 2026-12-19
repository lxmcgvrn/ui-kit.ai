import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { Label } from '../label/label'
import { Select, SelectButton } from './select'

test('shows its placeholder until the user picks an option', async () => {
    const screen = await render(
        <Select
            items={[{ id: 'apple', textValue: 'Apple' }]}
            placeholder='Pick a fruit'
        >
            <Label>Fruit</Label>
            <SelectButton />
        </Select>
    )
    const button = screen.getByRole('button')
    await expect.element(button).toHaveTextContent('Pick a fruit')

    await button.click()
    await screen.getByRole('option', { name: 'Apple' }).click()
    await expect.element(button).toHaveTextContent('Apple')
})

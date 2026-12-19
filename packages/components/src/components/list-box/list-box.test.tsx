import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { ListBox } from './list-box'

test('takes a `className`', async () => {
    const screen = await render(
        <ListBox
            aria-label='Fruit'
            className='m-2'
            items={[{ id: 'apple', textValue: 'Apple' }]}
        />
    )

    await expect.element(screen.getByRole('listbox')).toHaveClass('m-2')
})

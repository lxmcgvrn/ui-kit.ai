import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { SearchField } from './search-field'

test('takes a width from its `className` over its own', async () => {
    const screen = await render(
        <SearchField
            aria-label='Search'
            className='w-[300px]'
        />
    )

    const field = screen.container.firstElementChild
    expect(field?.classList).toContain('w-[300px]')
    expect(field?.classList).not.toContain('w-full')
})

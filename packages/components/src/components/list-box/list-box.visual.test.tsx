import { test } from 'vitest'
import { page, userEvent } from 'vitest/browser'

import { COLOR_SCHEMES, renderCard } from '../../test/screenshot'
import ListBoxDefault from './examples/default'
import { ListBox } from './list-box'

// Only options a user can select show hover.
const selectable = (
    <div className='w-3xs'>
        <ListBox
            aria-label='Fruit'
            items={[
                { id: 'apple', textValue: 'Apple' },
                { id: 'banana', textValue: 'Banana' },
                { id: 'carrot', textValue: 'Carrot' },
            ]}
            selectionMode='single'
        />
    </div>
)

test.each(COLOR_SCHEMES)('keyboard focus on an option, in %s', async (scheme) => {
    const card = await renderCard(<ListBoxDefault />, scheme)
    await userEvent.tab()
    await card.toMatchScreenshot(`list-box/default/focus-option-${scheme}`)
})

test.each(COLOR_SCHEMES)('hover on an option, in %s', async (scheme) => {
    const card = await renderCard(selectable, scheme)
    await userEvent.hover(page.getByRole('option', { name: 'Banana' }))
    await card.toMatchScreenshot(`list-box/selectable/hover-option-${scheme}`)
})

test.each(COLOR_SCHEMES)(
    'keyboard focus on an option, with the pointer on another, in %s',
    async (scheme) => {
        const card = await renderCard(selectable, scheme)
        await userEvent.hover(page.getByRole('option', { name: 'Carrot' }))
        await userEvent.tab()
        await userEvent.keyboard('{ArrowDown}')
        await card.toMatchScreenshot(`list-box/selectable/focus-option-pointer-elsewhere-${scheme}`)
    }
)

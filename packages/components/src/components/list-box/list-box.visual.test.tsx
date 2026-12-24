import { IconApple } from '@tabler/icons-react'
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

// Only one option has an icon, and the last one's text is too long to fit.
const uneven = (
    <div className='w-3xs'>
        <ListBox
            aria-label='Fruit'
            items={[
                { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                { id: 'banana', textValue: 'Banana' },
                { id: 'cherry', textValue: 'Cherries, sweet and sour, by the kilo' },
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
    await page.getByRole('option', { name: 'Banana' }).hover()
    await card.toMatchScreenshot(`list-box/selectable/hover-option-${scheme}`)
})

test.each(COLOR_SCHEMES)(
    'keyboard focus on an option, with the pointer on another, in %s',
    async (scheme) => {
        const card = await renderCard(selectable, scheme)
        await page.getByRole('option', { name: 'Carrot' }).hover()
        await userEvent.tab()
        await userEvent.keyboard('{ArrowDown}')
        await card.toMatchScreenshot(`list-box/selectable/focus-option-pointer-elsewhere-${scheme}`)
    }
)

test.each(COLOR_SCHEMES)(
    'options lined up around an icon and a checkmark, in %s',
    async (scheme) => {
        const card = await renderCard(uneven, scheme)
        await page.getByRole('option', { name: 'Banana' }).click()
        await card.toMatchScreenshot(`list-box/uneven/selected-option-${scheme}`)
    }
)

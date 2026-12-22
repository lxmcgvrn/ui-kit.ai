import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { ListBox } from '../list-box/list-box'
import { Menu } from '../menu/menu'

const items = [
    {
        children: 'Apple, from the orchard',
        description: 'Picked this morning',
        id: 'apple',
        textValue: 'Apple',
    },
    { id: 'pear', textValue: 'Pear' },
]

const lists = [
    {
        list: (
            <ListBox
                aria-label='Fruit'
                items={items}
            />
        ),
        name: 'ListBox',
        role: 'option',
    },
    {
        list: (
            <Menu
                aria-label='Fruit'
                items={items}
            />
        ),
        name: 'Menu',
        role: 'menuitem',
    },
] as const

test.each(lists)("names each of a $name's items by its `textValue`", async ({ list, role }) => {
    const screen = await render(list)

    await expect.element(screen.getByRole(role, { name: 'Apple' })).toBeVisible()
    await expect.element(screen.getByRole(role, { name: 'Pear' })).toBeVisible()
})

test.each(lists)(
    "describes each of a $name's items by its `description`",
    async ({ list, role }) => {
        const screen = await render(list)

        await expect
            .element(screen.getByRole(role, { name: 'Apple' }))
            .toHaveAccessibleDescription('Picked this morning')
    }
)

test('names a section by its `textValue`', async () => {
    const screen = await render(
        <ListBox
            aria-label='Food'
            items={[{ id: 'fruit', items, textValue: 'Fruit' }]}
        />
    )
    const section = screen.getByRole('group', { name: 'Fruit' })

    await expect.element(section.getByRole('option', { name: 'Apple' })).toBeVisible()
})

test.each([true, false])(
    'shows a checkmark on a selected option, if `showCheckmarkOnSelected` is %s',
    async (showCheckmarkOnSelected) => {
        const screen = await render(
            <ListBox
                aria-label='Fruit'
                defaultSelectedKeys={['pear']}
                items={items}
                selectionMode='single'
                showCheckmarkOnSelected={showCheckmarkOnSelected}
            />
        )
        const checkmark = (name: string) =>
            screen.getByRole('option', { name }).element().querySelector('svg')

        expect(checkmark('Pear') != null).toBe(showCheckmarkOnSelected)
        expect(checkmark('Apple')).toBeNull()
    }
)

test('shows a checkmark on a selected option in a section', async () => {
    const screen = await render(
        <ListBox
            aria-label='Food'
            defaultSelectedKeys={['pear']}
            items={[{ id: 'fruit', items, textValue: 'Fruit' }]}
            selectionMode='single'
        />
    )

    expect(
        screen.getByRole('option', { name: 'Pear' }).element().querySelector('svg')
    ).not.toBeNull()
})

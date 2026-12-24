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

test('shows a checkmark on a selected option, and leaves space for one on the others', async () => {
    const screen = await render(
        <ListBox
            aria-label='Fruit'
            defaultSelectedKeys={['pear']}
            items={items}
            selectionMode='single'
        />
    )
    const checkmark = (name: string) =>
        screen.getByRole('option', { name }).getByRole('img', { includeHidden: true })

    await expect.element(checkmark('Pear')).toBeVisible()
    await expect.element(checkmark('Apple')).toBeInTheDocument()
    await expect.element(checkmark('Apple')).not.toBeVisible()
})

test('shows no checkmark if `showCheckmarkOnSelected` is false', async () => {
    const screen = await render(
        <ListBox
            aria-label='Fruit'
            defaultSelectedKeys={['pear']}
            items={items}
            selectionMode='single'
            showCheckmarkOnSelected={false}
        />
    )

    await expect.element(screen.getByRole('option', { name: 'Pear', selected: true })).toBeVisible()
    await expect.element(screen.getByRole('img', { includeHidden: true })).not.toBeInTheDocument()
})

test('shows a checkmark on a selected option in a section', async () => {
    const screen = await render(
        <ListBox
            aria-label='Food'
            defaultSelectedKeys={['pear']}
            items={[{ id: 'fruit', items, textValue: 'Fruit' }]}
            selectionMode='single'
        />
    )

    await expect
        .element(
            screen.getByRole('option', { name: 'Pear' }).getByRole('img', { includeHidden: true })
        )
        .toBeVisible()
})

test("gives an option's render props to `className`", async () => {
    const screen = await render(
        <ListBox
            aria-label='Fruit'
            disabledKeys={['pear']}
            items={[
                {
                    className: ({ isDisabled }: { isDisabled: boolean }) =>
                        isDisabled ? 'on' : 'off',
                    id: 'pear',
                    textValue: 'Pear',
                },
            ]}
        />
    )

    await expect.element(screen.getByRole('option')).toHaveClass('on')
})

test("allows overriding an option's styles with `className`, and adds its `intent`", async () => {
    const pear = { id: 'pear', intent: 'error', textValue: 'Pear' } as const
    const screen = await render(
        <ListBox
            aria-label='Fruit'
            items={[pear]}
        />
    )
    const option = screen.getByRole('option')
    await expect.element(option).toHaveClass('px-1.5')

    await screen.rerender(
        <ListBox
            aria-label='Fruit'
            items={[{ ...pear, className: 'px-4' }]}
        />
    )

    await expect.element(option).toHaveClass('px-4')
    await expect.element(option).not.toHaveClass('px-1.5')
    await expect.element(option).toHaveClass('error')
})

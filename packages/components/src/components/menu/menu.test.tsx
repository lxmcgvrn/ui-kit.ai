import type { Selection as RACSelection } from 'react-aria-components'

import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { Popover } from '../popover/popover'
import { Menu, MenuDecorativeSection, MenuTrigger } from './menu'

const items = [
    { id: 'publish', textValue: 'Publish' },
    { id: 'archive', textValue: 'Archive' },
    { id: 'delete', textValue: 'Delete' },
]

test('opens from its trigger, and closes once an item is picked', async () => {
    const onAction = vi.fn()
    const screen = await render(
        <MenuTrigger>
            <Button>Actions</Button>
            <Popover>
                <Menu
                    items={items}
                    onAction={onAction}
                />
            </Popover>
        </MenuTrigger>
    )
    await expect.element(screen.getByRole('menu')).not.toBeInTheDocument()

    await screen.getByRole('button', { name: 'Actions' }).click()
    await expect.element(screen.getByRole('menu', { name: 'Actions' })).toBeVisible()
    await screen.getByRole('menuitem', { name: 'Archive' }).click()

    expect(onAction.mock.calls.map(([id]) => id as string)).toEqual(['archive'])
    await expect.element(screen.getByRole('menu')).not.toBeInTheDocument()
    await expect.element(screen.getByRole('button', { name: 'Actions' })).toHaveFocus()
})

test('moves with the arrow keys, skipping disabled items', async () => {
    const onAction = vi.fn()
    const screen = await render(
        <Menu
            aria-label='Actions'
            disabledKeys={['archive']}
            items={items}
            onAction={onAction}
        />
    )
    await expect
        .element(screen.getByRole('menuitem', { name: 'Archive' }))
        .toHaveAttribute('aria-disabled', 'true')

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}{Enter}')

    expect(onAction.mock.calls.map(([id]) => id as string)).toEqual(['delete'])
})

test('selects its items', async () => {
    const onSelectionChange = vi.fn<(keys: RACSelection) => void>()
    const screen = await render(
        <Menu
            aria-label='Show'
            items={items}
            onSelectionChange={onSelectionChange}
            selectionMode='multiple'
        />
    )

    await screen.getByRole('menuitemcheckbox', { name: 'Publish' }).click()
    await screen.getByRole('menuitemcheckbox', { name: 'Delete' }).click()

    await expect.element(screen.getByRole('menuitemcheckbox', { name: 'Publish' })).toBeChecked()
    expect(new Set(onSelectionChange.mock.lastCall?.[0])).toEqual(new Set(['delete', 'publish']))
})

test('keeps the content of a decorative section out of the menu', async () => {
    const screen = await render(
        <MenuTrigger defaultOpen>
            <Button>Actions</Button>
            <Popover>
                <MenuDecorativeSection>ui-kit.ai</MenuDecorativeSection>
                <Menu items={items} />
            </Popover>
        </MenuTrigger>
    )

    await expect.element(screen.getByText('ui-kit.ai')).toBeVisible()
    await expect.element(screen.getByRole('menu').getByText('ui-kit.ai')).not.toBeInTheDocument()
})

test('gives refs to each of its parts', async () => {
    const section = createRef<HTMLDivElement>()
    const menu = createRef<HTMLDivElement>()

    const screen = await render(
        <MenuTrigger defaultOpen>
            <Button>Actions</Button>
            <Popover>
                <MenuDecorativeSection ref={section}>ui-kit.ai</MenuDecorativeSection>
                <Menu
                    items={[{ id: 'publish', textValue: 'Publish' }]}
                    ref={menu}
                />
            </Popover>
        </MenuTrigger>
    )

    expect(section.current).toBe(screen.getByText('ui-kit.ai').element())
    expect(menu.current).toBe(screen.getByRole('menu').element())
})

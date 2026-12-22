import type { Selection as RACSelection } from 'react-aria-components'

import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { ListBox } from './list-box'

const items = [
    { id: 'mit', textValue: 'MIT' },
    { id: 'apache', textValue: 'Apache' },
    { id: 'gpl', textValue: 'GPL' },
]

test('selects one option, in place of the last', async () => {
    const onSelectionChange = vi.fn<(keys: RACSelection) => void>()
    const screen = await render(
        <ListBox
            aria-label='License'
            defaultSelectedKeys={['mit']}
            items={items}
            onSelectionChange={onSelectionChange}
            selectionMode='single'
        />
    )
    const list = screen.getByRole('listbox', { name: 'License' })
    await expect
        .element(list.getByRole('option', { name: 'MIT' }))
        .toHaveAttribute('aria-selected', 'true')

    await list.getByRole('option', { name: 'GPL' }).click()

    await expect
        .element(list.getByRole('option', { name: 'MIT' }))
        .toHaveAttribute('aria-selected', 'false')
    await expect
        .element(list.getByRole('option', { name: 'GPL' }))
        .toHaveAttribute('aria-selected', 'true')
    expect(new Set(onSelectionChange.mock.lastCall?.[0])).toEqual(new Set(['gpl']))
})

test('moves with the arrow keys, skipping disabled options', async () => {
    const screen = await render(
        <ListBox
            aria-label='License'
            disabledKeys={['apache']}
            items={items}
            selectionMode='single'
        />
    )
    await expect
        .element(screen.getByRole('option', { name: 'Apache' }))
        .toHaveAttribute('aria-disabled', 'true')

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')

    await expect.element(screen.getByRole('option', { name: 'GPL' })).toHaveFocus()
})

test('shows its empty state without options', async () => {
    const screen = await render(
        <ListBox
            aria-label='License'
            items={[]}
            renderEmptyState={() => 'No licenses'}
        />
    )

    await expect.element(screen.getByRole('listbox')).toHaveTextContent('No licenses')
})

test('gives its render props to `className`', async () => {
    const screen = await render(
        <ListBox
            aria-label='License'
            className={({ isEmpty }) => (isEmpty ? 'on' : 'off')}
            items={[]}
        />
    )

    await expect.element(screen.getByRole('listbox')).toHaveClass('on')
})

test('allows overriding its styles with `className`', async () => {
    const screen = await render(
        <ListBox
            aria-label='License'
            items={items}
        />
    )
    const listBox = screen.getByRole('listbox')
    await expect.element(listBox).toHaveClass('outline-0')

    await screen.rerender(
        <ListBox
            aria-label='License'
            className='outline-1'
            items={items}
        />
    )

    await expect.element(listBox).toHaveClass('outline-1')
    await expect.element(listBox).not.toHaveClass('outline-0')
})

test('gives its ref to its root element', async () => {
    const ref = createRef<HTMLDivElement>()

    const screen = await render(
        <ListBox
            aria-label='License'
            items={items}
            ref={ref}
        />
    )

    expect(ref.current).toBe(screen.getByRole('listbox').element())
})

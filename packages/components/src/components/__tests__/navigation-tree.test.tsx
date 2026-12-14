import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expect, it } from 'vitest'

import type { NavigationTreeItemSchema } from '../../types/options'

import { NavigationTree } from '../navigation-tree'

const ITEMS: NavigationTreeItemSchema[] = [
    { href: '/schedule', id: 'schedule', textValue: 'Schedule' },
    {
        id: 'kiln',
        items: [
            {
                id: 'glazes',
                items: [{ href: '/glazes/celadon', id: 'celadon', textValue: 'Celadon' }],
                textValue: 'Glazes',
            },
            {
                href: '/firings',
                id: 'firings',
                items: [{ href: '/firings/bisque', id: 'bisque', textValue: 'Bisque' }],
                slotRight: 3,
                textValue: 'Firings',
            },
        ],
        textValue: 'Kiln room',
        variant: 'category',
    },
]

function getRow(name: string) {
    return screen.getByRole('row', { name })
}

function renderStudio() {
    return render(
        <NavigationTree
            aria-label='Studio'
            defaultExpandedKeys={['kiln', 'glazes', 'firings']}
            items={ITEMS}
            selectedRoute='/glazes/celadon'
        />
    )
}

it('renders nested items', () => {
    renderStudio()

    expect(getRow('Kiln room')).toHaveAttribute('aria-level', '1')
    expect(getRow('Glazes')).toHaveAttribute('aria-level', '2')
    expect(getRow('Celadon')).toHaveAttribute('aria-level', '3')
})

it('gives each link its href', () => {
    renderStudio()

    expect(screen.getByRole('link', { name: 'Schedule' })).toHaveAttribute('href', '/schedule')
    expect(screen.getByRole('link', { name: 'Celadon' })).toHaveAttribute('href', '/glazes/celadon')
})

it('marks the link that matches selectedRoute as the current page', () => {
    renderStudio()

    expect(screen.getByRole('link', { name: 'Celadon' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Schedule' })).not.toHaveAttribute('aria-current')
    expect(getRow('Celadon')).toHaveAttribute('data-current')
})

it("marks the current page's ancestors", () => {
    renderStudio()

    expect(getRow('Glazes')).toHaveAttribute('data-current-ancestor')
    expect(getRow('Kiln room')).toHaveAttribute('data-current-ancestor')
    expect(getRow('Firings')).not.toHaveAttribute('data-current-ancestor')
})

it('folds a parent without a link when its row is pressed', async () => {
    const user = userEvent.setup()
    renderStudio()

    await user.click(screen.getByText('Glazes'))
    expect(screen.queryByText('Celadon')).not.toBeInTheDocument()

    await user.click(screen.getByText('Glazes'))
    expect(screen.getByText('Celadon')).toBeInTheDocument()
})

it('folds a parent without a link from its chevron button', async () => {
    const user = userEvent.setup()
    renderStudio()

    await user.click(getRow('Glazes').querySelector('button') as HTMLElement)
    expect(screen.queryByText('Celadon')).not.toBeInTheDocument()
})

it('folds a parent with a link from its chevron button', async () => {
    const user = userEvent.setup()
    renderStudio()
    const chevron = getRow('Firings').querySelector('button')

    await user.click(chevron as HTMLElement)
    expect(screen.queryByText('Bisque')).not.toBeInTheDocument()
    expect(getRow('Firings')).not.toHaveAttribute('data-expanded')

    await user.click(chevron as HTMLElement)
    expect(screen.getByText('Bisque')).toBeInTheDocument()
})

it("indents an item's children, but not a category's", () => {
    renderStudio()

    const indent = (name: string) => getRow(name).style.getPropertyValue('--navigation-tree-indent')
    expect(indent('Glazes')).toBe('0')
    expect(indent('Celadon')).toBe('1')
})

it('shows slotRight in the row', () => {
    renderStudio()

    expect(screen.getByRole('link', { name: 'Firings 3' })).toBeInTheDocument()
})

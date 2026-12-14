import { act, render, screen, waitFor, within } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it, vi } from 'vitest'

import { type FilterGroupSchema, FilterMenu, type FilterValue } from '../filter-menu'

const GROUPS: FilterGroupSchema[] = [
    {
        id: 'status',
        items: [
            { id: 'open', textValue: 'Open' },
            { id: 'closed', textValue: 'Closed' },
        ],
        textValue: 'Status',
    },
    {
        id: 'due',
        items: [
            { id: 'today', textValue: 'Today' },
            { id: 'this-week', textValue: 'This week' },
        ],
        selectionMode: 'single',
        textValue: 'Due',
    },
]

const OPEN_FILTER: FilterValue = { id: 'status', values: ['open'] }

const TODAY_FILTER: FilterValue = { id: 'due', values: ['today'] }

/** Includes nodes React Aria hides from assistive tech while a menu is open. */
const EVEN_UNDER_MENU = { hidden: true }

function Filters({ defaultValue = [] }: { defaultValue?: FilterValue[] }) {
    const [value, setValue] = useState(defaultValue)

    return (
        <>
            <FilterMenu
                items={GROUPS}
                onChange={setValue}
                value={value}
            />
            <button
                onClick={() => setValue([])}
                type='button'
            >
                Reset
            </button>
        </>
    )
}
Filters.displayName = 'Filters'

/**
 * An applied pill. Check its text once it changes: jsdom splits the accessible
 * name at the spans `AnimatedText` adds, where browsers don't.
 */
function getPill(group: string) {
    return screen.getByRole('group', { ...EVEN_UNDER_MENU, name: `${group} filter` })
}

/** An applied pill's remove button. The pill's group label gives it context. */
function getRemoveButton(pill: string) {
    return within(screen.getByRole('group', { name: pill })).getByRole('button', {
        name: 'Remove',
    })
}

/** Opens a pill and picks a value. Single-selection groups list radios. */
async function pick(
    group: string,
    option: string,
    role: 'menuitemcheckbox' | 'menuitemradio' = 'menuitemcheckbox'
) {
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: group }))
    await user.click(await screen.findByRole(role, { name: option }))
}

it('shows each group as a pill', () => {
    render(<Filters />)

    expect(screen.getByRole('button', { name: 'Status' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Due' })).toBeInTheDocument()
})

it('keeps the menu open while people pick several values', async () => {
    render(<Filters />)

    await pick('Status', 'Open')
    await userEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'Closed' }))

    await waitFor(() => {
        expect(getPill('Status')).toHaveTextContent('Status: Open, Closed')
    })
})

it('closes a single-selection menu on pick', async () => {
    render(<Filters />)

    await pick('Due', 'Today', 'menuitemradio')

    await waitFor(() => {
        expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
    expect(screen.getByRole('button', { name: 'Due: Today' })).toBeInTheDocument()
})

it('swaps the value of a single-selection group', async () => {
    render(<Filters defaultValue={[TODAY_FILTER]} />)

    await pick('Due: Today', 'This week', 'menuitemradio')

    await waitFor(() => {
        expect(getPill('Due')).toHaveTextContent('Due: This week')
    })
})

it('lists values in pick order', async () => {
    render(<Filters defaultValue={[{ id: 'status', values: ['closed'] }]} />)

    await pick('Status: Closed', 'Open')

    await waitFor(() => {
        expect(getPill('Status')).toHaveTextContent('Status: Closed, Open')
    })
})

it('calls `onChange` with the whole next list', async () => {
    const onChange = vi.fn()
    render(
        <FilterMenu
            items={GROUPS}
            onChange={onChange}
            value={[TODAY_FILTER]}
        />
    )

    await pick('Status', 'Open')

    expect(onChange).toHaveBeenLastCalledWith([TODAY_FILTER, OPEN_FILTER])
})

it('removes the filter when its last value is cleared', async () => {
    render(<Filters defaultValue={[OPEN_FILTER]} />)

    await pick('Status: Open', 'Open')
    await userEvent.keyboard('{Escape}')

    await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Status' })).toBeInTheDocument()
    })
})

it('removes the filter from its remove button', async () => {
    render(<Filters defaultValue={[OPEN_FILTER]} />)

    await userEvent.click(getRemoveButton('Status filter'))

    await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Status' })).toBeInTheDocument()
    })
})

it('focuses the pill after removing its filter from the keyboard', async () => {
    render(<Filters defaultValue={[OPEN_FILTER, TODAY_FILTER]} />)

    act(() => getRemoveButton('Status filter').focus())
    await userEvent.keyboard('{Enter}')

    await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Status' })).toHaveFocus()
    })
})

it('opens a pill on its first value from the keyboard', async () => {
    render(<Filters />)

    act(() => screen.getByRole('button', { name: 'Status' }).focus())
    await userEvent.keyboard('{Enter}')
    await waitFor(() => {
        expect(document.activeElement).toHaveAccessibleName('Open')
    })
    await userEvent.keyboard(' ')

    await waitFor(() => {
        expect(
            screen.getByRole('group', { ...EVEN_UNDER_MENU, name: 'Status filter' })
        ).toBeInTheDocument()
    })
})

it('empties every pill when the value resets', async () => {
    render(<Filters defaultValue={[OPEN_FILTER, TODAY_FILTER]} />)

    await userEvent.click(screen.getByRole('button', { name: 'Reset' }))

    expect(screen.queryByRole('group')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Status' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Due' })).toBeInTheDocument()
})

it('shows nothing for a filter with no group', () => {
    render(<Filters defaultValue={[{ id: 'unknown', values: ['x'] }]} />)

    expect(screen.queryByRole('group')).not.toBeInTheDocument()
})

it('shows nothing for a filter that names an item, not a group', () => {
    render(<Filters defaultValue={[{ id: 'open', values: ['closed'] }]} />)

    expect(screen.queryByRole('group')).not.toBeInTheDocument()
})

it('labels the pill with `textValue` when an item has rich children', () => {
    render(
        <FilterMenu
            items={[
                {
                    id: 'owner',
                    items: [
                        {
                            children: (
                                <>
                                    <strong>Me</strong> (you)
                                </>
                            ),
                            id: 'me',
                            textValue: 'Me',
                        },
                    ],
                    textValue: 'Owner',
                },
            ]}
            onChange={vi.fn()}
            value={[{ id: 'owner', values: ['me'] }]}
        />
    )

    expect(screen.getByRole('button', { name: 'Owner: Me' })).toBeInTheDocument()
})

it('looks items up within their own group', () => {
    render(
        <FilterMenu
            items={[
                { id: 'from', items: [{ id: 'eu', textValue: 'Europe' }], textValue: 'From' },
                { id: 'to', items: [{ id: 'eu', textValue: 'EU' }], textValue: 'To' },
            ]}
            onChange={vi.fn()}
            value={[{ id: 'to', values: ['eu'] }]}
        />
    )

    expect(screen.getByRole('button', { name: 'To: EU' })).toBeInTheDocument()
})

it('runs an action item in place of a pick', async () => {
    const onAction = vi.fn()
    const onChange = vi.fn()
    render(
        <FilterMenu
            items={[
                {
                    id: 'due',
                    items: [
                        { id: 'today', textValue: 'Today' },
                        { children: 'Custom date…', id: 'custom', onAction, textValue: 'Custom' },
                    ],
                    selectionMode: 'single',
                    textValue: 'Due',
                },
            ]}
            onChange={onChange}
            value={[]}
        />
    )

    await pick('Due', 'Custom', 'menuitemradio')

    expect(onAction).toHaveBeenCalledOnce()
    expect(onChange).not.toHaveBeenCalled()
    await waitFor(() => {
        expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
})

it('closes a multiple-selection menu after an action item', async () => {
    const onAction = vi.fn()
    render(
        <FilterMenu
            items={[
                {
                    id: 'status',
                    items: [
                        { id: 'open', textValue: 'Open' },
                        { id: 'more', onAction, textValue: 'More…' },
                    ],
                    textValue: 'Status',
                },
            ]}
            onChange={vi.fn()}
            value={[]}
        />
    )

    await pick('Status', 'More…')

    expect(onAction).toHaveBeenCalledOnce()
    await waitFor(() => {
        expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
})

it('applies only filter values when people select all', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    const onChange = vi.fn()
    render(
        <FilterMenu
            items={[
                {
                    id: 'status',
                    items: [
                        { id: 'open', textValue: 'Open' },
                        { id: 'closed', textValue: 'Closed' },
                        { id: 'more', onAction, textValue: 'More…' },
                    ],
                    textValue: 'Status',
                },
            ]}
            onChange={onChange}
            value={[{ id: 'status', values: ['closed'] }]}
        />
    )

    await user.click(screen.getByRole('button', { name: /^Status/ }))
    await screen.findByRole('menu')
    await user.keyboard('{Control>}a{/Control}')

    expect(onAction).not.toHaveBeenCalled()
    expect(onChange).toHaveBeenCalledWith([{ id: 'status', values: ['closed', 'open'] }])
})

it('labels the pill with an applied action item’s `textValue`', () => {
    render(
        <FilterMenu
            items={[
                {
                    id: 'due',
                    items: [
                        {
                            children: 'Custom date…',
                            id: 'custom',
                            onAction: vi.fn(),
                            textValue: '1–5 May',
                        },
                    ],
                    textValue: 'Due',
                },
            ]}
            onChange={vi.fn()}
            value={[{ id: 'due', values: ['custom'] }]}
        />
    )

    expect(screen.getByRole('button', { name: 'Due: 1–5 May' })).toBeInTheDocument()
})

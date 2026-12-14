import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { Cell, Column, Row, Table, TableBody, TableHeader, TableScrollArea } from '../table'

const INSET = '--scroll-area-inset-block-start'

beforeEach(() => {
    vi.stubGlobal(
        'ResizeObserver',
        class {
            disconnect() {}
            observe() {}
            unobserve() {}
        }
    )
    // jsdom has no layout: give the header a height to inset by.
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(36)
})

afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
})

const ACCOUNTS = [
    { balance: '1,200.00', id: 'current', name: 'Current account' },
    { balance: '8,450.00', id: 'savings', name: 'Savings account' },
]

function AccountsTable({
    isBusy = false,
    isSticky = false,
    items = ACCOUNTS,
}: {
    isBusy?: boolean
    isSticky?: boolean
    items?: typeof ACCOUNTS
}) {
    return (
        <TableScrollArea
            data-testid='scroll-area'
            showShims
        >
            <Table
                aria-busy={isBusy}
                aria-label='Accounts'
            >
                <TableHeader isSticky={isSticky}>
                    <Column
                        allowsResizing
                        defaultWidth='1fr'
                        id='name'
                        isRowHeader
                    >
                        Name
                    </Column>
                    <Column
                        alignment='end'
                        defaultWidth={160}
                        id='balance'
                    >
                        Balance
                    </Column>
                </TableHeader>
                <TableBody
                    items={items}
                    renderEmptyState={() => 'No accounts'}
                >
                    {(account) => (
                        <Row id={account.id}>
                            <Cell>{account.name}</Cell>
                            <Cell alignment='end'>{account.balance}</Cell>
                        </Row>
                    )}
                </TableBody>
            </Table>
        </TableScrollArea>
    )
}
AccountsTable.displayName = 'AccountsTable'

it('passes `aria-busy` to the grid', () => {
    render(<AccountsTable isBusy />)

    expect(screen.getByRole('grid', { name: 'Accounts' })).toHaveAttribute('aria-busy', 'true')
})

it('removes `aria-busy` once the table has loaded', () => {
    const { rerender } = render(<AccountsTable isBusy />)
    rerender(<AccountsTable />)

    expect(screen.getByRole('grid', { name: 'Accounts' })).not.toHaveAttribute('aria-busy')
})

it('renders a resize handle on resizable columns only', () => {
    render(<AccountsTable />)
    const [name, balance] = screen.getAllByRole('columnheader')

    expect(name?.querySelector('[data-resizable-direction]')).not.toBeNull()
    expect(balance?.querySelector('[data-resizable-direction]')).toBeNull()
})

it('pins a sticky header and insets the scroll area below it', () => {
    render(<AccountsTable isSticky />)
    const header = screen.getAllByRole('rowgroup')[0]

    expect(header).toHaveClass('sticky')
    expect(screen.getByTestId('scroll-area').style.getPropertyValue(INSET)).toBe('36px')
})

it('leaves a header that is not sticky in the flow', () => {
    render(<AccountsTable />)
    const header = screen.getAllByRole('rowgroup')[0]

    expect(header).not.toHaveClass('sticky')
    expect(screen.getByTestId('scroll-area').style.getPropertyValue(INSET)).toBe('')
})

it('renders the empty state when there are no rows', () => {
    render(<AccountsTable items={[]} />)

    expect(screen.getByText('No accounts')).toBeInTheDocument()
})

import type { SortDescriptor as RACSortDescriptor } from 'react-aria-components'

import { render, screen } from '@testing-library/react'
import { userEvent } from '@vitest/browser/context'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'

import { Cell, Column, Row, Table, TableBody, TableHeader } from './table'

const stocks = [
  { id: 'AAPL', name: 'Apple Inc.', price: 150 },
  { id: 'MSFT', name: 'Microsoft Corp.', price: 299 },
]

function SortableTable({ onSortChange }: { onSortChange: (descriptor: RACSortDescriptor) => void }) {
  const [sortDescriptor, setSortDescriptor] = useState<RACSortDescriptor>()

  return (
    <Table
      aria-label='Stocks'
      onSortChange={(descriptor) => {
        setSortDescriptor(descriptor)
        onSortChange(descriptor)
      }}
      sortDescriptor={sortDescriptor}
    >
      <TableHeader>
        <Column
          allowsSorting
          id='name'
          isRowHeader
        >
          Name
        </Column>
        <Column id='price'>Price</Column>
      </TableHeader>
      <TableBody items={stocks}>
        {(stock) => (
          <Row id={stock.id}>
            <Cell>{stock.name}</Cell>
            <Cell>{stock.price}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  )
}

SortableTable.displayName = 'SortableTable'

function renderSortableTable() {
  const onSortChange = vi.fn()
  render(<SortableTable onSortChange={onSortChange} />)
  return onSortChange
}

test('pressing a sortable header sorts ascending, then descending on a second press', async () => {
  const onSortChange = renderSortableTable()
  const header = screen.getByRole('columnheader', { name: 'Name' })

  await userEvent.click(header)
  expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'ascending' })

  await userEvent.click(header)
  expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'descending' })
})

test('pressing the header label itself sorts', async () => {
  const onSortChange = renderSortableTable()

  await userEvent.click(screen.getByText('Name'))

  expect(onSortChange).toHaveBeenCalledWith({ column: 'name', direction: 'ascending' })
})

test('Enter on a focused sortable header sorts ascending, then descending', async () => {
  const onSortChange = renderSortableTable()
  screen.getByRole('columnheader', { name: 'Name' }).focus()

  await userEvent.keyboard('{Enter}')
  expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'ascending' })

  await userEvent.keyboard('{Enter}')
  expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'descending' })
})

test('arrowing up from the first row reaches the sortable header, and Enter sorts', async () => {
  const onSortChange = renderSortableTable()

  await userEvent.tab()
  await userEvent.keyboard('{ArrowUp}{Enter}')

  expect(onSortChange).toHaveBeenCalledWith({ column: 'name', direction: 'ascending' })
})

test('aria-sort follows the sort direction', async () => {
  renderSortableTable()
  const header = screen.getByRole('columnheader', { name: 'Name' })
  expect(header).not.toHaveAttribute('aria-sort', 'ascending')

  await userEvent.click(header)
  expect(header).toHaveAttribute('aria-sort', 'ascending')

  await userEvent.click(header)
  expect(header).toHaveAttribute('aria-sort', 'descending')
})

test('a column without allowsSorting does not call onSortChange', async () => {
  const onSortChange = renderSortableTable()

  await userEvent.click(screen.getByRole('columnheader', { name: 'Price' }))
  screen.getByRole('columnheader', { name: 'Price' }).focus()
  await userEvent.keyboard('{Enter}')

  expect(onSortChange).not.toHaveBeenCalled()
})

import type {
  DroppableCollectionReorderEvent as RACDroppableCollectionReorderEvent,
  SortDescriptor as RACSortDescriptor,
} from 'react-aria-components'

import { render, screen, waitFor, within } from '@testing-library/react'
import { userEvent } from '@vitest/browser/context'
import { useState } from 'react'
import { useDragAndDrop } from 'react-aria-components'
import { expect, test, vi } from 'vitest'

import { Cell, Column, ResizableTableContainer, Row, Table, TableBody, TableHeader } from './table'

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

interface ResizableTableProps {
  onResize?: () => void
  onResizeEnd?: () => void
}

function ResizableTable({ onResize, onResizeEnd }: ResizableTableProps) {
  return (
    <ResizableTableContainer
      onResize={onResize}
      onResizeEnd={onResizeEnd}
      style={{ width: 600 }}
    >
      <Table aria-label='Stocks'>
        <TableHeader>
          <Column
            defaultWidth={300}
            id='name'
            isRowHeader
            minWidth={100}
          >
            Name
          </Column>
          <Column
            defaultWidth={150}
            id='price'
          >
            Price
          </Column>
          <Column
            allowsResizing={false}
            id='code'
            width={150}
          >
            Code
          </Column>
        </TableHeader>
        <TableBody items={stocks}>
          {(stock) => (
            <Row id={stock.id}>
              <Cell>{stock.name}</Cell>
              <Cell>{stock.price}</Cell>
              <Cell>{stock.id}</Cell>
            </Row>
          )}
        </TableBody>
      </Table>
    </ResizableTableContainer>
  )
}
ResizableTable.displayName = 'ResizableTable'

function columnWidth(name: string) {
  return getHeader(name).getBoundingClientRect().width
}

/** A resizable header's name also holds its resizer's label, so match the start. */
function getHeader(name: string) {
  return screen.getByRole('columnheader', { name: new RegExp(`^${name}`) })
}

test('Alt+Enter on a header starts a keyboard resize; arrows resize it and Enter ends it', async () => {
  const onResize = vi.fn()
  const onResizeEnd = vi.fn()
  render(
    <ResizableTable
      onResize={onResize}
      onResizeEnd={onResizeEnd}
    />
  )
  const before = columnWidth('Name')

  getHeader('Name').focus()
  await userEvent.keyboard('{Alt>}{Enter}{/Alt}')
  const resizer = within(getHeader('Name')).getByRole('slider')
  await waitFor(() => {
    expect(resizer).toHaveFocus()
  })
  await userEvent.keyboard('{ArrowRight}')
  await userEvent.keyboard('{ArrowRight}')
  await userEvent.keyboard('{Enter}')

  expect(onResize).toHaveBeenCalled()
  expect(onResizeEnd).toHaveBeenCalled()
  expect(columnWidth('Name')).toBeGreaterThan(before)
})

test('Alt+Enter does not sort a sortable, resizable column', async () => {
  const onSortChange = vi.fn()
  render(
    <ResizableTableContainer>
      <Table
        aria-label='Stocks'
        onSortChange={onSortChange}
      >
        <TableHeader>
          <Column
            allowsSorting
            id='name'
            isRowHeader
          >
            Name
          </Column>
        </TableHeader>
        <TableBody items={stocks}>
          {(stock) => (
            <Row id={stock.id}>
              <Cell>{stock.name}</Cell>
            </Row>
          )}
        </TableBody>
      </Table>
    </ResizableTableContainer>
  )

  getHeader('Name').focus()
  await userEvent.keyboard('{Alt>}{Enter}{/Alt}')

  expect(onSortChange).not.toHaveBeenCalled()
})

test('a column with allowsResizing false has no resizer', () => {
  render(<ResizableTable />)

  expect(within(getHeader('Code')).queryByRole('slider')).toBeNull()
})

test('every other column in a resizable container has a resizer without extra markup', () => {
  render(<ResizableTable />)

  expect(within(getHeader('Price')).queryByRole('slider')).not.toBeNull()
})

test('a table outside a resizable container has no resizers', () => {
  renderSortableTable()

  expect(screen.queryByRole('slider')).toBeNull()
})

interface ReorderTableProps {
  allowsDragging?: boolean
  onReorder?: (event: RACDroppableCollectionReorderEvent) => void
}

function ReorderTable({ allowsDragging = true, onReorder }: ReorderTableProps) {
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ 'text/plain': String(key) })),
    onReorder,
  })

  return (
    <Table
      aria-label='Stocks'
      dragAndDropHooks={allowsDragging ? dragAndDropHooks : undefined}
    >
      <TableHeader>
        <Column isRowHeader>Name</Column>
      </TableHeader>
      <TableBody items={stocks}>
        {(stock) => (
          <Row id={stock.id}>
            <Cell>{stock.name}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  )
}
ReorderTable.displayName = 'ReorderTable'

/** Tab into the table, then arrow from the row onto its drag handle. */
async function focusFirstDragHandle() {
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}')
}

test('a row moves with the keyboard: Enter on its handle, an arrow key, Enter', async () => {
  const onReorder = vi.fn()
  render(<ReorderTable onReorder={onReorder} />)

  await focusFirstDragHandle()
  await userEvent.keyboard('{Enter}')
  await userEvent.keyboard('{ArrowDown}')
  await userEvent.keyboard('{Enter}')

  expect(onReorder).toHaveBeenCalledOnce()
  const [event] = onReorder.mock.calls[0] as [RACDroppableCollectionReorderEvent]
  expect([...event.keys]).toEqual(['AAPL'])
  expect(event.target).toMatchObject({ dropPosition: 'after', key: 'MSFT', type: 'item' })
})

test('Escape cancels a keyboard drag without reordering', async () => {
  const onReorder = vi.fn()
  render(<ReorderTable onReorder={onReorder} />)

  await focusFirstDragHandle()
  await userEvent.keyboard('{Enter}')
  await userEvent.keyboard('{ArrowDown}')
  await userEvent.keyboard('{Escape}')

  expect(onReorder).not.toHaveBeenCalled()
})

test('every row has a labelled drag handle when the table allows dragging', () => {
  render(<ReorderTable />)

  expect(screen.getAllByRole('button', { name: /drag/i })).toHaveLength(stocks.length)
})

test('a table without allowsDragging renders no drag handles', () => {
  render(<ReorderTable allowsDragging={false} />)

  expect(screen.queryByRole('button', { name: /drag/i })).toBeNull()
})

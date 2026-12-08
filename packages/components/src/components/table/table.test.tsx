import type {
  DroppableCollectionReorderEvent as RACDroppableCollectionReorderEvent,
  SortDescriptor as RACSortDescriptor,
} from 'react-aria-components'

import { render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { useDragAndDrop } from 'react-aria-components'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { Dialog, DialogModal, DialogModalOverlay, DialogTrigger } from '../dialog/dialog'
import { Cell, Column, Row, Table, TableBody, TableHeader, TableScrollArea } from './table'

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
  const label = screen.getByText('Name')

  await userEvent.click(label)
  expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'ascending' })

  await userEvent.click(label)
  expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'descending' })
})

test('pressing a sortable header outside its label sorts', async () => {
  const onSortChange = renderSortableTable()
  const header = screen.getByRole('columnheader', { name: 'Name' })
  const { height, width } = header.getBoundingClientRect()

  await userEvent.click(header, { position: { x: width - 4, y: height / 2 } })

  expect(onSortChange).toHaveBeenLastCalledWith({ column: 'name', direction: 'ascending' })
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

  await userEvent.click(screen.getByText('Name'))
  expect(header).toHaveAttribute('aria-sort', 'ascending')

  await userEvent.click(screen.getByText('Name'))
  expect(header).toHaveAttribute('aria-sort', 'descending')
})

/** Hidden sort icons stay rendered, at zero opacity. */
function isSortIconShown(header: HTMLElement) {
  return header.querySelector('svg')?.checkVisibility({ opacityProperty: true }) === true
}

test('an unsorted sortable header shows its sort icon only while hovered', async () => {
  renderSortableTable()
  const header = screen.getByRole('columnheader', { name: 'Name' })
  const { height, width } = header.getBoundingClientRect()
  expect(isSortIconShown(header)).toBe(false)

  await userEvent.hover(header, { position: { x: width - 4, y: height / 2 } })
  await expect.poll(() => isSortIconShown(header)).toBe(true)

  await userEvent.unhover(header)
  await expect.poll(() => isSortIconShown(header)).toBe(false)
})

test('a sorted header keeps its sort icon once the pointer leaves', async () => {
  renderSortableTable()
  const header = screen.getByRole('columnheader', { name: 'Name' })

  await userEvent.click(screen.getByText('Name'))
  await userEvent.unhover(header)

  expect(isSortIconShown(header)).toBe(true)
})

test('keyboard focus on an unsorted sortable header shows its sort icon', async () => {
  renderSortableTable()
  const header = screen.getByRole('columnheader', { name: 'Name' })

  await userEvent.tab()
  await userEvent.keyboard('{ArrowUp}')

  await expect.poll(() => isSortIconShown(header)).toBe(true)
})

test('a column without allowsSorting does not call onSortChange', async () => {
  const onSortChange = renderSortableTable()

  await userEvent.click(screen.getByText('Price'))
  screen.getByRole('columnheader', { name: 'Price' }).focus()
  await userEvent.keyboard('{Enter}')

  expect(onSortChange).not.toHaveBeenCalled()
})

interface ResizableTableProps {
  onResize?: () => void
  onResizeEnd?: () => void
  onSortChange?: (descriptor: RACSortDescriptor) => void
}

function ResizableTable({ onResize, onResizeEnd, onSortChange }: ResizableTableProps) {
  return (
    <div style={{ width: 600 }}>
      <Table
        aria-label='Stocks'
        onResize={onResize}
        onResizeEnd={onResizeEnd}
        onSortChange={onSortChange}
      >
        <TableHeader>
          <Column
            allowsResizing
            allowsSorting
            defaultWidth={300}
            id='name'
            isRowHeader
            minWidth={100}
          >
            Name
          </Column>
          <Column
            allowsResizing
            defaultWidth={150}
            id='price'
          >
            Price
          </Column>
          <Column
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
    </div>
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

test('arrowing to a header’s resizer and pressing Enter starts a resize; arrows resize it and Enter ends it', async () => {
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
  await userEvent.keyboard('{ArrowRight}')
  expect(within(getHeader('Name')).getByRole('slider')).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  await userEvent.keyboard('{ArrowRight}')
  await userEvent.keyboard('{ArrowRight}')
  await userEvent.keyboard('{Enter}')

  expect(onResize).toHaveBeenCalled()
  expect(onResizeEnd).toHaveBeenCalled()
  expect(columnWidth('Name')).toBeGreaterThan(before)
})

test('dragging a sortable column’s resizer resizes it without sorting', async () => {
  const onSortChange = vi.fn()
  render(<ResizableTable onSortChange={onSortChange} />)
  const before = columnWidth('Name')
  const header = getHeader('Name')
  const { height } = header.getBoundingClientRect()
  // Playwright drags what it can see, and the resizer shows on hover.
  await userEvent.hover(header)
  const resizer = within(header).getByRole('slider').closest('[data-resizable-direction]')
  expect(resizer).not.toBeNull()
  if (resizer === null) return

  await userEvent.dragAndDrop(resizer, getHeader('Price'), {
    sourcePosition: { x: 6, y: height / 2 },
    targetPosition: { x: 40, y: height / 2 },
  })

  expect(onSortChange).not.toHaveBeenCalled()
  expect(columnWidth('Name')).toBeGreaterThan(before)
})

test('a column without allowsResizing has no resizer', () => {
  render(<ResizableTable />)

  expect(within(getHeader('Code')).queryByRole('slider')).toBeNull()
})

test('a column with allowsResizing has a resizer without extra markup', () => {
  render(<ResizableTable />)

  expect(within(getHeader('Price')).queryByRole('slider')).not.toBeNull()
})

function resizerOpacity(name: string) {
  const resizer = within(getHeader(name)).getByRole('slider').closest('[data-resizable-direction]')
  return resizer === null ? null : getComputedStyle(resizer).opacity
}

test('hovering anywhere in a column without sorting shows its resizer', async () => {
  render(<ResizableTable />)
  const header = getHeader('Price')
  const { height, width } = header.getBoundingClientRect()
  expect(resizerOpacity('Price')).toBe('0')

  await userEvent.hover(header, { position: { x: width / 2, y: height / 2 } })

  await expect.poll(() => resizerOpacity('Price')).toBe('1')
  expect(resizerOpacity('Name')).toBe('0')
})

test('a resizer hides once the pointer leaves its column, even after a sort', async () => {
  render(<ResizableTable />)
  const header = getHeader('Name')
  const { height, width } = header.getBoundingClientRect()

  await userEvent.click(header, { position: { x: width / 2, y: height / 2 } })
  await expect.poll(() => resizerOpacity('Name')).toBe('1')
  await userEvent.hover(screen.getByText('Apple Inc.'))

  await expect.poll(() => resizerOpacity('Name')).toBe('0')
})

test('keyboard focus on a resizer shows it', async () => {
  render(<ResizableTable />)

  getHeader('Price').focus()
  await userEvent.keyboard('{ArrowRight}')

  await expect.poll(() => resizerOpacity('Price')).toBe('1')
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

function renderHeader(isSticky?: boolean) {
  render(
    <Table aria-label='Stocks'>
      <TableHeader isSticky={isSticky}>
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
  const header = screen.getAllByRole('rowgroup')[0]
  if (header == null) throw new Error('missing header rowgroup')
  return getComputedStyle(header).position
}

test('the header scrolls with the rows by default', () => {
  expect(renderHeader()).toBe('static')
})

test('isSticky pins the header to the top of the scroll area', () => {
  expect(renderHeader(true)).toBe('sticky')
})

function renderInScrollArea({ isSticky = false, showShims = false } = {}) {
  const { container } = render(
    <TableScrollArea showShims={showShims}>
      <Table aria-label='Stocks'>
        <TableHeader isSticky={isSticky}>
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
    </TableScrollArea>
  )
  return container
}

test('a Table inside a TableScrollArea skips its own scroll area', () => {
  expect(renderInScrollArea().querySelectorAll('[data-scroll-area]')).toHaveLength(1)
})

test('TableScrollArea passes showShims to its scroll area', () => {
  expect(renderInScrollArea({ showShims: true }).querySelector('[data-scroll-area-shim]')).not.toBeNull()
})

test('a sticky header insets its scroll area by its own height', () => {
  const container = renderInScrollArea({ isSticky: true })
  const header = screen.getAllByRole('rowgroup')[0]
  const scrollArea = container.querySelector<HTMLElement>('[data-scroll-area]')
  expect(scrollArea?.style.getPropertyValue('--scroll-area-inset-block-start')).toBe(`${String(header?.offsetHeight)}px`)
})

test('a table in a dialog opened from a row gets its own scroll area', async () => {
  render(
    <Table aria-label='Stocks'>
      <TableHeader>
        <Column isRowHeader>Name</Column>
        <Column>Trades</Column>
      </TableHeader>
      <TableBody items={stocks}>
        {(stock) => (
          <Row id={stock.id}>
            <Cell>{stock.name}</Cell>
            <Cell>
              <DialogTrigger>
                <Button>View trades</Button>
                <DialogModalOverlay>
                  <DialogModal>
                    <Dialog>
                      <Table aria-label='Trades'>
                        <TableHeader>
                          <Column isRowHeader>Date</Column>
                        </TableHeader>
                        <TableBody>
                          <Row>
                            <Cell>2026-12-01</Cell>
                          </Row>
                        </TableBody>
                      </Table>
                    </Dialog>
                  </DialogModal>
                </DialogModalOverlay>
              </DialogTrigger>
            </Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  )

  const [viewTrades] = screen.getAllByRole('button', { name: 'View trades' })
  if (viewTrades == null) throw new Error('missing trigger')
  await userEvent.click(viewTrades)
  const trades = await screen.findByRole('grid', { name: 'Trades' })

  expect(screen.getByRole('dialog').contains(trades.closest('[data-scroll-area]'))).toBe(true)
})

test('a Table inside a TableScrollArea still reports its resizes', async () => {
  const onResizeEnd = vi.fn()
  render(
    <TableScrollArea>
      <Table
        aria-label='Stocks'
        onResizeEnd={onResizeEnd}
      >
        <TableHeader>
          <Column
            allowsResizing
            isRowHeader
          >
            Name
          </Column>
          <Column>Price</Column>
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
    </TableScrollArea>
  )

  getHeader('Name').focus()
  await userEvent.keyboard('{ArrowRight}{Enter}{ArrowRight}{Enter}')

  expect(onResizeEnd).toHaveBeenCalled()
})

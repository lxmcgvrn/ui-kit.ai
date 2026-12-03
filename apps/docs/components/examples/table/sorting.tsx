'use client'

import type { ListStockWatchlistItemsResponse, StockWatchlistItem } from '@ui-kit.ai/mocks'
import type { SortDescriptor as RACSortDescriptor } from 'react-aria-components'

import { Button, Cell, Column, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'
import { useEffect, useState } from 'react'

const ROW_COUNT = 6

const SKELETON_ROWS = Array.from({ length: ROW_COUNT }, (_, index) => ({ id: `skeleton-${String(index)}` }))

interface Result {
  hasError: boolean
  requestKey: string
  stocks: StockWatchlistItem[]
}

export default function TableSorting() {
  const [sortDescriptor, setSortDescriptor] = useState<RACSortDescriptor>({ column: 'id', direction: 'ascending' })
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<Result>()

  const direction = sortDescriptor.direction === 'ascending' ? 'asc' : 'desc'
  const query = `pageSize=${String(ROW_COUNT)}&sort=${String(sortDescriptor.column)}&direction=${direction}`
  const requestKey = `${query}#${String(attempt)}`

  useEffect(() => {
    const controller = new AbortController()

    fetch(`/stocks?${query}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`The request failed with ${String(response.status)}`)
        return response.json() as Promise<ListStockWatchlistItemsResponse>
      })
      .then(({ items }) => {
        setResult({ hasError: false, requestKey, stocks: items })
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ hasError: true, requestKey, stocks: [] })
      })

    return () => {
      controller.abort()
    }
  }, [query, requestKey])

  const current = result?.requestKey === requestKey ? result : undefined
  const isLoading = current == null
  const stocks = current?.stocks ?? []

  return (
    <Table
      aria-busy={isLoading}
      aria-label='Stocks'
      onSortChange={setSortDescriptor}
      sortDescriptor={sortDescriptor}
    >
      <TableHeader>
        <Column
          allowsSorting
          id='id'
          isRowHeader
        >
          Code
        </Column>
        <Column
          allowsSorting
          id='name'
        >
          Name
        </Column>
        <Column
          alignment='end'
          allowsSorting
          id='price_high'
        >
          High
        </Column>
        <Column
          alignment='end'
          allowsSorting
          id='price_open'
        >
          Open
        </Column>
        <Column
          alignment='end'
          allowsSorting
          id='price_close'
        >
          Close
        </Column>
      </TableHeader>
      {isLoading ? (
        <TableBody items={SKELETON_ROWS}>
          {(row) => (
            <Row id={row.id}>
              <Cell showSkeleton />
              <Cell showSkeleton />
              <Cell
                alignment='end'
                showSkeleton
              />
              <Cell
                alignment='end'
                showSkeleton
              />
              <Cell
                alignment='end'
                showSkeleton
              />
            </Row>
          )}
        </TableBody>
      ) : (
        <TableBody
          items={stocks}
          renderEmptyState={() => (
            <div className='flex flex-col items-center gap-3 p-6'>
              <span className='text-lo-contrast text-sm'>The stocks could not be loaded.</span>
              <Button
                onPress={() => {
                  setAttempt((current) => current + 1)
                }}
                variant='secondary'
              >
                Try again
              </Button>
            </div>
          )}
        >
          {(stock) => (
            <Row id={stock.id}>
              <Cell>{stock.id}</Cell>
              <Cell>{stock.name}</Cell>
              <Cell alignment='end'>{stock.price_high.toFixed(2)}</Cell>
              <Cell alignment='end'>{stock.price_open.toFixed(2)}</Cell>
              <Cell alignment='end'>{stock.price_close.toFixed(2)}</Cell>
            </Row>
          )}
        </TableBody>
      )}
    </Table>
  )
}

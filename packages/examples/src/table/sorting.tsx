'use client'

import type { SortDescriptor as RACSortDescriptor } from 'react-aria-components'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Button, Cell, Column, Row, Table, TableBody, TableHeader } from '@ui-kit.ai/components'
import { listStocksOptions, type StockSortKey } from '@ui-kit.ai/mocks/sdk'
import { useState } from 'react'

const ROW_COUNT = 6

const SKELETON_ROWS = Array.from({ length: ROW_COUNT }, (_, index) => ({ id: `skeleton-${String(index)}` }))

export default function TableSorting() {
  const [sortDescriptor, setSortDescriptor] = useState<RACSortDescriptor>({ column: 'id', direction: 'ascending' })

  const { data, isError, isFetching, isPending, refetch } = useQuery({
    ...listStocksOptions({
      query: {
        direction: sortDescriptor.direction === 'ascending' ? 'asc' : 'desc',
        pageSize: ROW_COUNT,
        sort: sortDescriptor.column as StockSortKey,
      },
    }),
    // Keeps the last page while the next loads, so the pager's total holds.
    placeholderData: keepPreviousData,
  })

  const isLoading = isPending || (isError && isFetching)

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
          width='1fr'
        >
          Code
        </Column>
        <Column
          allowsSorting
          id='name'
          width='5fr'
        >
          Name
        </Column>
        <Column
          alignment='end'
          allowsSorting
          id='price_high'
          width='2fr'
        >
          High
        </Column>
        <Column
          alignment='end'
          allowsSorting
          id='price_open'
          width='2fr'
        >
          Open
        </Column>
        <Column
          alignment='end'
          allowsSorting
          id='price_close'
          width='2fr'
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
          items={data?.items ?? []}
          renderEmptyState={() => (
            <div className='flex flex-col items-center gap-3 p-6'>
              <span className='text-lo-contrast text-sm'>The stocks could not be loaded.</span>
              <Button
                onPress={() => {
                  void refetch()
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

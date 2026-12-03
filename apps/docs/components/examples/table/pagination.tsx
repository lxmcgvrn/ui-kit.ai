'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
  Button,
  Cell,
  Column,
  Pagination,
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPages,
  PaginationPageSize,
  PaginationPrevious,
  PaginationSummary,
  Row,
  Table,
  TableBody,
  TableHeader,
} from '@ui-kit.ai/components'
import { listStocksOptions } from '@ui-kit.ai/mocks/sdk'
import { useState } from 'react'

export default function TablePagination() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const { data, isError, isFetching, isPending, isPlaceholderData, refetch } = useQuery({
    ...listStocksOptions({ query: { page, pageSize } }),
    // Keeps the last page while the next loads, so the pager's total holds.
    placeholderData: keepPreviousData,
  })

  const total = data?.meta.total
  const isLoading = isPending || isPlaceholderData || (isError && isFetching)

  // One skeleton row for each row the page will have.
  const skeletonCount = total == null ? pageSize : Math.max(1, Math.min(pageSize, total - (page - 1) * pageSize))
  const skeletonRows = Array.from({ length: skeletonCount }, (_, index) => ({ id: `skeleton-${String(index)}` }))

  return (
    <div className='flex flex-col gap-4'>
      <Table
        aria-busy={isLoading}
        aria-label='Stocks'
      >
        <TableHeader>
          <Column
            isRowHeader
            width='1fr'
          >
            Code
          </Column>
          <Column width='5fr'>Name</Column>
          <Column
            alignment='end'
            width='2fr'
          >
            High
          </Column>
          <Column
            alignment='end'
            width='2fr'
          >
            Open
          </Column>
          <Column
            alignment='end'
            width='2fr'
          >
            Close
          </Column>
        </TableHeader>
        {isLoading ? (
          <TableBody items={skeletonRows}>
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
            items={isError ? [] : data.items}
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

      <Pagination
        className='justify-between'
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        page={page}
        pageSize={pageSize}
        total={total ?? 0}
      >
        <PaginationSummary>{total == null ? 'Loading…' : undefined}</PaginationSummary>
        <div className='flex items-center gap-1'>
          <PaginationFirst />
          <PaginationPrevious />
          <PaginationPages />
          <PaginationNext />
          <PaginationLast />
        </div>
        <PaginationPageSize isDisabled={total == null} />
      </Pagination>
    </div>
  )
}

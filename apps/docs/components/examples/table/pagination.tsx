'use client'

import type { ListStockWatchlistItemsResponse, StockWatchlistItem } from '@ui-kit.ai/mocks'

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
import { useEffect, useState } from 'react'

interface Result {
  hasError: boolean
  requestKey: string
  stocks: StockWatchlistItem[]
}

export default function TablePagination() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [total, setTotal] = useState<number>()
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<Result>()

  const query = `page=${String(page)}&pageSize=${String(pageSize)}`
  const requestKey = `${query}#${String(attempt)}`

  useEffect(() => {
    const controller = new AbortController()

    fetch(`/stocks?${query}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`The request failed with ${String(response.status)}`)
        return response.json() as Promise<ListStockWatchlistItemsResponse>
      })
      .then(({ items, meta }) => {
        if (controller.signal.aborted) return
        setTotal(meta.total)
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

  // The last total stays while a page loads.
  const skeletonCount = total == null ? pageSize : Math.max(1, Math.min(pageSize, total - (page - 1) * pageSize))
  const skeletonRows = Array.from({ length: skeletonCount }, (_, index) => ({ id: `skeleton-${String(index)}` }))

  return (
    <div className='flex flex-col gap-4'>
      <Table
        aria-busy={isLoading}
        aria-label='Stocks'
      >
        <TableHeader>
          <Column isRowHeader>Code</Column>
          <Column>Name</Column>
          <Column alignment='end'>High</Column>
          <Column alignment='end'>Open</Column>
          <Column alignment='end'>Close</Column>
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
            items={current.stocks}
            renderEmptyState={() => (
              <div className='flex flex-col items-center gap-3 p-6'>
                <span className='text-lo-contrast text-sm'>The stocks could not be loaded.</span>
                <Button
                  onPress={() => {
                    setAttempt((attempt) => attempt + 1)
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

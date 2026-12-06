import {
  Cell,
  Column,
  EmptyState,
  type FilterValue,
  Input,
  Pagination,
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPages,
  PaginationPageSize,
  PaginationPrevious,
  PaginationSummary,
  Row,
  SearchField,
  SearchFieldClearButton,
  SearchFieldGroup,
  Table,
  TableBody,
  TableHeader,
  type TableProps,
  TableScrollArea,
} from '@ui-kit.ai/components'
import { LucideSearch, LucideSearchX } from 'lucide-react'
import { useDeferredValue, useState } from 'react'

import type { TransactionSort, TransactionSortKey } from '~/types/api'

import { useTransactions } from '~/features/transactions/api/get-transactions'
import { formatDateTime, formatMoney } from '~/utils/format'

import { TransactionFilters } from './transaction-filters'
import { TRANSACTION_TYPE_LABELS, TransactionStateTag } from './transaction-state-tag'

const DEFAULT_SORT: TransactionSort = { column: 'created_at', direction: 'descending' }

const PAGE_SIZE_OPTIONS = [25, 50, 100]

// Enough rows to scroll on first load.
const DEFAULT_PAGE_SIZE = 25

export function TransactionsTable() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<FilterValue[]>([])
  const [sort, setSort] = useState(DEFAULT_SORT)
  const deferredSearch = useDeferredValue(search)

  const { data, isError, isFetching, isPending, isPlaceholderData } = useTransactions({
    filters,
    page,
    pageSize,
    search: deferredSearch,
    sort,
  })

  const total = data?.meta.total
  const isLoading = isPending || isPlaceholderData || (isError && isFetching)

  // One skeleton row for each row the page will have.
  const skeletonCount = total == null ? pageSize : Math.max(1, Math.min(pageSize, total - (page - 1) * pageSize))
  const skeletonRows = Array.from({ length: skeletonCount }, (_, index) => ({ id: `skeleton-${String(index)}` }))

  const onSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const onFiltersChange = (next: FilterValue[]) => {
    setFilters(next)
    setPage(1)
  }

  const onSortChange: NonNullable<TableProps['onSortChange']> = ({ column, direction }) => {
    // The columns' ids are sort keys.
    setSort({ column: column as TransactionSortKey, direction })
    setPage(1)
  }

  const renderEmptyState = () =>
    isError ? (
      <EmptyState title='The transactions could not be loaded' />
    ) : (
      <EmptyState
        body='Try another search or filter.'
        icon={<LucideSearchX />}
        title='No transactions match'
      />
    )

  return (
    <div className='flex min-h-0 flex-1 flex-col gap-4'>
      <div className='flex flex-wrap items-center gap-2 px-6'>
        <TransactionFilters
          onChange={onFiltersChange}
          value={filters}
        />
        <SearchField
          aria-label='Search transactions'
          className='ml-auto w-[10rem]'
          isCollapsible
          onChange={onSearchChange}
          value={search}
        >
          <SearchFieldGroup>
            <Input
              icon={<LucideSearch />}
              isBorderless
              placeholder='Search...'
            />
            <SearchFieldClearButton />
          </SearchFieldGroup>
        </SearchField>
      </div>

      <TableScrollArea
        className='min-h-0 flex-1'
        showShims
      >
        <Table
          aria-busy={isLoading}
          aria-label='Transactions'
          onSortChange={onSortChange}
          sortDescriptor={sort}
        >
          <TableHeader isSticky>
            <Column
              allowsResizing
              allowsSorting
              defaultWidth={200}
              id='created_at'
            >
              Date
            </Column>
            <Column
              allowsResizing
              allowsSorting
              defaultWidth='1fr'
              id='counterparty'
              isRowHeader
            >
              Counterparty
            </Column>
            <Column
              allowsResizing
              allowsSorting
              defaultWidth={128}
              id='type'
            >
              Type
            </Column>
            <Column
              allowsResizing
              allowsSorting
              defaultWidth={128}
              id='state'
            >
              State
            </Column>
            <Column
              alignment='end'
              allowsSorting
              defaultWidth={128}
              id='amount'
            >
              Amount
            </Column>
          </TableHeader>
          {isLoading ? (
            <TableBody items={skeletonRows}>
              {(row) => (
                <Row id={row.id}>
                  <Cell showSkeleton />
                  <Cell showSkeleton />
                  <Cell showSkeleton />
                  <Cell showSkeleton />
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
              renderEmptyState={renderEmptyState}
            >
              {(txn) => (
                <Row
                  href={`/transactions/${txn.id}`}
                  id={txn.id}
                >
                  <Cell className='text-lo-contrast'>{formatDateTime(txn.created_at)}</Cell>
                  <Cell>
                    <div className='flex flex-col'>
                      <div>{txn.counterparty}</div>
                      <div className='text-lo-contrast text-xs'>{txn.reference}</div>
                    </div>
                  </Cell>
                  <Cell>{TRANSACTION_TYPE_LABELS[txn.type]}</Cell>
                  <Cell>
                    <TransactionStateTag state={txn.state} />
                  </Cell>
                  <Cell alignment='end'>{formatMoney(txn.amount, txn.currency, txn.direction)}</Cell>
                </Row>
              )}
            </TableBody>
          )}
        </Table>
      </TableScrollArea>

      <Pagination
        className='mb-4 grid grid-cols-3 px-4'
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        page={page}
        pageSize={pageSize}
        total={total ?? 0}
      >
        <PaginationSummary className='justify-self-start'>{total == null ? 'Loading…' : undefined}</PaginationSummary>
        <div className='flex items-center gap-1 justify-self-center'>
          <PaginationFirst />
          <PaginationPrevious />
          <PaginationPages />
          <PaginationNext />
          <PaginationLast />
        </div>
        <PaginationPageSize
          className='justify-self-end'
          isDisabled={total == null}
          options={PAGE_SIZE_OPTIONS}
        />
      </Pagination>
    </div>
  )
}

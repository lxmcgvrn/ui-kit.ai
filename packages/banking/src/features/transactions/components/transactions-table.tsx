import {
    Cell,
    Column,
    EmptyState,
    FieldGroup,
    type FilterValue,
    Input,
    Pagination,
    Row,
    SearchField,
    SearchFieldClearButton,
    Table,
    TableBody,
    TableHeader,
    type TableProps,
    TableScrollArea,
} from '@ui-kit.ai/components'
import { ArrowRightIcon, SearchIcon, SearchXIcon } from 'lucide-react'
import { useDeferredValue, useMemo, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'

import type { TransactionSort, TransactionSortKey } from '~/types/api'

import { useTransactions } from '~/features/transactions/api/get-transactions'
import { readFilterParams, toFilterParams } from '~/features/transactions/lib/filter-params'
import { formatDay, formatMoney, formatTime } from '~/utils/format'

import { TransactionAmount } from './transaction-amount'
import { TransactionEndpoint } from './transaction-endpoint'
import { TransactionFilters } from './transaction-filters'
import { TransactionReference } from './transaction-reference'
import { isTransactionComplete } from './transaction-state-dot'
import { TransactionStateTag } from './transaction-state-tag'

const DEFAULT_SORT: TransactionSort = { column: 'created_at', direction: 'descending' }

const PAGE_SIZE_OPTIONS = [25, 50, 100]

// Enough rows to scroll on first load.
const DEFAULT_PAGE_SIZE = 25

export function TransactionsTable() {
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState(DEFAULT_SORT)
    const deferredSearch = useDeferredValue(search)
    // Filters live in the URL, so a link can open a filtered view.
    const [searchParams, setSearchParams] = useSearchParams()
    const { search: query } = useLocation()
    const filters = useMemo(() => readFilterParams(searchParams), [searchParams])
    const [pagedQuery, setPagedQuery] = useState(query)

    // New filters, from the menu or a link, start again from the first page.
    if (pagedQuery !== query) {
        setPagedQuery(query)
        setPage(1)
    }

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
    const skeletonCount =
        total == null ? pageSize : Math.max(1, Math.min(pageSize, total - (page - 1) * pageSize))
    const skeletonRows = Array.from({ length: skeletonCount }, (_, index) => ({
        id: `skeleton-${String(index)}`,
    }))

    const onSearchChange = (value: string) => {
        setSearch(value)
        setPage(1)
    }

    const onFiltersChange = (next: FilterValue[]) => {
        setSearchParams(toFilterParams(next))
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
                icon={<SearchXIcon />}
                title='No transactions match'
            />
        )

    return (
        <div className='mt-4 flex min-h-0 flex-1 flex-col gap-4'>
            <div className='flex flex-wrap items-center gap-2 px-6'>
                <TransactionFilters
                    onChange={onFiltersChange}
                    value={filters}
                />
                <SearchField
                    aria-label='Search transactions'
                    className='ml-auto w-48'
                    onChange={onSearchChange}
                    value={search}
                >
                    <FieldGroup>
                        <Input
                            icon={<SearchIcon />}
                            isBorderless
                            placeholder='Search...'
                        />
                        <SearchFieldClearButton />
                    </FieldGroup>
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
                            defaultWidth={152}
                            id='created_at'
                        >
                            Created at
                        </Column>
                        <Column
                            allowsResizing
                            allowsSorting
                            defaultWidth={176}
                            id='external_reference'
                            isRowHeader
                        >
                            Reference
                        </Column>
                        <Column
                            allowsResizing
                            defaultWidth='1fr'
                            id='from'
                        >
                            From
                        </Column>
                        <Column
                            allowsResizing
                            defaultWidth='1fr'
                            id='to'
                        >
                            To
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
                            defaultWidth={160}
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
                                    href={`/transactions/${txn.id}${query}`}
                                    id={txn.id}
                                >
                                    <Cell className='text-lo-contrast whitespace-nowrap tabular-nums'>
                                        {formatDay(txn.created_at)}, {formatTime(txn.created_at)}
                                    </Cell>
                                    <Cell>
                                        <TransactionReference reference={txn.external_reference} />
                                    </Cell>
                                    <Cell>
                                        {/* Pinned to the end, so the name fades before the arrow. */}
                                        <div className='flex items-center gap-2'>
                                            <TransactionEndpoint
                                                endpoint={txn.from}
                                                money={txn.debit}
                                            />
                                            <ArrowRightIcon
                                                aria-hidden
                                                className='text-lo-contrast ms-auto size-4 shrink-0'
                                            />
                                        </div>
                                    </Cell>
                                    <Cell>
                                        <TransactionEndpoint
                                            endpoint={txn.to}
                                            money={txn.credit}
                                        />
                                    </Cell>
                                    <Cell>
                                        <TransactionStateTag
                                            size='sm'
                                            state={txn.state}
                                        />
                                    </Cell>
                                    <Cell alignment='end'>
                                        <TransactionAmount
                                            className='font-medium tabular-nums'
                                            transaction={txn}
                                        />
                                        {txn.kind === 'fx' && isTransactionComplete(txn.state) ? (
                                            <div className='text-hi-contrast text-xs tabular-nums'>
                                                →{' '}
                                                {formatMoney(
                                                    txn.credit.amount,
                                                    txn.credit.currency
                                                )}
                                            </div>
                                        ) : null}
                                    </Cell>
                                </Row>
                            )}
                        </TableBody>
                    )}
                </Table>
            </TableScrollArea>

            <Pagination
                className='mb-4 px-4'
                isLoading={total == null}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
                page={page}
                pageSize={pageSize}
                pageSizeOptions={PAGE_SIZE_OPTIONS}
                total={total ?? 0}
            />
        </div>
    )
}

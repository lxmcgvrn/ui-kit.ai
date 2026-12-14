import type { FilterValue } from '@ui-kit.ai/components'

import { keepPreviousData, useQuery } from '@tanstack/react-query'

import type { Page, Transaction, TransactionSort } from '~/types/api'

import { api } from '~/lib/api-client'

export interface TransactionsQuery {
    filters: FilterValue[]
    page: number
    pageSize: number
    search?: string
    sort: TransactionSort
}

export function useTransactions(query: TransactionsQuery) {
    return useQuery({
        // Keeps the last page while the next loads, so the pager's total holds.
        placeholderData: keepPreviousData,
        queryFn: () => api<Page<Transaction>>(`/transactions?${toSearchParams(query).toString()}`),
        queryKey: ['transactions', query],
    })
}

/** Writes each filter as a comma-separated param, e.g. `state=pending,failed`. */
function toSearchParams({ filters, page, pageSize, search, sort }: TransactionsQuery) {
    const params = new URLSearchParams({
        order: sort.direction === 'ascending' ? 'asc' : 'desc',
        page: page.toString(),
        pageSize: pageSize.toString(),
        sort: sort.column,
    })
    if (search != null && search !== '') params.set('search', search)
    for (const filter of filters) {
        params.set(filter.id, filter.values.join(','))
    }
    return params
}

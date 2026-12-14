import { useQuery } from '@tanstack/react-query'

import type { Transaction } from '~/types/api'

import { api } from '~/lib/api-client'

export function useTransaction(id: string | undefined) {
    return useQuery({
        enabled: id != null,
        queryFn: () => api<Transaction>(`/transactions/${id ?? ''}`),
        queryKey: ['transactions', 'detail', id],
    })
}

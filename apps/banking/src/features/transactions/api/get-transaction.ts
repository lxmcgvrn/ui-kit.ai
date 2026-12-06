import { keepPreviousData, useQuery } from '@tanstack/react-query'

import type { Transaction } from '~/types/api'

import { api } from '~/lib/api-client'

export function useTransaction(id: string | undefined) {
  return useQuery({
    enabled: id != null,
    // Keeps the details on screen while the drawer animates closed.
    placeholderData: keepPreviousData,
    queryFn: () => api<Transaction>(`/transactions/${id ?? ''}`),
    queryKey: ['transactions', 'detail', id],
  })
}

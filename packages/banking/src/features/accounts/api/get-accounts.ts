import { useQuery } from '@tanstack/react-query'

import type { Account } from '~/types/api'

import { api } from '~/lib/api-client'

export function useAccounts() {
    return useQuery({ queryFn: () => api<Account[]>('/accounts'), queryKey: ['accounts'] })
}

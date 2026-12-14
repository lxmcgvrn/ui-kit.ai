import { useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'

import type { Transaction } from '~/types/api'

import { api } from '~/lib/api-client'

/** Pays an account at another bank from one of the customer's accounts. */
export const createTransactionInputSchema = z.object({
    account_id: z.string().min(1, 'Choose an account'),
    /** In minor units. */
    amount: z.number().int().positive('Enter an amount above zero'),
    beneficiary: z.object({
        iban: z.string().trim().min(15, 'Enter an IBAN').max(34),
        name: z.string().trim().min(1, 'Enter who you are paying').max(140),
    }),
    external_reference: z.string().trim().min(1, 'Enter a reference').max(140),
})

export type CreateTransactionInput = z.infer<typeof createTransactionInputSchema>

export function useCreateTransaction() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (input: CreateTransactionInput) =>
            api<Transaction>('/transactions', { body: JSON.stringify(input), method: 'POST' }),
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['transactions'] }),
                queryClient.invalidateQueries({ queryKey: ['accounts'] }),
            ])
        },
    })
}

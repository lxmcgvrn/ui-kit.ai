import type { Transaction } from '~/types/api'

import { getFlow } from '~/features/transactions/lib/get-flow'
import { formatMoney } from '~/utils/format'

import { isTransactionComplete } from './transaction-state-dot'

interface TransactionAmountProps {
    className?: string
    transaction: Pick<Transaction, 'debit' | 'kind' | 'state'>
}

/** What left the sender, signed in or out. Low contrast until it completes. */
export function TransactionAmount({ className, transaction }: TransactionAmountProps) {
    const { debit, kind } = transaction
    const flow = getFlow(kind)

    return (
        <span className={toAmountClassName(transaction, className)}>
            {formatMoney(debit.amount, debit.currency, flow)}
        </span>
    )
}

/** Low contrast until the money moves, then any classes passed in. */
function toAmountClassName(transaction: Pick<Transaction, 'state'>, className: string | undefined) {
    return [toAmountColor(transaction), className].filter(Boolean).join(' ')
}

function toAmountColor({ state }: Pick<Transaction, 'state'>) {
    return isTransactionComplete(state) ? 'text-hi-contrast' : 'text-lo-contrast'
}

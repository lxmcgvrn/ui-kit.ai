import type { Transaction } from '~/types/api'

import { getFlow } from '~/features/transactions/lib/get-flow'
import { formatMoney } from '~/utils/format'

import { isTransactionComplete } from './transaction-state-dot'

interface TransactionAmountProps {
  className?: string
  transaction: Pick<Transaction, 'debit' | 'kind' | 'state'>
}

/** What left the sender, signed as money in or out. Grey until it completes. */
export function TransactionAmount({ className, transaction }: TransactionAmountProps) {
  const { debit, kind } = transaction
  const flow = getFlow(kind)

  return <span className={toAmountClassName(transaction, className)}>{formatMoney(debit.amount, debit.currency, flow)}</span>
}

/** Grey while pending or failed, green for money in, then any classes passed in. */
function toAmountClassName(transaction: Pick<Transaction, 'kind' | 'state'>, className: string | undefined) {
  return [toAmountColor(transaction), className].filter(Boolean).join(' ')
}

function toAmountColor({ kind, state }: Pick<Transaction, 'kind' | 'state'>) {
  if (!isTransactionComplete(state)) return 'text-placeholder'
  return getFlow(kind) === 'in' ? 'success text-lo-contrast' : undefined
}

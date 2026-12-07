import { Tag, type TagProps } from '@ui-kit.ai/components'

import type { TransactionState, TransactionType } from '~/types/api'

import { TransactionStateIcon } from './transaction-state-icon'

export const TRANSACTION_STATE_LABELS: Record<TransactionState, string> = {
  completed: 'Completed',
  failed: 'Failed',
  pending: 'Pending',
}

export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  card: 'Card',
  direct_debit: 'Direct debit',
  exchange: 'Exchange',
  transfer: 'Transfer',
}

const STATE_INTENTS: Record<TransactionState, TagProps['intent']> = {
  completed: 'success',
  failed: 'error',
  pending: 'warning',
}

export function TransactionStateTag({ state }: { state: TransactionState }) {
  return (
    <Tag
      intent={STATE_INTENTS[state]}
      slotLeft={<TransactionStateIcon state={state} />}
      variant='tinted'
    >
      {TRANSACTION_STATE_LABELS[state]}
    </Tag>
  )
}

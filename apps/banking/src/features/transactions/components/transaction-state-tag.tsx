import { Tag } from '@ui-kit.ai/components'

import type { TransactionKind, TransactionState } from '~/types/api'

import { TRANSACTION_STATE_INTENTS, TransactionStateDot } from './transaction-state-dot'

export const TRANSACTION_STATE_LABELS: Record<TransactionState, string> = {
  booked: 'Booked',
  created: 'Created',
  executed: 'Executed',
  failed: 'Failed',
  held: 'Held',
  settled: 'Settled',
  submitted: 'Submitted',
}

export const TRANSACTION_KIND_LABELS: Record<TransactionKind, string> = {
  fx: 'Conversion',
  internal: 'Internal',
  pay_in: 'Payment in',
  pay_out: 'Payment out',
  return: 'Returned',
}

/** An outlined pill in the state's color, led by its dot. */
export function TransactionStateTag({ state }: { state: TransactionState }) {
  return (
    <Tag
      intent={TRANSACTION_STATE_INTENTS[state]}
      slotLeft={<TransactionStateDot state={state} />}
    >
      {TRANSACTION_STATE_LABELS[state]}
    </Tag>
  )
}

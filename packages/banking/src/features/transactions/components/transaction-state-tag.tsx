import { Tag, type TagProps } from '@ui-kit.ai/components'

import type { TransactionKind, TransactionState } from '~/types/api'

import { TransactionStateDot } from './transaction-state-dot'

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

interface TransactionStateTagProps {
    size?: TagProps['size']
    state: TransactionState
}

/** A neutral pill led by a dot in the state's color. */
export function TransactionStateTag({ size, state }: TransactionStateTagProps) {
    return (
        <Tag
            size={size}
            slotLeft={<TransactionStateDot state={state} />}
        >
            {TRANSACTION_STATE_LABELS[state]}
        </Tag>
    )
}

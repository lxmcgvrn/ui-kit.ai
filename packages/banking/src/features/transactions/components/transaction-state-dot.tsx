import type { ComponentProps } from 'react'

import type { TransactionState } from '~/types/api'

/** Color marks what needs attention: waiting warns, failure errors. */
export const TRANSACTION_STATE_INTENTS: Record<TransactionState, 'error' | 'warning' | undefined> =
    {
        booked: 'warning',
        created: 'warning',
        executed: undefined,
        failed: 'error',
        held: 'warning',
        settled: undefined,
        submitted: 'warning',
    }

interface TransactionStateDotProps extends ComponentProps<'div'> {
    state: TransactionState
}

/** Whether the money has moved, so a settled or executed transaction. */
export function isTransactionComplete(state: TransactionState) {
    return state === 'executed' || state === 'settled'
}

/** A dot in the state's color, centered in an icon-sized box. Passes the rest on. */
export function TransactionStateDot({ className, state, ...props }: TransactionStateDotProps) {
    return (
        <div
            {...props}
            aria-hidden
            className={toBoxClassName(className)}
        >
            <div className={toDotClassName(state)} />
        </div>
    )
}

/** Sized like a slot icon, so a tag sits the dot concentric with its end. */
function toBoxClassName(className: string | undefined) {
    const base = 'flex size-3.5 shrink-0 items-center justify-center'
    return className == null ? base : `${base} ${className}`
}

function toDotClassName(state: TransactionState) {
    const intent = TRANSACTION_STATE_INTENTS[state]
    const color = intent == null ? 'text-placeholder' : `${intent} text-lo-contrast`
    return `${color} size-2 rounded-full bg-current`
}

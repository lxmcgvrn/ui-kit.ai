import type { ComponentProps } from 'react'

import type { TransactionState } from '~/types/api'

/** Color marks what needs attention: yellow waits, red failed. */
const STATE_COLORS: Record<TransactionState, string> = {
  booked: 'bg-yellow-11',
  created: 'bg-yellow-11',
  executed: 'bg-neutral-10',
  failed: 'bg-red-11',
  held: 'bg-yellow-11',
  settled: 'bg-neutral-10',
  submitted: 'bg-yellow-11',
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
      <div className={`${STATE_COLORS[state]} size-2 rounded-full`} />
    </div>
  )
}

/** Sized like a slot icon, so a tag sits the dot concentric with its end. */
function toBoxClassName(className: string | undefined) {
  const base = 'flex size-3.5 shrink-0 items-center justify-center'
  return className == null ? base : `${base} ${className}`
}

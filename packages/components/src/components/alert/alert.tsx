import { LucideInfo } from 'lucide-react'
import { tv } from 'tailwind-variants'

import type { ActionNodes } from './lib/action-nodes'

import { renderSlot } from '../../lib/types/slotted-node'
import { renderActionNodes } from './lib/action-nodes'

export interface AlertProps {
  /** Action nodes (e.g. buttons) rendered at the end of the alert. */
  actions?: ActionNodes
  className?: string

  /** A decorative node rendered before the alert text. */
  icon?: React.JSX.Element

  /** Colors the alert for what it reports. Neutral by default. */
  intent?: 'error' | 'success' | 'warning'

  /** The message shown to the user. */
  text: string
}

/** A message surfaced to the user, announced via the ARIA `alert` role. */
export function Alert({ actions, className, icon = <LucideInfo />, intent, text }: AlertProps) {
  return (
    <div className={alertStyles({ className, intent })}>
      {renderSlot(icon, {
        'aria-hidden': true,
        className: 'size-4 shrink-0',
        role: 'img',
      })}
      {/* Not a heading: an alert can precede the H1 and break order. */}
      <span
        className='text-sm font-medium'
        role='alert'
      >
        {text}
      </span>
      {renderActionNodes({
        actions,
        className: 'ml-auto',
      })}
    </div>
  )
}
Alert.displayName = 'Alert'

const alertStyles = tv({
  base: 'border-neutral-a4 bg-neutral-4 text-neutral-11 flex w-full items-center gap-3 rounded-lg border p-2 pl-3 shadow-xs',
  variants: {
    intent: {
      error: 'border-red-a4 bg-red-4 text-red-11',
      success: 'border-green-a4 bg-green-4 text-green-11',
      warning: 'border-yellow-a4 bg-yellow-4 text-yellow-11',
    },
  },
})

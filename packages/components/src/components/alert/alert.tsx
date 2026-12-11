import { LucideInfo } from 'lucide-react'
import { twMerge } from 'tailwind-merge'

import type { ActionNodes } from './lib/action-nodes'

import { type Intent, intentClass } from '../../lib/types/intent'
import { renderSlot } from '../../lib/types/slotted-node'
import { renderActionNodes } from './lib/action-nodes'

export interface AlertProps {
  /** Action nodes (e.g. buttons) rendered at the end of the alert. */
  actions?: ActionNodes
  className?: string

  /** A decorative node rendered before the alert text. */
  icon?: React.JSX.Element

  /** Convey semantic meaning with color. */
  intent?: Intent

  /** The message shown to the user. */
  text: string
}

/** A message surfaced to the user, announced via the ARIA `alert` role. */
export function Alert({ actions, className, icon = <LucideInfo />, intent, text }: AlertProps) {
  return (
    <div
      className={twMerge(
        'border-accent-a4 bg-accent-4 text-accent-11 flex w-full items-center gap-3 rounded-lg border p-2 pl-3 shadow-xs',
        intentClass(intent),
        className
      )}
    >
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

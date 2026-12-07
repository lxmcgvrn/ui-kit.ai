import { LucideCircleCheck, LucideCircleDashed, LucideCircleX, type LucideProps } from 'lucide-react'

import type { Transaction } from '~/types/api'

interface TransactionStateIconProps extends LucideProps {
  state: Transaction['state']
}

/** The state's icon, in its color. Passes the rest, such as a slot's, to the icon. */
export function TransactionStateIcon({ className, state, ...props }: TransactionStateIconProps) {
  switch (state) {
    case 'completed':
      return (
        <LucideCircleCheck
          {...props}
          className={toIconClassName('success', className)}
        />
      )
    case 'failed':
      return (
        <LucideCircleX
          {...props}
          className={toIconClassName('error', className)}
        />
      )
    case 'pending':
      return (
        <LucideCircleDashed
          {...props}
          className={toIconClassName('warning', className)}
        />
      )
    default:
      return state satisfies never
  }
}

/** The intent's high-contrast text color, then any classes passed in. */
function toIconClassName(intent: 'error' | 'success' | 'warning', className: string | undefined) {
  return [intent, 'text-hi-contrast', className].filter(Boolean).join(' ')
}

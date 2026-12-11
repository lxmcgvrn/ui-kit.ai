'use client'

import { Tag } from '@ui-kit.ai/components'
import { LucideCircleAlert, LucideCircleCheck, LucideCircleDashed, LucideClock, LucideSend } from 'lucide-react'

const INVOICES = [
  { icon: <LucideCircleDashed />, intent: undefined, status: 'Draft' },
  { icon: <LucideSend />, intent: 'info', status: 'Sent' },
  { icon: <LucideCircleCheck />, intent: 'success', status: 'Paid' },
  { icon: <LucideClock />, intent: 'warning', status: 'Due soon' },
  { icon: <LucideCircleAlert />, intent: 'error', status: 'Overdue' },
] as const

export default function TagIntents() {
  return (
    <div className='flex flex-wrap gap-1.5'>
      {INVOICES.map((invoice) => (
        <Tag
          intent={invoice.intent}
          key={invoice.status}
          slotLeft={invoice.icon}
        >
          {invoice.status}
        </Tag>
      ))}
    </div>
  )
}

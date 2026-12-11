'use client'

import { Tag } from '@ui-kit.ai/components'
import { LucideCircleAlert, LucideCircleCheck, LucideCircleDashed, LucideClock } from 'lucide-react'

const INVOICES = [
  { icon: <LucideCircleDashed />, status: 'Draft' },
  { icon: <LucideCircleCheck className='text-green-11' />, status: 'Paid' },
  { icon: <LucideClock className='text-yellow-11' />, status: 'Due soon' },
  { icon: <LucideCircleAlert className='text-red-11' />, status: 'Overdue' },
]

export default function TagStatus() {
  return (
    <div className='flex flex-wrap gap-1.5'>
      {INVOICES.map((invoice) => (
        <Tag
          key={invoice.status}
          slotLeft={invoice.icon}
        >
          {invoice.status}
        </Tag>
      ))}
    </div>
  )
}

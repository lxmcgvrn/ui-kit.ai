'use client'

import { Tag } from '@ui-kit.ai/components'
import { LucidePaperclip } from 'lucide-react'

export default function TagSlotLeft() {
  return <Tag slotLeft={<LucidePaperclip />}>3 receipts</Tag>
}

'use client'

import { FilterGroup, FilterGroupItem, FilterMenu, type FilterValue } from '@ui-kit.ai/components'
import { LucideCalendarClock, LucideFlag, LucideRepeat, LucideSignal, LucideSignalHigh, LucideSignalLow, LucideZap } from 'lucide-react'
import { useState } from 'react'

const URGENT_WORK: FilterValue[] = [
  { id: 'priority', values: ['urgent', 'high'] },
  { id: 'cycle', values: ['current'] },
]

export default function FilterMenuApplied() {
  const [value, setValue] = useState(URGENT_WORK)

  return (
    <div className='flex flex-wrap items-center gap-2'>
      <FilterMenu
        onChange={setValue}
        value={value}
      >
        <FilterGroup
          icon={<LucideFlag />}
          id='priority'
          textValue='Priority'
        >
          <FilterGroupItem
            icon={<LucideZap />}
            id='urgent'
          >
            Urgent
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucideSignalHigh />}
            id='high'
          >
            High
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucideSignal />}
            id='medium'
          >
            Medium
          </FilterGroupItem>
          <FilterGroupItem
            icon={<LucideSignalLow />}
            id='low'
          >
            Low
          </FilterGroupItem>
        </FilterGroup>
        <FilterGroup
          icon={<LucideRepeat />}
          id='cycle'
          textValue='Cycle'
        >
          <FilterGroupItem
            description='Ends Friday'
            icon={<LucideCalendarClock />}
            id='current'
          >
            Current cycle
          </FilterGroupItem>
          <FilterGroupItem
            description='Starts Monday'
            icon={<LucideCalendarClock />}
            id='next'
          >
            Next cycle
          </FilterGroupItem>
        </FilterGroup>
      </FilterMenu>
    </div>
  )
}

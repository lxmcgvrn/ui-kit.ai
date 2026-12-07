import { FilterGroup, FilterGroupItem, FilterMenu, type FilterValue } from '@ui-kit.ai/components'
import { LucideArrowDownLeft, LucideArrowLeftRight, LucideArrowUpRight, LucideCoins, LucideUndo2 } from 'lucide-react'
import { useState } from 'react'

import type { TransactionDatePreset, TransactionDateRange, TransactionKind, TransactionState } from '~/types/api'

import { formatDateRange } from '~/utils/format'

import { TransactionDateRangeDialog } from './transaction-date-range-dialog'
import { TransactionStateDot } from './transaction-state-dot'
import { TRANSACTION_KIND_LABELS, TRANSACTION_STATE_LABELS } from './transaction-state-tag'

const DATE_PRESET_LABELS: Record<TransactionDatePreset, string> = {
  'last-30-days': 'Last 30 days',
  'last-7-days': 'Last 7 days',
  'last-90-days': 'Last 90 days',
  'last-day': 'Last day',
  'last-hour': 'Last hour',
}

const DATE_PRESETS: TransactionDatePreset[] = ['last-hour', 'last-day', 'last-7-days', 'last-30-days', 'last-90-days']

// Waiting, then done, then failed.
const STATES: TransactionState[] = ['created', 'submitted', 'held', 'booked', 'executed', 'settled', 'failed']

const KIND_ICONS: Record<TransactionKind, React.ReactNode> = {
  fx: <LucideCoins />,
  internal: <LucideArrowLeftRight />,
  pay_in: <LucideArrowDownLeft />,
  pay_out: <LucideArrowUpRight />,
  return: <LucideUndo2 />,
}

// Money in, money out, then money that stays with the customer.
const KINDS: TransactionKind[] = ['pay_in', 'return', 'pay_out', 'internal', 'fx']

interface TransactionFiltersProps {
  onChange: (value: FilterValue[]) => void
  value: FilterValue[]
}

/** Filters transactions by state, type and date, which can be a custom range. */
export function TransactionFilters({ onChange, value }: TransactionFiltersProps) {
  const [isDateDialogOpen, setIsDateDialogOpen] = useState(false)
  const range = parseDateRangeId(value.find((filter) => filter.id === 'date')?.values[0])

  const openDateDialog = () => {
    setIsDateDialogOpen(true)
  }

  const applyDateRange = (next: TransactionDateRange) => {
    const date: FilterValue = { id: 'date', values: [toDateRangeId(next)] }
    onChange([...value.filter((filter) => filter.id !== 'date'), date])
  }

  return (
    <>
      <FilterMenu
        onChange={onChange}
        value={value}
      >
        <FilterGroup
          id='state'
          textValue='State'
        >
          {STATES.map((state) => (
            <FilterGroupItem
              icon={<TransactionStateDot state={state} />}
              id={state}
              key={state}
            >
              {TRANSACTION_STATE_LABELS[state]}
            </FilterGroupItem>
          ))}
        </FilterGroup>
        <FilterGroup
          id='kind'
          textValue='Type'
        >
          {KINDS.map((kind) => (
            <FilterGroupItem
              icon={KIND_ICONS[kind]}
              id={kind}
              key={kind}
            >
              {TRANSACTION_KIND_LABELS[kind]}
            </FilterGroupItem>
          ))}
        </FilterGroup>
        <FilterGroup
          id='date'
          selectionMode='single'
          textValue='Date'
        >
          {DATE_PRESETS.map((preset) => (
            <FilterGroupItem
              id={preset}
              key={preset}
            >
              {DATE_PRESET_LABELS[preset]}
            </FilterGroupItem>
          ))}
          <FilterGroupItem
            id={range == null ? 'custom' : toDateRangeId(range)}
            onAction={openDateDialog}
            textValue={range == null ? 'Custom range' : formatDateRange(range)}
          >
            Custom range…
          </FilterGroupItem>
        </FilterGroup>
      </FilterMenu>
      <TransactionDateRangeDialog
        isOpen={isDateDialogOpen}
        onApply={applyDateRange}
        onOpenChange={setIsDateDialogOpen}
        range={range}
      />
    </>
  )
}

/** Reads a custom range back from its filter value, `start..end`. */
function parseDateRangeId(id: string | undefined): null | TransactionDateRange {
  const [start, end] = id?.split('..') ?? []
  return start == null || end == null ? null : { end, start }
}

/** Writes a custom range as one filter value, which the API reads as is. */
function toDateRangeId({ end, start }: TransactionDateRange) {
  return `${start}..${end}`
}

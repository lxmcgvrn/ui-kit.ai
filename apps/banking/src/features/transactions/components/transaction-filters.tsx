import { FilterGroup, FilterGroupItem, FilterMenu, type FilterValue } from '@ui-kit.ai/components'
import { LucideArrowLeftRight, LucideCoins, LucideCreditCard, LucideRepeat } from 'lucide-react'

import type { TransactionDateRange } from '~/types/api'

import { TransactionStateIcon } from './transaction-state-icon'
import { TRANSACTION_STATE_LABELS, TRANSACTION_TYPE_LABELS } from './transaction-state-tag'

const DATE_RANGE_LABELS: Record<TransactionDateRange, string> = {
  'last-30-days': 'Last 30 days',
  'last-7-days': 'Last 7 days',
  'last-90-days': 'Last 90 days',
}

interface TransactionFiltersProps {
  onChange: (value: FilterValue[]) => void
  value: FilterValue[]
}

/** Filters transactions by state, type and date. */
export function TransactionFilters({ onChange, value }: TransactionFiltersProps) {
  return (
    <FilterMenu
      onChange={onChange}
      value={value}
    >
      <FilterGroup
        id='state'
        textValue='State'
      >
        <FilterGroupItem
          icon={<TransactionStateIcon state='pending' />}
          id='pending'
        >
          {TRANSACTION_STATE_LABELS.pending}
        </FilterGroupItem>
        <FilterGroupItem
          icon={<TransactionStateIcon state='completed' />}
          id='completed'
        >
          {TRANSACTION_STATE_LABELS.completed}
        </FilterGroupItem>
        <FilterGroupItem
          icon={<TransactionStateIcon state='failed' />}
          id='failed'
        >
          {TRANSACTION_STATE_LABELS.failed}
        </FilterGroupItem>
      </FilterGroup>
      <FilterGroup
        id='type'
        textValue='Type'
      >
        <FilterGroupItem
          icon={<LucideCreditCard />}
          id='card'
        >
          {TRANSACTION_TYPE_LABELS.card}
        </FilterGroupItem>
        <FilterGroupItem
          icon={<LucideArrowLeftRight />}
          id='transfer'
        >
          {TRANSACTION_TYPE_LABELS.transfer}
        </FilterGroupItem>
        <FilterGroupItem
          icon={<LucideRepeat />}
          id='direct_debit'
        >
          {TRANSACTION_TYPE_LABELS.direct_debit}
        </FilterGroupItem>
        <FilterGroupItem
          icon={<LucideCoins />}
          id='exchange'
        >
          {TRANSACTION_TYPE_LABELS.exchange}
        </FilterGroupItem>
      </FilterGroup>
      <FilterGroup
        id='date'
        selectionMode='single'
        textValue='Date'
      >
        <FilterGroupItem id='last-7-days'>{DATE_RANGE_LABELS['last-7-days']}</FilterGroupItem>
        <FilterGroupItem id='last-30-days'>{DATE_RANGE_LABELS['last-30-days']}</FilterGroupItem>
        <FilterGroupItem id='last-90-days'>{DATE_RANGE_LABELS['last-90-days']}</FilterGroupItem>
      </FilterGroup>
    </FilterMenu>
  )
}

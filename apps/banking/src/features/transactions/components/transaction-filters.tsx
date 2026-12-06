import { FilterGroup, FilterGroupItem, FilterMenu, type FilterValue } from '@ui-kit.ai/components'
import {
  LucideArrowLeftRight,
  LucideCircleCheck,
  LucideCircleDashed,
  LucideCircleDot,
  LucideCircleX,
  LucideCoins,
  LucideCreditCard,
  LucideRepeat,
  LucideShapes,
} from 'lucide-react'

import { TRANSACTION_STATE_LABELS, TRANSACTION_TYPE_LABELS } from './transaction-state-tag'

interface TransactionFiltersProps {
  onChange: (value: FilterValue[]) => void
  value: FilterValue[]
}

/** Filters transactions by state and type. */
export function TransactionFilters({ onChange, value }: TransactionFiltersProps) {
  return (
    <FilterMenu
      onChange={onChange}
      value={value}
    >
      <FilterGroup
        icon={<LucideCircleDot />}
        id='state'
        textValue='State'
      >
        <FilterGroupItem
          icon={<LucideCircleDashed />}
          id='pending'
        >
          {TRANSACTION_STATE_LABELS.pending}
        </FilterGroupItem>
        <FilterGroupItem
          icon={<LucideCircleCheck />}
          id='completed'
        >
          {TRANSACTION_STATE_LABELS.completed}
        </FilterGroupItem>
        <FilterGroupItem
          icon={<LucideCircleX />}
          id='failed'
        >
          {TRANSACTION_STATE_LABELS.failed}
        </FilterGroupItem>
      </FilterGroup>
      <FilterGroup
        icon={<LucideShapes />}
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
    </FilterMenu>
  )
}

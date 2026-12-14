import { type FilterGroupSchema, FilterMenu, type FilterValue } from '@ui-kit.ai/components'
import {
    ArrowDownLeftIcon,
    ArrowLeftRightIcon,
    ArrowUpRightIcon,
    CoinsIcon,
    Undo2Icon,
} from 'lucide-react'
import { type ReactNode, useState } from 'react'

import type {
    TransactionDatePreset,
    TransactionDateRange,
    TransactionKind,
    TransactionState,
} from '~/types/api'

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

const DATE_PRESETS: TransactionDatePreset[] = [
    'last-hour',
    'last-day',
    'last-7-days',
    'last-30-days',
    'last-90-days',
]

// Waiting, then done, then failed.
const STATES: TransactionState[] = [
    'created',
    'submitted',
    'held',
    'booked',
    'executed',
    'settled',
    'failed',
]

const KIND_ICONS: Record<TransactionKind, ReactNode> = {
    fx: <CoinsIcon />,
    internal: <ArrowLeftRightIcon />,
    pay_in: <ArrowDownLeftIcon />,
    pay_out: <ArrowUpRightIcon />,
    return: <Undo2Icon />,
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

    const groups: FilterGroupSchema[] = [
        {
            id: 'state',
            items: STATES.map((state) => ({
                icon: <TransactionStateDot state={state} />,
                id: state,
                textValue: TRANSACTION_STATE_LABELS[state],
            })),
            textValue: 'State',
        },
        {
            id: 'kind',
            items: KINDS.map((kind) => ({
                icon: KIND_ICONS[kind],
                id: kind,
                textValue: TRANSACTION_KIND_LABELS[kind],
            })),
            textValue: 'Type',
        },
        {
            id: 'date',
            items: [
                ...DATE_PRESETS.map((preset) => ({
                    id: preset,
                    textValue: DATE_PRESET_LABELS[preset],
                })),
                {
                    children: 'Custom range…',
                    id: range == null ? 'custom' : toDateRangeId(range),
                    onAction: openDateDialog,
                    textValue: range == null ? 'Custom range' : formatDateRange(range),
                },
            ],
            selectionMode: 'single',
            textValue: 'Date',
        },
    ]

    return (
        <>
            <FilterMenu
                items={groups}
                onChange={onChange}
                value={value}
            />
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

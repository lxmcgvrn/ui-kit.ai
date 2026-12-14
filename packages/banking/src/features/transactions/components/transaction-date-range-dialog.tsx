import { type DateValue, parseDate } from '@internationalized/date'
import {
    Button,
    DateRangePicker,
    DateRangePickerInput,
    type DateRangePickerProps,
    Dialog,
    DialogCloseButton,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogModal,
    DialogModalOverlay,
    DialogTitle,
    Label,
} from '@ui-kit.ai/components'
import { useState } from 'react'

import type { TransactionDateRange } from '~/types/api'

interface DateRangeFormProps {
    onApply: (range: TransactionDateRange) => void
    range: null | TransactionDateRange
}

type PickerValue = DateRangePickerProps<DateValue>['value']

interface TransactionDateRangeDialogProps {
    isOpen: boolean
    onApply: (range: TransactionDateRange) => void
    onOpenChange: (isOpen: boolean) => void
    /** The range that applies now, which the picker starts on. */
    range: null | TransactionDateRange
}

/** Asks for the first and last day of a custom date filter. */
export function TransactionDateRangeDialog({
    isOpen,
    onApply,
    onOpenChange,
    range,
}: TransactionDateRangeDialogProps) {
    const apply = (next: TransactionDateRange) => {
        onApply(next)
        onOpenChange(false)
    }

    return (
        <DialogModalOverlay
            isOpen={isOpen}
            onOpenChange={onOpenChange}
        >
            <DialogModal>
                <Dialog width='sm'>
                    <DateRangeForm
                        onApply={apply}
                        range={range}
                    />
                </Dialog>
            </DialogModal>
        </DialogModalOverlay>
    )
}

function DateRangeForm({ onApply, range }: DateRangeFormProps) {
    const [value, setValue] = useState<PickerValue>(() =>
        range == null ? null : { end: parseDate(range.end), start: parseDate(range.start) }
    )

    const apply = () => {
        if (value != null) onApply({ end: value.end.toString(), start: value.start.toString() })
    }

    return (
        <>
            <DialogHeader>
                <DialogTitle>Custom range</DialogTitle>
                <DialogCloseButton />
            </DialogHeader>
            <DialogContent>
                <DateRangePicker
                    onChange={setValue}
                    value={value}
                >
                    <Label>Created between</Label>
                    <DateRangePickerInput />
                </DateRangePicker>
            </DialogContent>
            <DialogFooter>
                <Button
                    className='ml-auto'
                    slot='close'
                    variant='secondary'
                >
                    Cancel
                </Button>
                <Button
                    isDisabled={value == null}
                    onPress={apply}
                >
                    Apply
                </Button>
            </DialogFooter>
        </>
    )
}

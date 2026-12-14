import type { DateValue } from 'react-aria-components'

import { parseDate } from '@internationalized/date'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, expect, it, vi } from 'vitest'

import {
    DateRangePicker,
    DateRangePickerInput,
    type DateRangePickerProps,
} from '../date-range-picker'
import { Label } from '../label'

afterEach(cleanup)

/** Matches a day cell by its own date, ignoring any range or status text. */
const day = (monthAndDay: string) => new RegExp(`day, ${monthAndDay}, 2026( selected)?(, [^,]+)?$`)

const segmentText = () => screen.getAllByRole('spinbutton').map((segment) => segment.textContent)

it('renders the start and end inputs by default', () => {
    render(<DateRangePicker aria-label='Trip dates' />)

    expect(screen.getByRole('group', { name: 'Trip dates' })).toBeInTheDocument()
    expect(screen.getAllByRole('spinbutton')).toHaveLength(6)
})

it('accepts a typed range', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
        <DateRangePicker onChange={onChange}>
            <Label>Trip dates</Label>
            <DateRangePickerInput />
        </DateRangePicker>
    )

    await user.click(screen.getAllByRole('spinbutton')[0] as HTMLElement)
    await user.keyboard('06102026')
    await user.keyboard('06142026')

    expect(onChange).toHaveBeenLastCalledWith({
        end: parseDate('2026-06-14'),
        start: parseDate('2026-06-10'),
    })
})

it('reaches the calendar button with Tab', async () => {
    const user = userEvent.setup()
    render(<DateRangePicker aria-label='Trip dates' />)

    await user.click(screen.getAllByRole('spinbutton').at(-1) as HTMLElement)
    await user.tab()

    expect(screen.getByRole('button')).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
})

it('picks a range from the calendar', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
        <DateRangePicker
            defaultValue={{ end: parseDate('2026-06-03'), start: parseDate('2026-06-01') }}
            onChange={onChange}
        >
            <Label>Trip dates</Label>
            <DateRangePickerInput />
        </DateRangePicker>
    )

    await user.click(screen.getByRole('button', { name: /Calendar/ }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: day('June 10') }))
    await user.click(screen.getByRole('button', { name: day('June 14') }))

    expect(onChange).toHaveBeenCalledWith({
        end: parseDate('2026-06-14'),
        start: parseDate('2026-06-10'),
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
})

function ControlledDateRangePicker({ onChange }: { onChange: (value: unknown) => void }) {
    const [value, setValue] = useState<DateRangePickerProps<DateValue>['value']>({
        end: parseDate('2026-06-03'),
        start: parseDate('2026-06-01'),
    })

    return (
        <DateRangePicker
            onChange={(next) => {
                setValue(next)
                onChange(next)
            }}
            value={value}
        >
            <Label>Trip dates</Label>
            <DateRangePickerInput />
        </DateRangePicker>
    )
}
ControlledDateRangePicker.displayName = 'ControlledDateRangePicker'

it('shows a controlled value and reports changes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<ControlledDateRangePicker onChange={onChange} />)

    expect(segmentText()).toEqual(['6', '1', '2026', '6', '3', '2026'])

    await user.click(screen.getByRole('button', { name: /Calendar/ }))
    await user.click(screen.getByRole('button', { name: day('June 10') }))
    await user.click(screen.getByRole('button', { name: day('June 14') }))

    expect(onChange).toHaveBeenCalledWith({
        end: parseDate('2026-06-14'),
        start: parseDate('2026-06-10'),
    })
    await waitFor(() => expect(segmentText()).toEqual(['6', '10', '2026', '6', '14', '2026']))
})

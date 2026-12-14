import { parseDate } from '@internationalized/date'
import { cleanup, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'

import { RangeCalendar } from '../range-calendar'

afterEach(cleanup)

/** Matches a day cell by its own date, ignoring any range or status text. */
const day = (monthAndDay: string) => new RegExp(`day, ${monthAndDay}, 2026( selected)?(, [^,]+)?$`)

/** The visible header button; the grid also renders a hidden copy. */
const headerButton = (name: string) => screen.getAllByRole('button', { name })[0] as HTMLElement

it('selects a range from two clicked days', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    const { getByRole } = render(
        <RangeCalendar
            aria-label='Trip dates'
            defaultFocusedValue={parseDate('2026-06-01')}
            onChange={onChange}
        />
    )

    expect(getByRole('heading')).toHaveTextContent('June 2026')

    await user.click(getByRole('button', { name: day('June 10') }))
    await user.click(getByRole('button', { name: day('June 14') }))

    expect(onChange).toHaveBeenCalledWith({
        end: parseDate('2026-06-14'),
        start: parseDate('2026-06-10'),
    })
})

it('marks the start and end of the selected range', () => {
    const { getByRole } = render(
        <RangeCalendar
            aria-label='Trip dates'
            value={{ end: parseDate('2026-06-14'), start: parseDate('2026-06-10') }}
        />
    )

    expect(getByRole('button', { name: day('June 10') })).toHaveAttribute('data-selection-start')
    expect(getByRole('button', { name: day('June 12') })).toHaveAttribute('data-selected')
    expect(getByRole('button', { name: day('June 14') })).toHaveAttribute('data-selection-end')
})

it('moves between months with the header buttons', async () => {
    const user = userEvent.setup()

    const { getByRole } = render(
        <RangeCalendar
            aria-label='Trip dates'
            defaultFocusedValue={parseDate('2026-06-01')}
        />
    )

    await user.click(headerButton('Next'))
    expect(getByRole('heading')).toHaveTextContent('July 2026')

    await user.click(headerButton('Previous'))
    await user.click(headerButton('Previous'))
    expect(getByRole('heading')).toHaveTextContent('May 2026')
})

it('disables days outside the allowed range', () => {
    const { getByRole } = render(
        <RangeCalendar
            aria-label='Trip dates'
            defaultFocusedValue={parseDate('2026-06-01')}
            minValue={parseDate('2026-06-05')}
        />
    )

    expect(getByRole('button', { name: day('June 4') })).toHaveAttribute('aria-disabled', 'true')
    expect(getByRole('button', { name: day('June 5') })).not.toHaveAttribute('aria-disabled')
})

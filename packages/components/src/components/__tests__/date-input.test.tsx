import { parseDate } from '@internationalized/date'
import { cleanup, render } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { DateField } from 'react-aria-components'
import { afterEach, expect, it, vi } from 'vitest'

import { DateInput } from '../date-input'
import { Label } from '../label'

afterEach(cleanup)

it('edits a date segment by segment', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    const { getAllByRole } = render(
        <DateField onChange={onChange}>
            <Label>Date of birth</Label>
            <DateInput />
        </DateField>
    )

    const [month] = getAllByRole('spinbutton')
    await user.click(month as HTMLElement)
    await user.keyboard('06101990')

    expect(onChange).toHaveBeenLastCalledWith(parseDate('1990-06-10'))
})

it('shows the value as segments', () => {
    const { getAllByRole } = render(
        <DateField
            aria-label='Date of birth'
            defaultValue={parseDate('1990-06-10')}
        >
            <DateInput />
        </DateField>
    )

    expect(getAllByRole('spinbutton').map((segment) => segment.textContent)).toEqual([
        '6',
        '10',
        '1990',
    ])
})

import { render } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { CheckboxButton, CheckboxField } from '../checkbox'
import { Description } from '../description'

it('toggles when `CheckboxButton` is clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    const { getByRole, getByText } = render(
        <CheckboxField onChange={onChange}>
            <CheckboxButton>Email</CheckboxButton>
        </CheckboxField>
    )

    await user.click(getByText('Email'))
    expect(onChange).toHaveBeenCalledWith(true)
    expect(getByRole('checkbox', { name: 'Email' })).toBeChecked()
})

it('describes the checkbox with a `Description` in the field', () => {
    const { getByRole } = render(
        <CheckboxField>
            <CheckboxButton>Email</CheckboxButton>
            <Description>At most one a month.</Description>
        </CheckboxField>
    )

    expect(getByRole('checkbox', { name: 'Email' })).toHaveAccessibleDescription(
        'At most one a month.'
    )
})

it('calls hover handlers on `CheckboxButton`', async () => {
    const user = userEvent.setup()
    const onHoverStart = vi.fn()
    const onHoverEnd = vi.fn()

    const { getByText } = render(
        <CheckboxField>
            <CheckboxButton
                onHoverEnd={onHoverEnd}
                onHoverStart={onHoverStart}
            >
                Email
            </CheckboxButton>
        </CheckboxField>
    )

    await user.hover(getByText('Email'))
    expect(onHoverStart).toHaveBeenCalledOnce()

    await user.unhover(getByText('Email'))
    expect(onHoverEnd).toHaveBeenCalledOnce()
})

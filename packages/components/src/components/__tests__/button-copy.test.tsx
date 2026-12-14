import { act, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { COPY_CONFIRM_MS } from '../../hooks/use-copy-confirmation'
import { ButtonCopy } from '../button-copy'

const IBAN = 'GB33 BUKB 2020 1555 5555 55'

beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
})

afterEach(() => {
    vi.useRealTimers()
})

function setup() {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) })
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const getValue = vi.fn(() => IBAN)

    const { container } = render(
        <ButtonCopy
            aria-label='Copy IBAN'
            getValue={getValue}
        />
    )

    return { container, getValue, user, writeText }
}

it('reads the value on press, not on render', async () => {
    const { getValue, user, writeText } = setup()

    expect(getValue).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Copy IBAN' }))

    expect(writeText).toHaveBeenCalledWith(IBAN)
})

it('swaps to a check and announces "Copied", then resets', async () => {
    const { container, user } = setup()

    expect(screen.getByRole('status')).toBeEmptyDOMElement()

    await user.click(screen.getByRole('button', { name: 'Copy IBAN' }))

    expect(screen.getByRole('status')).toHaveTextContent('Copied')
    expect(container.querySelector('.lucide-check')).toBeInTheDocument()
    expect(container.querySelector('.lucide-copy')).not.toBeInTheDocument()

    act(() => {
        vi.advanceTimersByTime(COPY_CONFIRM_MS)
    })

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(container.querySelector('.lucide-copy')).toBeInTheDocument()
})

it('confirms nothing when the clipboard refuses the write', async () => {
    const { user, writeText } = setup()
    writeText.mockRejectedValue(new Error('Denied'))

    await user.click(screen.getByRole('button', { name: 'Copy IBAN' }))

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
})

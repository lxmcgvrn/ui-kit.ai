import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { FadeTruncate } from '../fade-truncate'

const PATH = 'reports/2026/quarterly/operations/regional-summary-final.pdf'

it('keeps the whole text, so copying and assistive tech get all of it', () => {
    render(
        <div style={{ width: 80 }}>
            <FadeTruncate>{PATH}</FadeTruncate>
        </div>
    )

    expect(screen.getByText(PATH)).toHaveTextContent(PATH)
})

it('merges a custom className over the truncation styles', () => {
    render(<FadeTruncate className='w-auto'>{PATH}</FadeTruncate>)

    expect(screen.getByText(PATH)).toHaveClass('w-auto', 'overflow-hidden', 'whitespace-nowrap')
})

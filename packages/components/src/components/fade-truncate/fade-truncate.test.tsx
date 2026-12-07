import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import { FadeTruncate } from './fade-truncate'

const PATH = 'reports/2026/quarterly/operations/regional-summary-final.pdf'

test('keeps the whole text, so copying and assistive tech get all of it', () => {
  render(
    <div style={{ width: 80 }}>
      <FadeTruncate>{PATH}</FadeTruncate>
    </div>
  )

  expect(screen.getByText(PATH)).toHaveTextContent(PATH)
})

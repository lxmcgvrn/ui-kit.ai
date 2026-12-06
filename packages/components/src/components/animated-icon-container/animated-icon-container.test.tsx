import { render, screen, waitFor } from '@testing-library/react'
import { LucideCheck } from 'lucide-react'
import { expect, test } from 'vitest'

import { AnimatedIconContainer } from './animated-icon-container'

const icon = <LucideCheck data-testid='icon' />

test('null renders no icon', () => {
  render(<AnimatedIconContainer>{null}</AnimatedIconContainer>)

  expect(screen.queryByTestId('icon')).toBeNull()
})

test('an icon swapped in for null appears', () => {
  const { rerender } = render(<AnimatedIconContainer>{null}</AnimatedIconContainer>)

  rerender(<AnimatedIconContainer>{icon}</AnimatedIconContainer>)

  expect(screen.getByTestId('icon')).toBeInTheDocument()
})

test('an icon swapped out for null leaves once it has exited', async () => {
  const { rerender } = render(<AnimatedIconContainer>{icon}</AnimatedIconContainer>)

  rerender(<AnimatedIconContainer>{null}</AnimatedIconContainer>)

  await waitFor(
    () => {
      expect(screen.queryByTestId('icon')).toBeNull()
    },
    { timeout: 2000 }
  )
})

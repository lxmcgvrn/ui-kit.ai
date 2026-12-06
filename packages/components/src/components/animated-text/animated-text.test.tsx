import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import { AnimatedText } from './animated-text'

test('shows the latest text', () => {
  const { container, rerender } = render(<AnimatedText>Pending</AnimatedText>)

  rerender(<AnimatedText>Pending, Failed</AnimatedText>)
  rerender(<AnimatedText>Failed</AnimatedText>)

  expect(container.textContent).toBe('Failed')
})

test('keeps the shared start in place when text is appended', () => {
  const { container, rerender } = render(<AnimatedText>Pending</AnimatedText>)
  const shared = screen.getByText('Pending')

  rerender(<AnimatedText>Pending, Completed</AnimatedText>)

  expect(container.textContent).toBe('Pending, Completed')
  expect(shared.isConnected).toBe(true)
  expect(shared.textContent).toBe('Pending')
})

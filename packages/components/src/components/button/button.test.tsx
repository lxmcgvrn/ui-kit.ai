import { render, screen } from '@testing-library/react'
import { LucidePlus } from 'lucide-react'
import { expect, test } from 'vitest'

import { Button } from './button'

test('an icon child before the text marks the left side', () => {
  render(
    <Button>
      <LucidePlus />
      New
    </Button>
  )

  const button = screen.getByRole('button', { name: 'New' })
  expect(button).toHaveAttribute('data-icon-left')
  expect(button).not.toHaveAttribute('data-icon-right')
})

test('an icon child after the text marks the right side', () => {
  render(
    <Button>
      New
      <LucidePlus />
    </Button>
  )

  const button = screen.getByRole('button', { name: 'New' })
  expect(button).toHaveAttribute('data-icon-right')
  expect(button).not.toHaveAttribute('data-icon-left')
})

test('a slot marks its side', () => {
  render(<Button slotLeft={<LucidePlus />}>New</Button>)

  expect(screen.getByRole('button', { name: 'New' })).toHaveAttribute('data-icon-left')
})

test('an icon with no text marks neither side', () => {
  render(
    <Button
      aria-label='New'
      isIcon
    >
      <LucidePlus />
    </Button>
  )

  const button = screen.getByRole('button', { name: 'New' })
  expect(button).not.toHaveAttribute('data-icon-left')
  expect(button).not.toHaveAttribute('data-icon-right')
})

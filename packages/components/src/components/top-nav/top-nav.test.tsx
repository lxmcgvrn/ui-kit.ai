import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import { TopNav } from './top-nav'

test.each([
  { className: '', filter: 'blur(4px)' },
  { className: 'backdrop-blur-none', filter: 'none' },
  { className: 'backdrop-blur-md', filter: 'blur(12px)' },
  { className: 'backdrop-saturate-150', filter: 'blur(4px) saturate(1.5)' },
])('a host class of "$className" gives a backdrop of $filter', ({ className, filter }) => {
  render(<TopNav className={className}>Studio</TopNav>)

  expect(getComputedStyle(screen.getByRole('navigation')).backdropFilter).toBe(filter)
})

import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

import { Skeleton } from './skeleton'

test.each([
  { className: 'animate-none', property: 'animationName' },
  { className: 'bg-none', property: 'backgroundImage' },
] as const)("a host's $className stops the shimmer", ({ className, property }) => {
  render(
    <Skeleton
      className={className}
      data-testid='skeleton'
    />
  )

  expect(getComputedStyle(screen.getByTestId('skeleton'))[property]).toBe('none')
})

test('a host sets the color of the shimmer', () => {
  render(
    <Skeleton
      className='[--shimmer-color:rgb(1,2,3)]'
      data-testid='skeleton'
    />
  )

  expect(getComputedStyle(screen.getByTestId('skeleton')).backgroundImage).toContain('rgb(1, 2, 3)')
})

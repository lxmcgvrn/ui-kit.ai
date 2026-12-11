import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

test.each([
  { className: 'transition-all', property: 'all' },
  { className: 'transition-none', property: 'none' },
  { className: 'transition-opacity', property: 'opacity' },
  { className: 'transition-[width]', property: 'width' },
])("a host's $className beats transition-motion", ({ className, property }) => {
  render(<div className={`${className} transition-motion`}>Glaze</div>)

  expect(getComputedStyle(screen.getByText('Glaze')).transitionProperty).toBe(property)
})

test("a host's duration and ease beat transition-motion's own", () => {
  render(<div className='transition-motion duration-200 ease-linear'>Glaze</div>)

  const { transitionDuration, transitionTimingFunction } = getComputedStyle(screen.getByText('Glaze'))
  expect(transitionDuration).toBe('0.2s')
  expect(transitionTimingFunction).toBe('linear')
})

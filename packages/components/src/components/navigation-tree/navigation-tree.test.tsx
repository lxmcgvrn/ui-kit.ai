import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { NavigationTree, NavigationTreeItem } from './navigation-tree'

function getIndent(name: string) {
  return screen.getByRole('row', { name }).style.getPropertyValue('--navigation-tree-indent')
}

function getChevronRotation(row: HTMLElement) {
  const chevron = row.querySelector('svg')
  return chevron === null ? null : getComputedStyle(chevron).rotate
}

function Studio() {
  return (
    <NavigationTree
      aria-label='Studio'
      defaultExpandedKeys={['kiln', 'glazes']}
      selectedRoute='/glazes/celadon'
    >
      <NavigationTreeItem
        href='/schedule'
        id='schedule'
        title='Schedule'
      />
      <NavigationTreeItem
        id='kiln'
        title='Kiln room'
        variant='category'
      >
        <NavigationTreeItem
          id='glazes'
          title='Glazes'
        >
          <NavigationTreeItem
            href='/glazes/celadon'
            id='celadon'
            title='Celadon'
          />
        </NavigationTreeItem>
      </NavigationTreeItem>
    </NavigationTree>
  )
}
Studio.displayName = 'Studio'

test('marks the link that matches selectedRoute as the current page', () => {
  render(<Studio />)

  expect(screen.getByRole('link', { name: 'Celadon' })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: 'Schedule' })).not.toHaveAttribute('aria-current')
})

test('a category folds its items when pressed', async () => {
  render(<Studio />)

  await userEvent.click(screen.getByText('Kiln room'))

  expect(screen.queryByText('Glazes')).not.toBeInTheDocument()
})

test('the chevron turns as its row folds', async () => {
  render(<Studio />)
  const row = screen.getByRole('row', { name: 'Kiln room' })
  expect(getChevronRotation(row)).toBe('none')

  await userEvent.click(screen.getByText('Kiln room'))

  await expect.poll(() => getChevronRotation(row)).toBe('-90deg')
})

test("a category's items sit flush, and an item's children indent", () => {
  render(<Studio />)

  expect(getIndent('Glazes')).toBe('0')
  expect(getIndent('Celadon')).toBe('1')
})

import type { Key as RACKey } from 'react-aria-components'

import { render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'

import { Tag, TagButton, TagCloseButton, TagGroup, TagGroupItem, TagList } from './tag'

interface Fruit {
  id: string
  name: string
}

const APPLE: Fruit = { id: 'apple', name: 'Apple' }

const FRUITS: Fruit[] = [APPLE, { id: 'pear', name: 'Pear' }]

interface FruitsProps {
  defaultItems?: Fruit[]
}

function Fruits({ defaultItems = FRUITS }: FruitsProps) {
  const [items, setItems] = useState(defaultItems)

  const onRemove = (keys: Set<RACKey>) => {
    setItems((current) => current.filter((fruit) => !keys.has(fruit.id)))
  }

  const onRestore = () => {
    setItems(FRUITS)
  }

  return (
    <>
      <TagGroup
        aria-label='Fruits'
        onRemove={onRemove}
      >
        <TagList items={items}>{renderFruit}</TagList>
      </TagGroup>
      <button
        onClick={onRestore}
        type='button'
      >
        Restore
      </button>
    </>
  )
}

function renderFruit(fruit: Fruit) {
  return (
    <TagGroupItem>
      {fruit.name}
      <TagCloseButton />
    </TagGroupItem>
  )
}
Fruits.displayName = 'Fruits'

test('a TagButton calls onPress', async () => {
  const onPress = vi.fn()
  render(
    <Tag>
      <TagButton onPress={onPress}>Clear</TagButton>
    </Tag>
  )

  await userEvent.click(screen.getByRole('button', { name: 'Clear' }))

  expect(onPress).toHaveBeenCalledOnce()
})

test('a TagButton outside a Tag throws', () => {
  vi.spyOn(console, 'error').mockImplementation(noop)

  expect(() => render(<TagButton>Clear</TagButton>)).toThrow('TagButton must be inside a Tag')
})

test('a TagCloseButton in a Tag calls onPress', async () => {
  const onPress = vi.fn()
  render(
    <Tag>
      Typography
      <TagCloseButton
        aria-label='Unfollow Typography'
        onPress={onPress}
      />
    </Tag>
  )

  await userEvent.click(screen.getByRole('button', { name: 'Unfollow Typography' }))

  expect(onPress).toHaveBeenCalledOnce()
})

test('a TagCloseButton hides while the group has no onRemove', () => {
  render(
    <TagGroup aria-label='Fruits'>
      <TagList items={FRUITS}>{renderFruit}</TagList>
    </TagGroup>
  )

  expect(screen.queryByRole('button', { name: /Remove/ })).toBeNull()
})

test('a removed tag leaves once its exit transition ends', async () => {
  render(<Fruits />)

  await userEvent.click(screen.getByRole('button', { name: 'Remove Apple' }))

  expect(document.querySelector('[data-key="apple"]')).toHaveAttribute('inert')
  await waitFor(
    () => {
      expect(document.querySelector('[data-key="apple"]')).toBeNull()
    },
    { timeout: 2000 }
  )
})

test('removing a tag from the keyboard focuses the next tag', async () => {
  render(<Fruits />)

  screen.getByRole('row', { name: 'Apple' }).focus()
  await userEvent.keyboard('{Delete}')

  await waitFor(() => {
    expect(document.activeElement).toBe(screen.getByRole('row', { name: 'Pear' }))
  })
})

test('removing the last tag from the keyboard focuses the list', async () => {
  render(<Fruits defaultItems={[APPLE]} />)

  screen.getByRole('row', { name: 'Apple' }).focus()
  await userEvent.keyboard('{Delete}')

  await waitFor(() => {
    expect(document.activeElement).toBe(screen.getByRole('group', { name: 'Fruits' }))
  })
})

test('restoring a tag while it leaves keeps one tag', async () => {
  render(<Fruits />)

  await userEvent.click(screen.getByRole('button', { name: 'Remove Apple' }))
  await userEvent.click(screen.getByRole('button', { name: 'Restore' }))

  expect(screen.getAllByRole('row', { name: 'Apple' })).toHaveLength(1)
  expect(screen.getByRole('row', { name: 'Apple' })).not.toHaveAttribute('inert')
})

function noop() {
  // Keeps React's error log out of the test output.
}

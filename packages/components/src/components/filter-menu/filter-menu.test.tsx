import { render, screen, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'

import { FilterGroup, FilterGroupItem, FilterMenu, type FilterValue } from './filter-menu'

/** The filters every test offers. */
const FILTER_GROUPS = (
  <>
    <FilterGroup
      id='status'
      textValue='Status'
    >
      <FilterGroupItem id='open'>Open</FilterGroupItem>
      <FilterGroupItem id='closed'>Closed</FilterGroupItem>
    </FilterGroup>
    <FilterGroup
      id='priority'
      textValue='Priority'
    >
      <FilterGroupItem id='high'>High</FilterGroupItem>
    </FilterGroup>
  </>
)

interface FiltersProps {
  defaultValue?: FilterValue[]
}

function Filters({ defaultValue = [] }: FiltersProps) {
  const [value, setValue] = useState(defaultValue)

  const onClear = () => {
    setValue([])
  }

  return (
    <>
      <FilterMenu
        onChange={setValue}
        value={value}
      >
        {FILTER_GROUPS}
      </FilterMenu>
      <button
        onClick={onClear}
        type='button'
      >
        Clear
      </button>
    </>
  )
}
Filters.displayName = 'Filters'

/** Includes nodes RAC hides from assistive tech while a menu stays open. */
const EVEN_UNDER_MENU = { hidden: true }

const OPEN_FILTER: FilterValue = { id: 'status', values: ['open'] }

const HIGH_FILTER: FilterValue = { id: 'priority', values: ['high'] }

/** Opens the trigger's menu and picks a value from a filter's submenu. */
async function pick(filter: string, option: string) {
  await userEvent.click(screen.getByRole('button', { name: 'Add filter' }))
  await userEvent.click(await screen.findByRole('menuitem', { name: filter }))
  await userEvent.click(await screen.findByRole('menuitemcheckbox', { name: option }))
}

test('the trigger menu stays open while people pick several values', async () => {
  render(<Filters />)

  await pick('Status', 'Open')
  await userEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'Closed' }))

  await waitFor(() => {
    expect(screen.getByRole('button', { ...EVEN_UNDER_MENU, name: 'Open, Closed' })).toBeDefined()
  })
})

test('the tag lists values in pick order', async () => {
  render(<Filters defaultValue={[{ id: 'status', values: ['closed'] }]} />)

  await userEvent.click(screen.getByRole('button', { name: 'Closed' }))
  await userEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'Open' }))

  await waitFor(() => {
    expect(screen.getByRole('button', { ...EVEN_UNDER_MENU, name: 'Closed, Open' })).toBeDefined()
  })
})

test('onChange receives the whole next list', async () => {
  const onChange = vi.fn()
  render(
    <FilterMenu
      onChange={onChange}
      value={[HIGH_FILTER]}
    >
      {FILTER_GROUPS}
    </FilterMenu>
  )

  await pick('Status', 'Open')

  expect(onChange).toHaveBeenLastCalledWith([HIGH_FILTER, OPEN_FILTER])
})

test('clearing the last value removes the filter', async () => {
  render(<Filters defaultValue={[OPEN_FILTER]} />)

  await userEvent.click(screen.getByRole('button', { name: 'Open' }))
  await userEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'Open' }))
  await userEvent.keyboard('{Escape}')

  await waitFor(() => {
    expect(screen.queryByRole('group')).toBeNull()
  })
})

test('the remove button removes the filter', async () => {
  render(<Filters defaultValue={[OPEN_FILTER]} />)

  await userEvent.click(screen.getByRole('button', { name: 'Remove Status filter' }))

  await waitFor(() => {
    expect(screen.queryByRole('group')).toBeNull()
  })
})

test('the keyboard opens the empty pill menu on its first item', async () => {
  render(<Filters />)

  screen.getByRole('button', { name: 'Add filter' }).focus()
  await userEvent.keyboard('{Enter}')
  await waitFor(() => {
    expect(document.activeElement).toHaveAccessibleName('Status')
  })
  await userEvent.keyboard('{ArrowRight}')
  await waitFor(() => {
    expect(document.activeElement).toHaveAccessibleName('Open')
  })
  await userEvent.keyboard(' ')

  await waitFor(() => {
    expect(screen.getByRole('group', { ...EVEN_UNDER_MENU, name: 'Status filter' })).toBeDefined()
  })
})

test('closing a menu opened from the empty pill focuses the plus button', async () => {
  render(<Filters />)

  await pick('Status', 'Open')
  // The first closes the submenu.
  await userEvent.keyboard('{Escape}{Escape}')

  await waitFor(() => {
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Add filter' }))
  })
})

test('removing a filter from the keyboard focuses the plus button', async () => {
  render(<Filters defaultValue={[OPEN_FILTER, HIGH_FILTER]} />)

  screen.getByRole('button', { name: 'Remove Status filter' }).focus()
  await userEvent.keyboard('{Enter}')

  await waitFor(() => {
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Add filter' }))
  })
})

test('removing the last filter focuses the empty pill', async () => {
  render(<Filters defaultValue={[OPEN_FILTER]} />)

  await userEvent.click(screen.getByRole('button', { name: 'Remove Status filter' }))

  // The plus fades out inert, so the focused "Add filter" is the pill.
  await waitFor(() => {
    expect(document.activeElement).toHaveAccessibleName('Add filter')
  })
  expect(document.activeElement?.closest('[inert]')).toBeNull()
})

test('resetting the value removes every tag and brings the pill back', async () => {
  render(<Filters defaultValue={[OPEN_FILTER, HIGH_FILTER]} />)

  await userEvent.click(screen.getByRole('button', { name: 'Clear' }))

  expect(screen.queryByRole('group')).toBeNull()
  // Leaving tags unmount after their exit transition.
  await waitFor(
    () => {
      expect(document.querySelector('[role="group"]')).toBeNull()
    },
    { timeout: 2000 }
  )
  expect(screen.getAllByRole('button', { name: 'Add filter' })).toHaveLength(1)
})

test('re-adding a filter while its tag leaves keeps one tag', async () => {
  render(<Filters defaultValue={[OPEN_FILTER, HIGH_FILTER]} />)

  await userEvent.click(screen.getByRole('button', { name: 'Remove Status filter' }))
  await pick('Status', 'Open')

  await waitFor(() => {
    expect(screen.getAllByRole('group', { ...EVEN_UNDER_MENU, name: 'Status filter' })).toHaveLength(1)
  })
})

test('a filter with no definition renders nothing', () => {
  render(<Filters defaultValue={[{ id: 'unknown', values: ['x'] }]} />)

  expect(screen.queryByRole('group')).toBeNull()
})

test('textValue labels the tag when an item has rich children', () => {
  render(
    <FilterMenu
      onChange={vi.fn()}
      value={[{ id: 'owner', values: ['me'] }]}
    >
      <FilterGroup
        id='owner'
        textValue='Owner'
      >
        <FilterGroupItem
          id='me'
          textValue='Me'
        >
          <strong>Me</strong> (you)
        </FilterGroupItem>
      </FilterGroup>
    </FilterMenu>
  )

  expect(screen.getByRole('button', { name: 'Me' })).toBeDefined()
})

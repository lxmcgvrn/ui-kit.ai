import { render, screen, waitFor, within } from '@testing-library/react'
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
      id='due'
      selectionMode='single'
      textValue='Due'
    >
      <FilterGroupItem id='today'>Today</FilterGroupItem>
      <FilterGroupItem id='this-week'>This week</FilterGroupItem>
    </FilterGroup>
  </>
)

interface FiltersProps {
  defaultValue?: FilterValue[]
}

function Filters({ defaultValue = [] }: FiltersProps) {
  const [value, setValue] = useState(defaultValue)

  const onReset = () => {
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
        onClick={onReset}
        type='button'
      >
        Reset
      </button>
    </>
  )
}
Filters.displayName = 'Filters'

/** Includes nodes RAC hides from assistive tech while a menu stays open. */
const EVEN_UNDER_MENU = { hidden: true }

const OPEN_FILTER: FilterValue = { id: 'status', values: ['open'] }

const TODAY_FILTER: FilterValue = { id: 'due', values: ['today'] }

/** Opens a pill and picks a value. Pick one, and the menu lists radios. */
async function pick(group: string, option: string, role: 'menuitemcheckbox' | 'menuitemradio' = 'menuitemcheckbox') {
  await userEvent.click(screen.getByRole('button', { name: group }))
  await userEvent.click(await screen.findByRole(role, { name: option }))
}

test('each group shows as a pill', () => {
  render(<Filters />)

  expect(screen.getByRole('button', { name: 'Status' })).toBeDefined()
  expect(screen.getByRole('button', { name: 'Due' })).toBeDefined()
})

test('the menu stays open while people pick several values', async () => {
  render(<Filters />)

  await pick('Status', 'Open')
  await userEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'Closed' }))

  await waitFor(() => {
    expect(screen.getByRole('button', { ...EVEN_UNDER_MENU, name: 'Status: Open, Closed' })).toBeDefined()
  })
})

test('a single-selection group closes its menu on pick', async () => {
  render(<Filters />)

  await pick('Due', 'Today', 'menuitemradio')

  await waitFor(() => {
    expect(screen.queryByRole('menu')).toBeNull()
  })
  expect(screen.getByRole('button', { name: 'Due: Today' })).toBeDefined()
})

test('a single-selection group swaps its value', async () => {
  render(<Filters defaultValue={[TODAY_FILTER]} />)

  await pick('Due: Today', 'This week', 'menuitemradio')

  await waitFor(() => {
    expect(screen.getByRole('button', { name: 'Due: This week' })).toBeDefined()
  })
})

test('the pill lists values in pick order', async () => {
  render(<Filters defaultValue={[{ id: 'status', values: ['closed'] }]} />)

  await pick('Status: Closed', 'Open')

  await waitFor(() => {
    expect(screen.getByRole('button', { ...EVEN_UNDER_MENU, name: 'Status: Closed, Open' })).toBeDefined()
  })
})

test('onChange receives the whole next list', async () => {
  const onChange = vi.fn()
  render(
    <FilterMenu
      onChange={onChange}
      value={[TODAY_FILTER]}
    >
      {FILTER_GROUPS}
    </FilterMenu>
  )

  await pick('Status', 'Open')

  expect(onChange).toHaveBeenLastCalledWith([TODAY_FILTER, OPEN_FILTER])
})

test('clearing the last value removes the filter', async () => {
  render(<Filters defaultValue={[OPEN_FILTER]} />)

  await pick('Status: Open', 'Open')
  await userEvent.keyboard('{Escape}')

  await waitFor(() => {
    expect(screen.getByRole('button', { name: 'Status' })).toBeDefined()
  })
})

test('the remove button removes the filter', async () => {
  render(<Filters defaultValue={[OPEN_FILTER]} />)

  await userEvent.click(getRemoveButton('Status filter'))

  await waitFor(() => {
    expect(screen.getByRole('button', { name: 'Status' })).toBeDefined()
  })
})

test('removing a filter from the keyboard focuses its pill', async () => {
  render(<Filters defaultValue={[OPEN_FILTER, TODAY_FILTER]} />)

  getRemoveButton('Status filter').focus()
  await userEvent.keyboard('{Enter}')

  await waitFor(() => {
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Status' }))
  })
})

test('the keyboard opens a pill on its first value', async () => {
  render(<Filters />)

  screen.getByRole('button', { name: 'Status' }).focus()
  await userEvent.keyboard('{Enter}')
  await waitFor(() => {
    expect(document.activeElement).toHaveAccessibleName('Open')
  })
  await userEvent.keyboard(' ')

  await waitFor(() => {
    expect(screen.getByRole('group', { ...EVEN_UNDER_MENU, name: 'Status filter' })).toBeDefined()
  })
})

test('resetting the value empties every pill', async () => {
  render(<Filters defaultValue={[OPEN_FILTER, TODAY_FILTER]} />)

  await userEvent.click(screen.getByRole('button', { name: 'Reset' }))

  expect(screen.queryByRole('group')).toBeNull()
  expect(screen.getByRole('button', { name: 'Status' })).toBeDefined()
  expect(screen.getByRole('button', { name: 'Due' })).toBeDefined()
})

test('a filter with no definition shows nothing', () => {
  render(<Filters defaultValue={[{ id: 'unknown', values: ['x'] }]} />)

  expect(screen.queryByRole('group')).toBeNull()
})

test('a filter that names an item, not a group, shows nothing', () => {
  render(<Filters defaultValue={[{ id: 'open', values: ['closed'] }]} />)

  expect(screen.queryByRole('group')).toBeNull()
})

test('textValue labels the pill when an item has rich children', () => {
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

  expect(screen.getByRole('button', { name: 'Owner: Me' })).toBeDefined()
})

test('an action item runs its action in place of a pick', async () => {
  const onAction = vi.fn()
  const onChange = vi.fn()
  render(
    <FilterMenu
      onChange={onChange}
      value={[]}
    >
      <FilterGroup
        id='due'
        selectionMode='single'
        textValue='Due'
      >
        <FilterGroupItem id='today'>Today</FilterGroupItem>
        <FilterGroupItem
          id='custom'
          onAction={onAction}
        >
          Custom date
        </FilterGroupItem>
      </FilterGroup>
    </FilterMenu>
  )

  await pick('Due', 'Custom date', 'menuitemradio')

  expect(onAction).toHaveBeenCalledOnce()
  expect(onChange).not.toHaveBeenCalled()
  await waitFor(() => {
    expect(screen.queryByRole('menu')).toBeNull()
  })
})

test('an applied action item labels the pill with its textValue', () => {
  render(
    <FilterMenu
      onChange={vi.fn()}
      value={[{ id: 'due', values: ['custom'] }]}
    >
      <FilterGroup
        id='due'
        textValue='Due'
      >
        <FilterGroupItem
          id='custom'
          onAction={vi.fn()}
          textValue='1–5 May'
        >
          Custom date
        </FilterGroupItem>
      </FilterGroup>
    </FilterMenu>
  )

  expect(screen.getByRole('button', { name: 'Due: 1–5 May' })).toBeDefined()
})

/** An active pill's close button. The pill's group label gives it context. */
function getRemoveButton(pill: string) {
  return within(screen.getByRole('group', { name: pill })).getByRole('button', { name: 'Remove' })
}

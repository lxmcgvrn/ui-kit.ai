import { render, screen } from '@testing-library/react'
import { LucideSearch } from 'lucide-react'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { Input } from '../input/input'
import { SearchField, SearchFieldClearButton, SearchFieldGroup } from './search-field'

function renderCollapsible() {
  render(
    <SearchField
      aria-label='Search'
      className='w-xs'
      isCollapsible
    >
      <SearchFieldGroup>
        <Input
          icon={<LucideSearch />}
          isBorderless
        />
        <SearchFieldClearButton />
      </SearchFieldGroup>
    </SearchField>
  )
  return screen.getByRole('searchbox', { name: 'Search' })
}

test('pressing a collapsed search field focuses its input', async () => {
  const input = renderCollapsible()

  await userEvent.click(input)

  expect(input).toHaveFocus()
})

test('Escape clears a collapsible search field, then blurs it once empty', async () => {
  const input = renderCollapsible()
  await userEvent.click(input)
  await userEvent.keyboard('rent')

  await userEvent.keyboard('{Escape}')
  expect(input).toHaveValue('')
  expect(input).toHaveFocus()

  await userEvent.keyboard('{Escape}')
  expect(input).not.toHaveFocus()
})

test('Escape on an empty search field that does not collapse keeps focus', async () => {
  render(<SearchField aria-label='Search' />)
  const input = screen.getByRole('searchbox', { name: 'Search' })
  await userEvent.click(input)

  await userEvent.keyboard('{Escape}')

  expect(input).toHaveFocus()
})

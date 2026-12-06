import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'

import { Button } from '../button/button'
import { Popover } from '../popover/popover'
import { Menu, MenuItem, MenuTrigger, SubmenuTrigger } from './menu'

test('a submenu trigger opens its nested menu', async () => {
  render(
    <MenuTrigger>
      <Button>Actions</Button>
      <Popover>
        <Menu aria-label='Actions'>
          <MenuItem>Rename</MenuItem>
          <SubmenuTrigger>
            <MenuItem>Move to</MenuItem>
            <Popover>
              <Menu aria-label='Folders'>
                <MenuItem>Archive</MenuItem>
              </Menu>
            </Popover>
          </SubmenuTrigger>
        </Menu>
      </Popover>
    </MenuTrigger>
  )

  await userEvent.click(screen.getByRole('button', { name: 'Actions' }))
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Move to' }))

  expect(await screen.findByRole('menuitem', { name: 'Archive' })).toBeDefined()
})

test('typing a letter moves focus to a composed item', async () => {
  render(
    <MenuTrigger>
      <Button>Actions</Button>
      <Popover>
        <Menu aria-label='Actions'>
          <MenuItem>Rename</MenuItem>
          <MenuItem>Duplicate</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  )

  await userEvent.click(screen.getByRole('button', { name: 'Actions' }))
  await screen.findByRole('menu')
  await userEvent.keyboard('d')

  expect(document.activeElement?.textContent).toBe('Duplicate')
})

test('with multiple selection, an item’s checkbox follows it as it is selected and deselected', async () => {
  render(
    <Menu
      aria-label='Columns'
      selectionMode='multiple'
    >
      <MenuItem id='name'>Name</MenuItem>
    </Menu>
  )
  const item = screen.getByRole('menuitemcheckbox', { name: 'Name' })
  const checkbox = item.querySelector('[aria-hidden]')

  await userEvent.click(item)
  expect(checkbox).toHaveAttribute('data-selected')

  await userEvent.click(item)
  expect(checkbox).not.toHaveAttribute('data-selected')
})

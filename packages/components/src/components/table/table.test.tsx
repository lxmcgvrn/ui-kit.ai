import type { Selection as RACSelection } from 'react-aria-components'

import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Cell, Column, Row, Table, TableBody, TableHeader } from './table'

const children = (
    <>
        <TableHeader>
            <Column isRowHeader>Name</Column>
        </TableHeader>
        <TableBody>
            <Row id='apple'>
                <Cell>Apple</Cell>
            </Row>
            <Row id='pear'>
                <Cell>Pear</Cell>
            </Row>
        </TableBody>
    </>
)

test("selects a row with its checkbox, and every row with the header's", async () => {
    const onSelectionChange = vi.fn<(keys: RACSelection) => void>()
    const screen = await render(
        <Table
            aria-label='Fruit'
            onSelectionChange={onSelectionChange}
            selectionMode='multiple'
        >
            {children}
        </Table>
    )
    const all = screen.getByRole('checkbox', { name: 'Select All' })
    const pear = screen.getByRole('checkbox', { name: 'Select Pear' })
    const apple = screen.getByRole('checkbox', { name: 'Select Apple' })

    await userEvent.click(pear, { force: true })
    await expect.element(pear).toBeChecked()
    await expect.element(apple).not.toBeChecked()
    await expect.element(all).toBePartiallyChecked()
    expect([...(onSelectionChange.mock.lastCall?.[0] ?? [])]).toEqual(['pear'])

    await userEvent.click(all, { force: true })
    await expect.element(apple).toBeChecked()
    await expect.element(all).toBeChecked()
    expect(onSelectionChange).toHaveBeenLastCalledWith('all')
})

test('has a checkbox for each row, but none in the header, when only one can be selected', async () => {
    const screen = await render(
        <Table
            aria-label='Fruit'
            selectionMode='single'
        >
            {children}
        </Table>
    )

    expect(screen.getByRole('checkbox').elements()).toHaveLength(2)
})

test("has no checkboxes when rows can't be selected", async () => {
    const screen = await render(<Table aria-label='Fruit'>{children}</Table>)

    expect(screen.getByRole('checkbox').elements()).toHaveLength(0)
})

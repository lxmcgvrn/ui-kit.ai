import { createRef } from 'react'
import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import { Input } from '../input/input'
import { FieldGroup, FieldGroupSegment } from './field-group'

test('is one group, whose segments are not groups of their own', async () => {
    const screen = await render(
        <FieldGroup aria-label='Weight'>
            <FieldGroupSegment>
                <Input aria-label='Amount' />
            </FieldGroupSegment>
            <FieldGroupSegment>
                <Input aria-label='Unit' />
            </FieldGroupSegment>
        </FieldGroup>
    )
    const group = screen.getByRole('group')

    await expect.element(group).toHaveLength(1)
    await expect.element(group).toHaveAccessibleName('Weight')
    await expect.element(group.getByRole('textbox', { name: 'Unit' })).toBeVisible()
})

test.each([
    { Component: FieldGroup, name: 'FieldGroup' },
    { Component: FieldGroupSegment, name: 'FieldGroupSegment' },
])("gives a $name's render props to `className` and `children`", async ({ Component }) => {
    const screen = await render(
        <Component
            className={({ isFocusWithin }) => (isFocusWithin ? 'on' : 'off')}
            data-testid='part'
        >
            {({ isFocusWithin }) => (
                <>
                    <Input aria-label='Amount' />
                    {isFocusWithin ? 'Focused' : 'Not focused'}
                </>
            )}
        </Component>
    )
    const part = screen.getByTestId('part')
    await expect.element(part).toHaveTextContent('Not focused')
    await expect.element(part).toHaveClass('off')

    await userEvent.tab()

    await expect.element(part).toHaveTextContent('Focused')
    await expect.element(part).toHaveClass('on')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <FieldGroup className={className.group}>
            <FieldGroupSegment
                className={className.segment}
                data-testid='segment'
            />
        </FieldGroup>
    )
    const screen = await render(parts())
    const group = screen.getByRole('group')
    const segment = screen.getByTestId('segment')
    await expect.element(group).toHaveClass('items-center')
    await expect.element(segment).toHaveClass('items-center')

    await screen.rerender(parts({ group: 'items-end', segment: 'items-end' }))

    await expect.element(group).toHaveClass('items-end')
    await expect.element(group).not.toHaveClass('items-center')
    await expect.element(segment).toHaveClass('items-end')
    await expect.element(segment).not.toHaveClass('items-center')
})

test('gives refs to each of its parts', async () => {
    const group = createRef<HTMLDivElement>()
    const segment = createRef<HTMLDivElement>()

    const screen = await render(
        <FieldGroup ref={group}>
            <FieldGroupSegment ref={segment}>kg</FieldGroupSegment>
        </FieldGroup>
    )

    expect(group.current).toBe(screen.getByRole('group').element())
    expect(segment.current).toBe(screen.getByText('kg').element())
})

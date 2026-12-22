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

    expect(group.elements()).toHaveLength(1)
    await expect.element(group).toHaveAccessibleName('Weight')
    await expect.element(group.getByRole('textbox', { name: 'Unit' })).toBeVisible()
})

test.each([
    { name: 'FieldGroup', Part: FieldGroup },
    { name: 'FieldGroupSegment', Part: FieldGroupSegment },
])("gives a $name's state to children and class names that are functions", async ({ Part }) => {
    const screen = await render(
        <Part
            className={({ isFocusWithin }) => (isFocusWithin ? 'on' : 'off')}
            data-testid='part'
        >
            {({ isFocusWithin }) => (
                <>
                    <Input aria-label='Amount' />
                    {isFocusWithin ? 'Focused' : 'Not focused'}
                </>
            )}
        </Part>
    )
    const part = screen.getByTestId('part')
    await expect.element(part).toHaveTextContent('Not focused')
    await expect.element(part).toHaveClass('off')

    await userEvent.tab()

    await expect.element(part).toHaveTextContent('Focused')
    await expect.element(part).toHaveClass('on')
})

test("puts each part's `className` over its own", async () => {
    const screen = await render(
        <FieldGroup
            className='items-end'
            data-testid='group'
        >
            <FieldGroupSegment
                className='items-end'
                data-testid='segment'
            />
        </FieldGroup>
    )

    await expect.element(screen.getByTestId('group')).toHaveClass('items-end')
    await expect.element(screen.getByTestId('segment')).toHaveClass('items-end')
})

test('gives refs to each of its parts', async () => {
    const group = createRef<HTMLDivElement>()
    const segment = createRef<HTMLDivElement>()

    await render(
        <FieldGroup ref={group}>
            <FieldGroupSegment ref={segment}>kg</FieldGroupSegment>
        </FieldGroup>
    )

    expect(group.current?.tagName).toBe('DIV')
    expect(segment.current?.tagName).toBe('DIV')
})

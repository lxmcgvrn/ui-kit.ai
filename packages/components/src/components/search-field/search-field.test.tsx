import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import type { SearchFieldProps } from './search-field'

import { Description } from '../description/description'
import { FieldError } from '../field-error/field-error'
import { FieldGroup } from '../field-group/field-group'
import { Input } from '../input/input'
import { Label } from '../label/label'
import { SearchField, SearchFieldClearButton } from './search-field'

const field = (props?: Partial<SearchFieldProps>) => (
    <SearchField {...props}>
        <Label>Search</Label>
        <FieldGroup>
            <Input />
            <SearchFieldClearButton />
        </FieldGroup>
    </SearchField>
)

test('has an input of its own when it has no children', async () => {
    const screen = await render(
        <SearchField
            aria-label='Search'
            defaultValue='button'
        />
    )

    await expect.element(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('button')
})

test('reports what is typed, and submits it with Enter', async () => {
    const onChange = vi.fn()
    const onSubmit = vi.fn()
    const screen = await render(field({ onChange, onSubmit }))

    await screen.getByRole('searchbox').fill('button')
    await userEvent.keyboard('{Enter}')

    expect(onChange).toHaveBeenLastCalledWith('button')
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('button')
})

test('clears its value with its button', async () => {
    const onClear = vi.fn()
    const screen = await render(field({ defaultValue: 'button', onClear }))

    await screen.getByRole('button', { name: 'Clear search' }).click()

    await expect.element(screen.getByRole('searchbox')).toHaveValue('')
    await expect.element(screen.getByRole('searchbox')).toHaveFocus()
    expect(onClear).toHaveBeenCalledOnce()
})

test('clears its value with Escape', async () => {
    const screen = await render(field({ defaultValue: 'button' }))

    await userEvent.tab()
    await userEvent.keyboard('{Escape}')

    await expect.element(screen.getByRole('searchbox')).toHaveValue('')
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    "can't be typed in or cleared with %o",
    async (props) => {
        const screen = await render(field({ ...props, defaultValue: 'button' }))

        await userEvent.tab()
        await userEvent.keyboard('s')

        await expect.element(screen.getByRole('searchbox')).toHaveValue('button')
        await expect.element(screen.getByRole('button', { name: 'Clear search' })).toBeDisabled()
    }
)

test('is described by its description and its error', async () => {
    const screen = await render(
        <SearchField isInvalid>
            <Label>Search</Label>
            <Input />
            <Description>By name</Description>
            <FieldError>Enter a name</FieldError>
        </SearchField>
    )
    const input = screen.getByRole('searchbox', { name: 'Search' })

    await expect.element(input).toBeInvalid()
    await expect.element(input).toHaveAccessibleDescription('By name Enter a name')
})

test("gives each part's render props to `className` and `children`", async () => {
    const screen = await render(
        <SearchField
            aria-label='Search'
            className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
            data-testid='field'
            isDisabled
        >
            {({ isDisabled }) => (
                <>
                    <SearchFieldClearButton
                        className={({ isDisabled }) => (isDisabled ? 'on' : 'off')}
                    />
                    {isDisabled ? 'Disabled' : 'Enabled'}
                </>
            )}
        </SearchField>
    )

    await expect.element(screen.getByTestId('field')).toHaveTextContent('Disabled')
    await expect.element(screen.getByTestId('field')).toHaveClass('on')
    await expect.element(screen.getByRole('button')).toHaveClass('on')
})

test("allows overriding each part's styles with `className`", async () => {
    const parts = (className: Record<string, string> = {}) => (
        <SearchField
            aria-label='Search'
            className={className.field}
            data-testid='field'
        >
            <SearchFieldClearButton className={className.clearButton} />
        </SearchField>
    )
    const screen = await render(parts())
    const field = screen.getByTestId('field')
    const clearButton = screen.getByRole('button')
    await expect.element(field).toHaveClass('w-full')
    await expect.element(clearButton).toHaveClass('group-empty:invisible')

    await screen.rerender(parts({ clearButton: 'group-empty:visible', field: 'w-64' }))

    await expect.element(field).toHaveClass('w-64')
    await expect.element(field).not.toHaveClass('w-full')
    await expect.element(clearButton).toHaveClass('group-empty:visible')
    await expect.element(clearButton).not.toHaveClass('group-empty:invisible')
})

test('gives refs to each of its parts', async () => {
    const field = createRef<HTMLDivElement>()
    const clearButton = createRef<HTMLButtonElement>()

    const screen = await render(
        <SearchField
            aria-label='Search'
            data-testid='field'
            ref={field}
        >
            <FieldGroup>
                <Input />
                <SearchFieldClearButton ref={clearButton} />
            </FieldGroup>
        </SearchField>
    )

    expect(field.current).toBe(screen.getByTestId('field').element())
    expect(clearButton.current).toBe(screen.getByRole('button').element())
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(field())

    await screen.getByText('Search').click()

    await expect.element(screen.getByRole('searchbox', { name: 'Search' })).toHaveFocus()
})

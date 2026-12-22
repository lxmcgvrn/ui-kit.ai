import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

import type { SearchFieldClearButtonProps, SearchFieldProps } from './search-field'

import { FieldGroup } from '../field-group/field-group'
import { Input } from '../input/input'
import { Label } from '../label/label'
import { SearchField, SearchFieldClearButton } from './search-field'

test('takes a width from its `className` over its own', async () => {
    const screen = await render(
        <SearchField
            aria-label='Search'
            className='w-[300px]'
        />
    )

    const field = screen.container.firstElementChild
    expect(field?.classList).toContain('w-[300px]')
    expect(field?.classList).not.toContain('w-full')
})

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
            defaultValue='kite'
        />
    )

    await expect.element(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('kite')
})

test('reports what is typed, and submits it with Enter', async () => {
    const onChange = vi.fn()
    const onSubmit = vi.fn()
    const screen = await render(field({ onChange, onSubmit }))

    await userEvent.type(screen.getByRole('searchbox'), 'kite{Enter}')

    expect(onChange).toHaveBeenLastCalledWith('kite')
    expect(onSubmit).toHaveBeenCalledExactlyOnceWith('kite')
})

test('clears its value with its button', async () => {
    const onClear = vi.fn()
    const screen = await render(field({ defaultValue: 'kite', onClear }))

    await screen.getByRole('button', { name: 'Clear search' }).click()

    await expect.element(screen.getByRole('searchbox')).toHaveValue('')
    await expect.element(screen.getByRole('searchbox')).toHaveFocus()
    expect(onClear).toHaveBeenCalledOnce()
})

test('clears its value with Escape', async () => {
    const screen = await render(field({ defaultValue: 'kite' }))

    await userEvent.tab()
    await userEvent.keyboard('{Escape}')

    await expect.element(screen.getByRole('searchbox')).toHaveValue('')
})

test.each([{ isDisabled: true }, { isReadOnly: true }])(
    'cannot be cleared with %o',
    async (props) => {
        const screen = await render(field({ ...props, defaultValue: 'kite' }))

        await userEvent.click(screen.getByRole('button'), { force: true })

        await expect.element(screen.getByRole('searchbox')).toHaveValue('kite')
    }
)

test('gives its state to children and class names that are functions', async () => {
    const screen = await render(
        <SearchField
            aria-label='Search'
            className={({ isEmpty }) => (isEmpty ? 'on' : 'off')}
            data-testid='field'
        >
            {({ isEmpty }) => (isEmpty ? 'Empty' : 'Filled')}
        </SearchField>
    )

    await expect.element(screen.getByTestId('field')).toHaveTextContent('Empty')
    await expect.element(screen.getByTestId('field')).toHaveClass('on')
})

test("adds its clear button's `className`, which can be a function", async () => {
    const clearButton = (className: SearchFieldClearButtonProps['className']) => (
        <SearchField
            aria-label='Search'
            defaultValue='kite'
        >
            <SearchFieldClearButton className={className} />
        </SearchField>
    )
    const screen = await render(clearButton('px-2'))
    await expect.element(screen.getByRole('button')).toHaveClass('px-2')
    await expect.element(screen.getByRole('button')).not.toHaveClass('px-1')

    await screen.rerender(clearButton(({ isDisabled }) => (isDisabled ? 'on' : 'off')))
    await expect.element(screen.getByRole('button')).toHaveClass('off')
})

test('gives refs to each of its parts', async () => {
    const field = createRef<HTMLDivElement>()
    const clearButton = createRef<HTMLButtonElement>()

    await render(
        <SearchField
            aria-label='Search'
            ref={field}
        >
            <FieldGroup>
                <Input />
                <SearchFieldClearButton ref={clearButton} />
            </FieldGroup>
        </SearchField>
    )

    expect(field.current?.tagName).toBe('DIV')
    expect(clearButton.current?.tagName).toBe('BUTTON')
})

test('focuses its control when its label is clicked', async () => {
    const screen = await render(
        <SearchField>
            <Label>Name</Label>
            <FieldGroup>
                <Input />
                <SearchFieldClearButton />
            </FieldGroup>
        </SearchField>
    )

    await screen.getByText('Name', { exact: true }).click()

    await expect.element(screen.getByRole('searchbox', { name: 'Name' })).toHaveFocus()
})

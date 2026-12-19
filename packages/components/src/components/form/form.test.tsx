import { createRef, type Ref } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'

import { Button } from '../button/button'
import { Checkbox } from '../checkbox/checkbox'
import { ComboBoxButton, ComboBoxFieldGroup, ComboBoxInput } from '../combo-box/combo-box'
import { FormCheckboxGroup } from '../form-checkbox-group/form-checkbox-group'
import { FormComboBox } from '../form-combo-box/form-combo-box'
import { FormSelect } from '../form-select/form-select'
import { FormTextField } from '../form-text-field/form-text-field'
import { Label } from '../label/label'
import { SelectButton } from '../select/select'
import { TooltipInfoButton } from '../tooltip/tooltip'
import { Form } from './form'

const ITEMS = [{ id: 'fr', textValue: 'France' }]

interface FieldProps {
    isDisabled?: boolean
    isInvalid?: boolean
    name: string
    ref?: Ref<HTMLDivElement>
}

function CheckboxGroupField(props: FieldProps) {
    return (
        <FormCheckboxGroup {...props}>
            <Label>Countries</Label>
            <Checkbox
                label='France'
                value='fr'
            />
        </FormCheckboxGroup>
    )
}
CheckboxGroupField.displayName = 'FormCheckboxGroup'

function ComboBoxField(props: FieldProps) {
    return (
        <FormComboBox
            {...props}
            items={ITEMS}
        >
            <Label>Country</Label>
            <ComboBoxFieldGroup>
                <ComboBoxInput />
                <ComboBoxButton />
            </ComboBoxFieldGroup>
        </FormComboBox>
    )
}
ComboBoxField.displayName = 'FormComboBox'

function SelectField(props: FieldProps) {
    return (
        <FormSelect
            {...props}
            items={ITEMS}
        >
            <Label>
                Country <TooltipInfoButton aria-label='Help' />
            </Label>
            <SelectButton />
        </FormSelect>
    )
}
SelectField.displayName = 'FormSelect'

function TextField(props: FieldProps) {
    return <FormTextField {...props} />
}
TextField.displayName = 'FormTextField'

/** Reports an error for each of the named fields. */
const invalid = (...names: string[]) => ({
    resolver: () => ({
        errors: Object.fromEntries(
            names.map((name) => [name, { message: `${name} is required`, type: 'required' }])
        ),
        values: {},
    }),
})

const FIELDS = [CheckboxGroupField, ComboBoxField, SelectField, TextField]

describe.each(FIELDS.map((Field) => ({ Field, name: Field.displayName })))('$name', ({ Field }) => {
    it('takes focus, with its error, when a submit fails', async () => {
        const screen = await render(
            <Form
                onSubmit={vi.fn()}
                options={invalid('country')}
            >
                <Field name='country' />
                <Button type='submit'>Submit</Button>
            </Form>
        )

        await screen.getByRole('button', { name: 'Submit' }).click()

        await expect.element(screen.getByText('country is required')).toBeVisible()
        const field = screen.container.querySelector('[data-invalid]')
        expect(field?.contains(document.activeElement)).toBe(true)
        expect(document.activeElement).not.toHaveAccessibleName('Help')
    })

    it('is disabled by `isDisabled`', async () => {
        const screen = await render(
            <Form onSubmit={vi.fn()}>
                <Field
                    isDisabled
                    name='country'
                />
            </Form>
        )

        expect(screen.container.querySelector('form > div')).toHaveAttribute('data-disabled')
    })

    it('is invalid by `isInvalid`', async () => {
        const screen = await render(
            <Form onSubmit={vi.fn()}>
                <Field
                    isInvalid
                    name='country'
                />
            </Form>
        )

        expect(screen.container.querySelector('form > div')).toHaveAttribute('data-invalid')
    })

    it('gives its outer element to its `ref`', async () => {
        const ref = createRef<HTMLDivElement>()
        const screen = await render(
            <Form onSubmit={vi.fn()}>
                <Field
                    name='country'
                    ref={ref}
                />
            </Form>
        )

        expect(ref.current).not.toBeNull()
        expect(ref.current).toBe(screen.container.querySelector('form > div'))
    })
})

it('focuses the first invalid field, in the order they appear', async () => {
    const screen = await render(
        <Form
            onSubmit={vi.fn()}
            options={invalid('third', 'second')}
        >
            <FormTextField name='first' />
            <FormTextField name='second' />
            <FormTextField name='third' />
            <Button type='submit'>Submit</Button>
        </Form>
    )

    await screen.getByRole('button', { name: 'Submit' }).click()

    await expect.poll(() => document.activeElement).toHaveAttribute('name', 'second')
    await expect
        .poll(() => document.activeElement)
        .toHaveAccessibleDescription('second is required')
})

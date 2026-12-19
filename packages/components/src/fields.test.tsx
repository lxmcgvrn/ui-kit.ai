import { createRef, type RefObject } from 'react'
import { describe, expect, test } from 'vitest'
import { render } from 'vitest-browser-react'

import { CheckboxButton, CheckboxField } from './components/checkbox-field/checkbox-field'
import { CheckboxGroup } from './components/checkbox-group/checkbox-group'
import { ColorField } from './components/color-field/color-field'
import {
    ComboBox,
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
} from './components/combo-box/combo-box'
import { FieldGroup } from './components/field-group/field-group'
import { Input } from './components/input/input'
import { Label } from './components/label/label'
import { SearchField, SearchFieldClearButton } from './components/search-field/search-field'
import { Select, SelectButton } from './components/select/select'
import { TextArea } from './components/text-area/text-area'
import { TextField, TextFieldClearButton } from './components/text-field/text-field'

const LABEL = <Label>Name</Label>

// Each with the children its docs show. Clicking a checkbox group's label does nothing, as there's no one control.
const FIELDS = {
    CheckboxField: (
        <CheckboxField>
            <CheckboxButton>Name</CheckboxButton>
        </CheckboxField>
    ),
    ColorField: (
        <ColorField>
            {LABEL}
            <Input />
        </ColorField>
    ),
    ComboBox: (
        <ComboBox items={[]}>
            {LABEL}
            <ComboBoxFieldGroup>
                <ComboBoxInput />
                <ComboBoxButton />
            </ComboBoxFieldGroup>
        </ComboBox>
    ),
    SearchField: (
        <SearchField>
            {LABEL}
            <FieldGroup>
                <Input />
                <SearchFieldClearButton />
            </FieldGroup>
        </SearchField>
    ),
    Select: (
        <Select items={[]}>
            {LABEL}
            <SelectButton />
        </Select>
    ),
    'TextField with an Input': (
        <TextField>
            {LABEL}
            <FieldGroup>
                <Input />
                <TextFieldClearButton />
            </FieldGroup>
        </TextField>
    ),
    'TextField with a TextArea': (
        <TextField>
            {LABEL}
            <TextArea />
        </TextField>
    ),
}

describe.each(Object.entries(FIELDS))('%s', (_, field) => {
    test('focuses its control when its label is clicked', async () => {
        const screen = await render(field)

        await screen.getByText('Name', { exact: true }).click()

        expect(document.activeElement).toHaveAccessibleName(/Name/)
    })
})

describe('`ref`', () => {
    test.each<[string, string, (ref: RefObject<never>) => React.ReactNode]>([
        ['CheckboxGroup', 'DIV', (ref) => <CheckboxGroup ref={ref} />],
        ['ColorField', 'DIV', (ref) => <ColorField ref={ref} />],
        [
            'ComboBox',
            'DIV',
            (ref) => (
                <ComboBox
                    items={[]}
                    ref={ref}
                />
            ),
        ],
        ['ComboBoxInput', 'INPUT', (ref) => <ComboBoxInput ref={ref} />],
        ['Input', 'INPUT', (ref) => <Input ref={ref} />],
        ['SearchField', 'DIV', (ref) => <SearchField ref={ref} />],
        [
            'Select',
            'DIV',
            (ref) => (
                <Select
                    items={[]}
                    ref={ref}
                />
            ),
        ],
        ['TextArea', 'TEXTAREA', (ref) => <TextArea ref={ref} />],
        ['TextField', 'DIV', (ref) => <TextField ref={ref} />],
    ])('of %s is its <%s>', async (_, tagName, renderField) => {
        const ref = createRef<HTMLElement>()

        await render(renderField(ref as RefObject<never>))

        expect(ref.current?.tagName).toBe(tagName)
    })
})

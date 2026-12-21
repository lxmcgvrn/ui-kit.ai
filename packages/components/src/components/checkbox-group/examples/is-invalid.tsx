import {
    CheckboxButton,
    CheckboxField,
    CheckboxGroup,
    Description,
    Label,
} from '@ui-kit.ai/components'

export default function CheckboxGroupIsInvalid() {
    return (
        <div
            className='m-auto'
            data-example-layout
        >
            <CheckboxGroup isInvalid>
                <Label>This is a label for a field</Label>
                <CheckboxField value='item-a'>
                    <CheckboxButton>Item A</CheckboxButton>
                    <Description>Optional description</Description>
                </CheckboxField>
                <CheckboxField value='item-b'>
                    <CheckboxButton>Item B</CheckboxButton>
                    <Description>Optional description</Description>
                </CheckboxField>
                <Description>This is a description for a field</Description>
            </CheckboxGroup>
        </div>
    )
}

import {
    ComboBox,
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Label,
} from '@ui-kit.ai/components'

export default function ComboBoxIsDisabled() {
    return (
        <ComboBox
            isDisabled
            items={[
                { id: 'apple', textValue: 'Apple' },
                { id: 'banana', textValue: 'Banana' },
                { id: 'cherry', textValue: 'Cherry' },
            ]}
        >
            <Label>Favorite fruit</Label>
            <ComboBoxFieldGroup>
                <ComboBoxInput
                    isBorderless
                    placeholder='Type to search...'
                />
                <ComboBoxButton />
            </ComboBoxFieldGroup>
        </ComboBox>
    )
}

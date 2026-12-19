import {
    ComboBox,
    ComboBoxButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Label,
} from '@ui-kit.ai/components'

export default function ComboBoxWithSections() {
    return (
        <ComboBox
            items={[
                {
                    id: 'fruits',
                    items: [
                        { id: 'apple', textValue: 'Apple' },
                        { id: 'banana', textValue: 'Banana' },
                    ],
                    textValue: 'Fruits',
                },
                {
                    id: 'vegetables',
                    items: [
                        { id: 'carrot', textValue: 'Carrot' },
                        { id: 'spinach', textValue: 'Spinach' },
                    ],
                    textValue: 'Vegetables',
                },
            ]}
        >
            <Label>Favorite food</Label>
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

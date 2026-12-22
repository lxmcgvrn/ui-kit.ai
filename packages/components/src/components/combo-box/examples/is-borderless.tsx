import {
    ComboBox,
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Label,
} from '@ui-kit.ai/components'

export default function ComboBoxIsBorderless() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <ComboBox
                items={[
                    { id: 'apple', textValue: 'Apple' },
                    { id: 'banana', textValue: 'Banana' },
                ]}
            >
                <Label>Favorite fruit</Label>
                <ComboBoxFieldGroup isBorderless>
                    <ComboBoxInput placeholder='Type to search...' />
                    <ComboBoxClearButton />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
            </ComboBox>
        </div>
    )
}

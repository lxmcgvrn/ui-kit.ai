import { IconApple, IconBanana, IconSearch } from '@tabler/icons-react'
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
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                ]}
            >
                <Label>Favorite fruit</Label>
                <ComboBoxFieldGroup isBorderless>
                    <ComboBoxInput
                        icon={<IconSearch />}
                        placeholder='Type to search...'
                    />
                    <ComboBoxClearButton />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
            </ComboBox>
        </div>
    )
}

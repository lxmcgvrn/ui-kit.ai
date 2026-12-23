import { IconApple, IconBanana, IconCherry, IconSearch } from '@tabler/icons-react'
import {
    ComboBox,
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Label,
} from '@ui-kit.ai/components'

export default function ComboBoxDisabledKeys() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <ComboBox
                disabledKeys={['banana']}
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <IconCherry />, id: 'cherry', textValue: 'Cherry' },
                ]}
            >
                <Label>Favorite fruit</Label>
                <ComboBoxFieldGroup>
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

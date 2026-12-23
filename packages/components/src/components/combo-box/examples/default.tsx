import { IconApple, IconBanana, IconCarrot, IconLeaf, IconSearch } from '@tabler/icons-react'
import {
    ComboBox,
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Description,
    Label,
} from '@ui-kit.ai/components'

export default function ComboBoxDefault() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <ComboBox
                items={[
                    { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                    { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                    { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                    { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                ]}
            >
                <Label>Favorite food</Label>
                <ComboBoxFieldGroup>
                    <ComboBoxInput
                        icon={<IconSearch />}
                        placeholder='Type to search...'
                    />
                    <ComboBoxClearButton />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
                <Description>You can change this at any time.</Description>
            </ComboBox>
        </div>
    )
}

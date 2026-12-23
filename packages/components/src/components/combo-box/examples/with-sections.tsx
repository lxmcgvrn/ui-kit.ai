import { IconApple, IconBanana, IconCarrot, IconLeaf, IconSearch } from '@tabler/icons-react'
import {
    ComboBox,
    ComboBoxButton,
    ComboBoxClearButton,
    ComboBoxFieldGroup,
    ComboBoxInput,
    Label,
} from '@ui-kit.ai/components'

export default function ComboBoxWithSections() {
    return (
        <div
            className='w-full max-w-sm'
            data-example-layout
        >
            <ComboBox
                items={[
                    {
                        id: 'fruits',
                        items: [
                            { icon: <IconBanana />, id: 'banana', textValue: 'Banana' },
                            { icon: <IconApple />, id: 'apple', textValue: 'Apple' },
                        ],
                        textValue: 'Fruits',
                    },
                    {
                        id: 'vegetables',
                        items: [
                            { icon: <IconCarrot />, id: 'carrot', textValue: 'Carrot' },
                            { icon: <IconLeaf />, id: 'spinach', textValue: 'Spinach' },
                        ],
                        textValue: 'Vegetables',
                    },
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
            </ComboBox>
        </div>
    )
}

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
                <Label>This is a label for a field</Label>
                <ComboBoxFieldGroup>
                    <ComboBoxInput
                        icon={<IconSearch />}
                        isBorderless
                        placeholder='Type to search...'
                    />
                    <ComboBoxClearButton />
                    <ComboBoxButton />
                </ComboBoxFieldGroup>
                <Description>This is a description for a field</Description>
            </ComboBox>
        </div>
    )
}
